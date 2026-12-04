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
        Boolean rejected = false;
        try {
            FulfilmentTokenController.mintToken(null);
        } catch (AuraHandledException e) {
            rejected = true;
        }
        System.assert(rejected, 'A null Account ID must be rejected.');
    }

    @IsTest
    static void rejectsNonAccountId() {
        Contact contactRecord = new Contact(LastName = 'Not an Account');
        insert contactRecord;
        Boolean rejected = false;
        try {
            FulfilmentTokenController.mintToken(contactRecord.Id);
        } catch (AuraHandledException e) {
            rejected = true;
        }
        System.assert(rejected, 'A Contact ID must be rejected.');
    }
}
