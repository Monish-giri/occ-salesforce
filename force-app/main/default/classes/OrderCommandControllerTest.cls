@IsTest
private class OrderCommandControllerTest {
    private static final String MANAGER_ALIAS = 'occmgr';
    private static final String READONLY_ALIAS = 'occread';

    @TestSetup
    static void setupData() {
        Profile standardProfile = [
            SELECT Id FROM Profile WHERE Name = 'Standard User' LIMIT 1
        ];
        User manager = makeUser(standardProfile.Id, MANAGER_ALIAS, 'manager');
        User readOnlyUser = makeUser(standardProfile.Id, READONLY_ALIAS, 'readonly');

        PermissionSet managerSet = [
            SELECT Id FROM PermissionSet WHERE Name = 'OCC_Account_Manager' LIMIT 1
        ];
        PermissionSet readOnlySet = [
            SELECT Id FROM PermissionSet WHERE Name = 'OCC_Read_Only' LIMIT 1
        ];

        // Keep setup-object DML together inside runAs, then perform business-record DML outside it.
        System.runAs(new User(Id = UserInfo.getUserId())) {
            insert new List<User>{ manager, readOnlyUser };
            insert new List<PermissionSetAssignment>{
                new PermissionSetAssignment(AssigneeId = manager.Id, PermissionSetId = managerSet.Id),
                new PermissionSetAssignment(AssigneeId = readOnlyUser.Id, PermissionSetId = readOnlySet.Id)
            };
        }

        Account testAccount = new Account(Name = 'OCC Controller Test Account');
        insert testAccount;

        insert new List<Sales_Order__c>{
            new Sales_Order__c(
                OwnerId = manager.Id,
                Account__c = testAccount.Id,
                Status__c = 'Confirmed',
                Total_Amount__c = 1250,
                Expected_Ship_Date__c = Date.today().addDays(10),
                Priority__c = 'Normal',
                Risk_Level__c = 'Low'
            ),
            new Sales_Order__c(
                OwnerId = readOnlyUser.Id,
                Account__c = testAccount.Id,
                Status__c = 'Packed',
                Total_Amount__c = 850,
                Expected_Ship_Date__c = Date.today().addDays(7),
                Priority__c = 'Normal',
                Risk_Level__c = 'Medium'
            )
        };
    }

    private static User makeUser(Id profileId, String aliasValue, String suffix) {
        String uniquePart = UserInfo.getOrganizationId().right(6) + suffix;
        return new User(
            Alias = aliasValue,
            Email = 'occ.' + suffix + '@example.test',
            EmailEncodingKey = 'UTF-8',
            LastName = 'OCC ' + suffix,
            LanguageLocaleKey = 'en_US',
            LocaleSidKey = 'en_US',
            TimeZoneSidKey = 'Asia/Kolkata',
            Username = 'occ.' + suffix + '.' + uniquePart + '@example.test',
            ProfileId = profileId
        );
    }

    private static User getUser(String aliasValue) {
        return [SELECT Id FROM User WHERE Alias = :aliasValue LIMIT 1];
    }

    private static Account getAccount() {
        return [SELECT Id FROM Account WHERE Name = 'OCC Controller Test Account' LIMIT 1];
    }

    private static Sales_Order__c getOrderForOwner(Id ownerId) {
        return [
            SELECT Id, Name, Account__c, Priority__c, Expedite_Request_Id__c
            FROM Sales_Order__c
            WHERE OwnerId = :ownerId
            LIMIT 1
        ];
    }

    @IsTest
    static void getOrderForAccountReturnsOwnedOrder() {
        User manager = getUser(MANAGER_ALIAS);
        Account accountRecord = getAccount();
        Sales_Order__c orderRecord = getOrderForOwner(manager.Id);

        System.runAs(manager) {
            Test.startTest();
            OrderCommandController.OrderSummary result =
                OrderCommandController.getOrderForAccount(accountRecord.Id, orderRecord.Id);
            Test.stopTest();

            System.assertEquals(orderRecord.Id, result.orderId);
            System.assertEquals(accountRecord.Id, result.accountId);
            System.assertEquals('Normal', result.priority);
            System.assertEquals('Confirmed', result.status);
        }
    }

    @IsTest
    static void getOrderForAccountRejectsWrongAccount() {
        User manager = getUser(MANAGER_ALIAS);
        Sales_Order__c orderRecord = getOrderForOwner(manager.Id);
        Account wrongAccount = new Account(Name = 'Wrong OCC Account');
        insert wrongAccount;

        System.runAs(manager) {
            Boolean rejected = false;
            try {
                OrderCommandController.getOrderForAccount(wrongAccount.Id, orderRecord.Id);
            } catch (AuraHandledException e) {
                rejected = true;
            }
            System.assert(rejected, 'An order linked to another Account must not be returned.');
        }
    }

    @IsTest
    static void getOrderForAccountRejectsInvalidIdTypes() {
        User manager = getUser(MANAGER_ALIAS);
        Account accountRecord = getAccount();
        Sales_Order__c orderRecord = getOrderForOwner(manager.Id);

        System.runAs(manager) {
            Boolean rejected = false;
            try {
                OrderCommandController.getOrderForAccount(orderRecord.Id, accountRecord.Id);
            } catch (AuraHandledException e) {
                rejected = true;
            }
            System.assert(rejected, 'Incorrect sObject ID types must be rejected.');
        }
    }

