@IsTest
private class FulfilmentTokenControllerTest {
    @IsTest
    static void mintsShortLivedTokenForReadableAccount() {
        Account accountRecord = new Account(Name = 'OCC Token Test Account');
        insert accountRecord;
        Test.startTest();
        FulfilmentTokenController.TokenResponse response = FulfilmentTokenController.mintToken(accountRecord.Id);
        Test.stopTest();
        System.assertEquals('test-only-token', response.token);
        System.assert(response.expiresAt > Datetime.now().getTime());
        System.assert(response.expiresAt <= Datetime.now().addSeconds(301).getTime());
        System.assert(!String.isBlank(response.apiBaseUrl));
        System.assert(!String.isBlank(response.fulfilmentWebUrl));
    }

    @IsTest
    static void rejectsNullAccount() {
        try {
            FulfilmentTokenController.mintToken(null);
            System.assert(false, 'Expected invalid Account to be rejected.');
        } catch (AuraHandledException e) {
            System.assert(e.getMessage().contains('valid Account'));
        }
    }

    @IsTest
    static void rejectsNonAccountId() {
        Contact contactRecord = new Contact(LastName = 'Not an Account');
        insert contactRecord;
        try {
            FulfilmentTokenController.mintToken(contactRecord.Id);
            System.assert(false, 'Expected non-Account ID to be rejected.');
        } catch (AuraHandledException e) {
            System.assert(e.getMessage().contains('valid Account'));
        }
    }
}
