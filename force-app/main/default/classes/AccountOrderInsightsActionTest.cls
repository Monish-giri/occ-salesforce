@IsTest
private class AccountOrderInsightsActionTest {
  @IsTest
  static void summarizesOrdersAndReturnsZeroesForEmptyAccounts() {
    Account accountWithOrders = new Account(Name = 'Order Analytics Account');
    Account emptyAccount = new Account(Name = 'Empty Analytics Account');
    insert new List<Account>{ accountWithOrders, emptyAccount };

    insert new List<Sales_Order__c>{
      new Sales_Order__c(
        Account__c = accountWithOrders.Id,
        Status__c = 'Draft',
        Total_Amount__c = 1000,
        Priority__c = 'Normal',
        Risk_Level__c = 'High',
        Expected_Ship_Date__c = Date.today().addDays(5)
      ),
      new Sales_Order__c(
        Account__c = accountWithOrders.Id,
        Status__c = 'Delayed',
        Total_Amount__c = 400,
        Priority__c = 'Normal',
        Risk_Level__c = 'Medium',
        Expected_Ship_Date__c = Date.today().addDays(-2)
      ),
      new Sales_Order__c(
        Account__c = accountWithOrders.Id,
        Status__c = 'Delivered',
        Total_Amount__c = 600,
        Priority__c = 'Normal',
        Risk_Level__c = 'High',
        Expected_Ship_Date__c = Date.today().addDays(-1)
      ),
      new Sales_Order__c(
        Account__c = accountWithOrders.Id,
        Status__c = 'Cancelled',
        Total_Amount__c = 200,
        Priority__c = 'Normal',
        Risk_Level__c = 'High',
        Expected_Ship_Date__c = Date.today().addDays(2)
      )
    };

    Test.startTest();
    List<AccountOrderInsightsAction.Response> responses = AccountOrderInsightsAction.summarize(
      new List<AccountOrderInsightsAction.Request>{
        requestFor(accountWithOrders.Id),
        requestFor(emptyAccount.Id)
      }
    );
    Test.stopTest();

    System.assertEquals(2, responses.size());
    System.assertEquals(4, responses[0].totalOrders);
    System.assertEquals(2200, responses[0].totalOrderValue);
    System.assertEquals(2, responses[0].openOrders);
    System.assertEquals(1400, responses[0].openOrderValue);
    System.assertEquals(1, responses[0].delayedOrders);
    System.assertEquals(1, responses[0].highRiskOpenOrders);
    System.assertNotEquals(null, responses[0].result);
    System.assertEquals(
      'Order Analytics Account - Order Health',
      responses[0].result.title
    );

    Map<String, Object> breakdown = (Map<String, Object>) JSON.deserializeUntyped(
      responses[0].statusBreakdown
    );
    System.assertEquals(
      1,
      ((Map<String, Object>) breakdown.get('Delayed')).get('count')
    );

    Map<String, Object> cardPayload = (Map<String, Object>) JSON.deserializeUntyped(
      responses[0].result.payload
    );
    System.assertEquals(
      'Order Analytics Account',
      cardPayload.get('accountName')
    );
    System.assertEquals(4, cardPayload.get('totalOrders'));
    System.assertEquals(1400, cardPayload.get('openOrderValue'));
    System.assertEquals(1, cardPayload.get('delayedOrders'));
    System.assertEquals(1, cardPayload.get('highRiskOpenOrders'));

    System.assertEquals(0, responses[1].totalOrders);
    System.assertEquals(0, responses[1].openOrderValue);
    Map<String, Object> emptyCardPayload = (Map<String, Object>) JSON.deserializeUntyped(
      responses[1].result.payload
    );
    System.assertEquals(0, emptyCardPayload.get('totalOrders'));
  }

  @IsTest
  static void rejectsNonAccountIds() {
    Account accountRecord = new Account(Name = 'Wrong Type Analytics Account');
    insert accountRecord;

    Boolean rejected = false;
    try {
      AccountOrderInsightsAction.summarize(
        new List<AccountOrderInsightsAction.Request>{
          requestFor(UserInfo.getUserId())
        }
      );
    } catch (IllegalArgumentException error) {
      rejected = true;
    }

    System.assert(
      rejected,
      'The action must reject IDs that are not Accounts.'
    );
  }

  private static AccountOrderInsightsAction.Request requestFor(Id accountId) {
    AccountOrderInsightsAction.Request request = new AccountOrderInsightsAction.Request();
    request.accountId = accountId;
    return request;
  }
}
