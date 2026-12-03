public with sharing class OrderCommandController {
    private static final Pattern UUID_PATTERN = Pattern.compile(
        '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$'
    );

    public class ApexGovernorUsage {
        @AuraEnabled public Integer soqlQueries { get; set; }
        @AuraEnabled public Integer soqlLimit { get; set; }
        @AuraEnabled public Integer dmlStatements { get; set; }
        @AuraEnabled public Integer dmlLimit { get; set; }
        @AuraEnabled public Integer dmlRows { get; set; }
        @AuraEnabled public Integer dmlRowsLimit { get; set; }
        @AuraEnabled public Integer cpuTimeMs { get; set; }
        @AuraEnabled public Integer cpuTimeLimitMs { get; set; }
        @AuraEnabled public Integer heapSizeBytes { get; set; }
        @AuraEnabled public Integer heapLimitBytes { get; set; }
        @AuraEnabled public Integer callouts { get; set; }
        @AuraEnabled public Integer calloutsLimit { get; set; }
    }

    public class OrgApiUsage {
        @AuraEnabled public Integer used { get; set; }
        @AuraEnabled public Integer maximum { get; set; }
        @AuraEnabled public Integer remaining { get; set; }
        @AuraEnabled public Decimal usagePercent { get; set; }
        @AuraEnabled public Datetime capturedAt { get; set; }
    }

    public class OrderSummary {
        @AuraEnabled public ApexGovernorUsage governorUsage { get; set; }
        @AuraEnabled public Id orderId { get; set; }
        @AuraEnabled public Id accountId { get; set; }
        @AuraEnabled public String orderNumber { get; set; }
        @AuraEnabled public String status { get; set; }
        @AuraEnabled public Decimal totalAmount { get; set; }
        @AuraEnabled public Date expectedShipDate { get; set; }
        @AuraEnabled public String priority { get; set; }
        @AuraEnabled public String riskLevel { get; set; }
    }

    public class ExpediteResult {
        @AuraEnabled public ApexGovernorUsage governorUsage { get; set; }
        @AuraEnabled public String requestId { get; set; }
        @AuraEnabled public Id caseId { get; set; }
        @AuraEnabled public Id orderId { get; set; }
        @AuraEnabled public String priority { get; set; }
        @AuraEnabled public String status { get; set; }
    }

    @AuraEnabled
    public static OrgApiUsage getOrgApiUsage() {
        Map<String, System.OrgLimit> orgLimits = OrgLimits.getMap();
        System.OrgLimit apiLimit = orgLimits.get('DailyApiRequests');
        if (apiLimit == null) {
            throw handled('Daily API request allocation is not available for this org or user.');
        }

        OrgApiUsage result = new OrgApiUsage();
        result.used = apiLimit.getValue();
        result.maximum = apiLimit.getLimit();
        result.remaining = result.maximum > result.used ? result.maximum - result.used : 0;
        result.usagePercent = result.maximum > 0
            ? (Decimal.valueOf(String.valueOf(result.used)) / Decimal.valueOf(String.valueOf(result.maximum))) * 100
            : 0;
        result.capturedAt = System.now();
        return result;
    }

    @AuraEnabled
    public static OrderSummary getOrderForAccount(Id accountId, Id orderId) {
        validateRecordIds(accountId, orderId);

        try {
            List<Sales_Order__c> orders = [
                SELECT Id, Account__c, Name, Status__c, Total_Amount__c,
                       Expected_Ship_Date__c, Priority__c, Risk_Level__c
                FROM Sales_Order__c
                WHERE Id = :orderId AND Account__c = :accountId
                WITH USER_MODE
                LIMIT 1
            ];

            if (orders.isEmpty()) {
                throw handled('The requested sales order is unavailable.');
            }

            return toSummary(orders[0]);
        } catch (AuraHandledException e) {
            throw e;
        } catch (Exception e) {
            logFailure('getOrderForAccount', e);
            throw handled('Unable to retrieve this sales order.');
        }
    }

    @AuraEnabled
    public static ExpediteResult requestExpedite(
        Id accountId,
        Id orderId,
        String requestId,
        String reason
    ) {
        validateRecordIds(accountId, orderId);
        validateExpediteInput(requestId, reason);
        validateExpeditePermissions();

        try {
            List<Sales_Order__c> orders = [
                SELECT Id, Account__c, Name, Status__c, Priority__c,
                       Expedite_Request_Id__c
                FROM Sales_Order__c
                WHERE Id = :orderId AND Account__c = :accountId
                WITH USER_MODE
                LIMIT 1
            ];

            if (orders.isEmpty()) {
                throw handled('The requested sales order is unavailable.');
            }

            Sales_Order__c orderRecord = orders[0];

            if (orderRecord.Expedite_Request_Id__c == requestId) {
                String expectedSubject = 'Expedite ' + requestId + ' for ' + orderRecord.Name;
                List<Case> existingCases = [
                    SELECT Id
                    FROM Case
                    WHERE Sales_Order__c = :orderId
                      AND Subject = :expectedSubject
                    WITH USER_MODE
                    ORDER BY CreatedDate DESC
                    LIMIT 1
                ];

                if (existingCases.isEmpty()) {
                    throw handled('The previous expedite request could not be found. Contact your administrator.');
                }

                return buildExpediteResult(
                    requestId,
                    existingCases[0].Id,
                    orderRecord
                );
            }

            Case expediteCase = new Case(
                AccountId = accountId,
                Sales_Order__c = orderId,
                Subject = 'Expedite ' + requestId + ' for ' + orderRecord.Name,
                Status = 'New',
                Origin = 'Web',
                Description = 'Expedite reason: ' + reason + '\nRequest ID: ' + requestId
            );

            insert as user expediteCase;

            orderRecord.Priority__c = 'Expedited';
            orderRecord.Expedite_Request_Id__c = requestId;

            Sales_Order__c orderUpdate = new Sales_Order__c(
                Id = orderRecord.Id,
                Priority__c = 'Expedited',
                Expedite_Request_Id__c = requestId
            );
            update as user orderUpdate;

            return buildExpediteResult(requestId, expediteCase.Id, orderRecord);
        } catch (AuraHandledException e) {
            throw e;
        } catch (Exception e) {
            logFailure('requestExpedite', e);
            throw handled('The expedite request could not be completed. No changes were saved.');
        }
    }

    private static void validateRecordIds(Id accountId, Id orderId) {
        if (accountId == null || orderId == null ||
            accountId.getSObjectType() != Account.SObjectType ||
            orderId.getSObjectType() != Sales_Order__c.SObjectType) {
            throw handled('A valid Account and Sales Order are required.');
        }
    }

    private static void validateExpediteInput(String requestId, String reason) {
        if (String.isBlank(requestId) || !UUID_PATTERN.matcher(requestId).matches()) {
            throw handled('The expedite request ID is invalid.');
        }
        if (reason == null || reason.length() > 500) {
            throw handled('The expedite reason must be 500 characters or fewer.');
        }
    }

    private static void validateExpeditePermissions() {
        Boolean allowed =
            Schema.sObjectType.Sales_Order__c.isUpdateable() &&
            Schema.sObjectType.Sales_Order__c.fields.Priority__c.isUpdateable() &&
            Schema.sObjectType.Sales_Order__c.fields.Expedite_Request_Id__c.isUpdateable() &&
            Schema.sObjectType.Case.isCreateable() &&
            Schema.sObjectType.Case.fields.AccountId.isCreateable() &&
            Schema.sObjectType.Case.fields.Sales_Order__c.isCreateable() &&
            Schema.sObjectType.Case.fields.Subject.isCreateable() &&
            Schema.sObjectType.Case.fields.Status.isCreateable() &&
            Schema.sObjectType.Case.fields.Origin.isCreateable() &&
            Schema.sObjectType.Case.fields.Description.isCreateable();

        if (!allowed) {
            throw handled('You do not have permission to request an expedite.');
        }
    }

    private static OrderSummary toSummary(Sales_Order__c orderRecord) {
        OrderSummary result = new OrderSummary();
        result.orderId = orderRecord.Id;
        result.accountId = orderRecord.Account__c;
        result.orderNumber = orderRecord.Name;
        result.status = orderRecord.Status__c;
        result.totalAmount = orderRecord.Total_Amount__c;
        result.expectedShipDate = orderRecord.Expected_Ship_Date__c;
        result.priority = orderRecord.Priority__c;
        result.riskLevel = orderRecord.Risk_Level__c;
        result.governorUsage = captureGovernorUsage();
        return result;
    }

    private static ExpediteResult buildExpediteResult(
        String requestId,
        Id caseId,
        Sales_Order__c orderRecord
    ) {
        ExpediteResult result = new ExpediteResult();
        result.requestId = requestId;
        result.caseId = caseId;
        result.orderId = orderRecord.Id;
        result.priority = orderRecord.Priority__c;
        result.status = orderRecord.Status__c;
        result.governorUsage = captureGovernorUsage();
        return result;
    }

    private static ApexGovernorUsage captureGovernorUsage() {
        ApexGovernorUsage usage = new ApexGovernorUsage();
        usage.soqlQueries = Limits.getQueries();
        usage.soqlLimit = Limits.getLimitQueries();
        usage.dmlStatements = Limits.getDMLStatements();
        usage.dmlLimit = Limits.getLimitDMLStatements();
        usage.dmlRows = Limits.getDMLRows();
        usage.dmlRowsLimit = Limits.getLimitDMLRows();
        usage.cpuTimeMs = Limits.getCpuTime();
        usage.cpuTimeLimitMs = Limits.getLimitCpuTime();
        usage.heapSizeBytes = Limits.getHeapSize();
        usage.heapLimitBytes = Limits.getLimitHeapSize();
        usage.callouts = Limits.getCallouts();
        usage.calloutsLimit = Limits.getLimitCallouts();
        return usage;
    }

    private static AuraHandledException handled(String message) {
        return new AuraHandledException(message);
    }

    private static void logFailure(String operation, Exception e) {
        System.debug(
            LoggingLevel.ERROR,
            'OCC ' + operation + ' failed: ' + e.getTypeName() + ' - ' + e.getMessage()
        );
    }
}