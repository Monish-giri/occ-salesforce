public with sharing class AccountOrderInsightsAction {
  public class Request {
    @InvocableVariable(
      label='Account ID'
      description='The Salesforce Account ID whose related sales orders should be summarized.'
      required=true
    )
    public Id accountId;
  }

  public class Response {
    @InvocableVariable(label='Total Orders')
    public Integer totalOrders;

    @InvocableVariable(label='Total Order Value')
    public Decimal totalOrderValue;

    @InvocableVariable(label='Open Orders')
    public Integer openOrders;

    @InvocableVariable(label='Open Order Value')
    public Decimal openOrderValue;

    @InvocableVariable(label='Delayed Orders')
    public Integer delayedOrders;

    @InvocableVariable(label='High-Risk Open Orders')
    public Integer highRiskOpenOrders;

    @InvocableVariable(label='Order Value and Counts by Status')
    public String statusBreakdown;

    @InvocableVariable(
      label='Order Health Card'
      description='Structured visual summary of the Account order metrics and status breakdown.'
    )
    public AccountOrderHealthCardOutput result;
  }

  private class StatusTotals {
    Integer count = 0;
    Decimal amount = 0;
  }

  private class AccountTotals {
    Integer totalOrders = 0;
    Decimal totalOrderValue = 0;
    Integer openOrders = 0;
    Decimal openOrderValue = 0;
    Integer delayedOrders = 0;
    Integer highRiskOpenOrders = 0;
    Map<String, StatusTotals> byStatus = new Map<String, StatusTotals>();

    Response toResponse(String accountName) {
      Response response = new Response();
      response.totalOrders = totalOrders;
      response.totalOrderValue = totalOrderValue;
      response.openOrders = openOrders;
      response.openOrderValue = openOrderValue;
      response.delayedOrders = delayedOrders;
      response.highRiskOpenOrders = highRiskOpenOrders;

      Map<String, Object> serializedStatuses = new Map<String, Object>();
      for (String status : byStatus.keySet()) {
        StatusTotals totals = byStatus.get(status);
        serializedStatuses.put(
          status,
          new Map<String, Object>{
            'count' => totals.count,
            'amount' => totals.amount
          }
        );
      }
      response.statusBreakdown = JSON.serialize(serializedStatuses);
      response.result = toOrderHealthCard(accountName);
      return response;
    }

    private AccountOrderHealthCardOutput toOrderHealthCard(String accountName) {
      AccountOrderHealthCardOutput card = new AccountOrderHealthCardOutput();
      card.title = accountName + ' - Order Health';
      card.message = 'Order metrics and status totals for records visible to your Salesforce user.';

      List<String> statuses = new List<String>();
      statuses.addAll(byStatus.keySet());
      statuses.sort();
      List<Map<String, Object>> statusRows = new List<Map<String, Object>>();
      for (String status : statuses) {
        StatusTotals totals = byStatus.get(status);
        statusRows.add(
          new Map<String, Object>{
            'status' => status,
            'count' => totals.count,
            'amount' => totals.amount
          }
        );
      }

      card.payload = JSON.serialize(
        new Map<String, Object>{
          'accountName' => accountName,
          'totalOrders' => totalOrders,
          'totalOrderValue' => totalOrderValue,
          'openOrders' => openOrders,
          'openOrderValue' => openOrderValue,
          'delayedOrders' => delayedOrders,
          'highRiskOpenOrders' => highRiskOpenOrders,
          'statusBreakdown' => statusRows
        }
      );
      return card;
    }
  }

  @InvocableMethod(
    label='Summarize Account Orders'
    description='Use for Account order-health questions about total and open values, status mix, delayed orders, or high-risk open orders. Returns verified metrics and a displayable order-health card.'
  )
  public static List<Response> summarize(List<Request> requests) {
    if (requests == null || requests.isEmpty()) {
      return new List<Response>();
    }

    Set<Id> accountIds = new Set<Id>();
    for (Request request : requests) {
      if (
        request == null ||
        request.accountId == null ||
        request.accountId.getSObjectType() != Account.SObjectType
      ) {
        throw new IllegalArgumentException('A valid Account ID is required.');
      }
      accountIds.add(request.accountId);
    }

    Map<Id, AccountTotals> totalsByAccount = new Map<Id, AccountTotals>();
    for (Id accountId : accountIds) {
      totalsByAccount.put(accountId, new AccountTotals());
    }

    Map<Id, String> accountNames = new Map<Id, String>();
    for (Account account : [
      SELECT Id, Name
      FROM Account
      WHERE Id IN :accountIds
      WITH USER_MODE
    ]) {
      accountNames.put(account.Id, account.Name);
    }

    for (AggregateResult row : [
      SELECT
        Account__c accountId,
        Status__c status,
        Risk_Level__c riskLevel,
        COUNT(Id) orderCount,
        SUM(Total_Amount__c) orderValue
      FROM Sales_Order__c
      WHERE Account__c IN :accountIds
      WITH USER_MODE
      GROUP BY Account__c, Status__c, Risk_Level__c
    ]) {
      Id accountId = (Id) row.get('accountId');
      String status = (String) row.get('status');
      String riskLevel = (String) row.get('riskLevel');
      Integer count = (Integer) row.get('orderCount');
      Decimal amount = (Decimal) row.get('orderValue');
      if (amount == null) {
        amount = 0;
      }
      if (String.isBlank(status)) {
        status = 'Unknown';
      }

      AccountTotals totals = totalsByAccount.get(accountId);
      if (!totals.byStatus.containsKey(status)) {
        totals.byStatus.put(status, new StatusTotals());
      }
      StatusTotals statusTotals = totals.byStatus.get(status);
      statusTotals.count += count;
      statusTotals.amount += amount;
      totals.totalOrders += count;
      totals.totalOrderValue += amount;

      Boolean isOpen = status != 'Delivered' && status != 'Cancelled';
      if (isOpen) {
        totals.openOrders += count;
        totals.openOrderValue += amount;
        if (status == 'Delayed') {
          totals.delayedOrders += count;
        }
        if (riskLevel == 'High') {
          totals.highRiskOpenOrders += count;
        }
      }
    }

    List<Response> responses = new List<Response>();
    for (Request request : requests) {
      String accountName = accountNames.get(request.accountId);
      if (String.isBlank(accountName)) {
        accountName = 'Selected Account';
      }
      responses.add(
        totalsByAccount.get(request.accountId).toResponse(accountName)
      );
    }
    return responses;
  }
}