    @IsTest
    static void requestExpediteCreatesCaseAndUpdatesOrder() {
        User manager = getUser(MANAGER_ALIAS);
        Sales_Order__c orderRecord = getOrderForOwner(manager.Id);
        Account accountRecord = getAccount();
        String requestId = '00000000-0000-4000-8000-000000000101';

        System.runAs(manager) {
            Test.startTest();
            OrderCommandController.ExpediteResult result =
                OrderCommandController.requestExpedite(
                    accountRecord.Id, orderRecord.Id, requestId, 'Customer needs this sooner.'
                );
            Test.stopTest();

            System.assertNotEquals(null, result.caseId);
            System.assertEquals(orderRecord.Id, result.orderId);
            System.assertEquals(requestId, result.requestId);
            System.assertEquals('Expedited', result.priority);

            Sales_Order__c updatedOrder = [
                SELECT Priority__c, Expedite_Request_Id__c
                FROM Sales_Order__c WHERE Id = :orderRecord.Id
            ];
            System.assertEquals('Expedited', updatedOrder.Priority__c);
            System.assertEquals(requestId, updatedOrder.Expedite_Request_Id__c);

            Case createdCase = [
                SELECT Id, AccountId, Sales_Order__c, Subject, Status, Origin
                FROM Case WHERE Id = :result.caseId
            ];
            System.assertEquals(accountRecord.Id, createdCase.AccountId);
            System.assertEquals(orderRecord.Id, createdCase.Sales_Order__c);
            System.assertEquals('New', createdCase.Status);
            System.assertEquals('Web', createdCase.Origin);
        }
    }

    @IsTest
    static void requestExpediteIsIdempotentForSameRequestId() {
        User manager = getUser(MANAGER_ALIAS);
        Sales_Order__c orderRecord = getOrderForOwner(manager.Id);
        Account accountRecord = getAccount();
        String requestId = '00000000-0000-4000-8000-000000000102';

        System.runAs(manager) {
            OrderCommandController.ExpediteResult firstResult =
                OrderCommandController.requestExpedite(
                    accountRecord.Id, orderRecord.Id, requestId, 'First attempt.'
                );
            OrderCommandController.ExpediteResult secondResult =
                OrderCommandController.requestExpedite(
                    accountRecord.Id, orderRecord.Id, requestId, 'Retry attempt.'
                );

            System.assertEquals(firstResult.caseId, secondResult.caseId);
            String expectedSubject = 'Expedite ' + requestId + ' for ' + orderRecord.Name;
            System.assertEquals(1, [
                SELECT COUNT() FROM Case
                WHERE Sales_Order__c = :orderRecord.Id
                  AND Subject = :expectedSubject
            ]);
        }
    }

    @IsTest
    static void requestExpediteRejectsReadOnlyUser() {
        User readOnlyUser = getUser(READONLY_ALIAS);
        Sales_Order__c orderRecord = getOrderForOwner(readOnlyUser.Id);
        Account accountRecord = getAccount();

        System.runAs(readOnlyUser) {
            Boolean rejected = false;
            try {
                OrderCommandController.requestExpedite(
                    accountRecord.Id,
                    orderRecord.Id,
                    '00000000-0000-4000-8000-000000000103',
                    'Read-only user test.'
                );
            } catch (AuraHandledException e) {
                rejected = true;
            }
            System.assert(rejected, 'Read-only users must not create expedite requests.');
        }
    }

    @IsTest
    static void requestExpediteRejectsInvalidRequestId() {
        User manager = getUser(MANAGER_ALIAS);
        Sales_Order__c orderRecord = getOrderForOwner(manager.Id);
        Account accountRecord = getAccount();

        System.runAs(manager) {
            Boolean rejected = false;
            try {
                OrderCommandController.requestExpedite(
                    accountRecord.Id, orderRecord.Id, 'not-a-uuid', 'Invalid request ID test.'
                );
            } catch (AuraHandledException e) {
                rejected = true;
            }
            System.assert(rejected, 'Malformed request IDs must be rejected.');
        }
    }

    @IsTest
    static void requestExpediteRejectsOversizedReason() {
        User manager = getUser(MANAGER_ALIAS);
        Sales_Order__c orderRecord = getOrderForOwner(manager.Id);
        Account accountRecord = getAccount();

        System.runAs(manager) {
            String oversizedReason = '';
            for (Integer i = 0; i < 501; i++) {
                oversizedReason += 'x';
            }
            Boolean rejected = false;
            try {
                OrderCommandController.requestExpedite(
                    accountRecord.Id,
                    orderRecord.Id,
                    '00000000-0000-4000-8000-000000000104',
                    oversizedReason
                );
            } catch (AuraHandledException e) {
                rejected = true;
            }
            System.assert(rejected, 'Reasons longer than 500 characters must be rejected.');
        }
    }
}