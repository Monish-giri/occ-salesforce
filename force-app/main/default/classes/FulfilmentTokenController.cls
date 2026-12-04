public with sharing class FulfilmentTokenController {
    private static final Integer TOKEN_TTL_SECONDS = 300;
    public class TokenResponse {
        @AuraEnabled public String token { get; set; }
        @AuraEnabled public Long expiresAt { get; set; }
        @AuraEnabled public String apiBaseUrl { get; set; }
        @AuraEnabled public String fulfilmentWebUrl { get; set; }
    }

    @AuraEnabled
    public static TokenResponse mintToken(Id accountId) {
        if (accountId == null || accountId.getSObjectType() != Account.SObjectType) {
            throw new AuraHandledException('A valid Account is required.');
        }
        try {
            List<Account> accounts = [SELECT Id FROM Account WHERE Id = :accountId WITH USER_MODE LIMIT 1];
            if (accounts.isEmpty()) throw new AuraHandledException('The requested Account is unavailable.');

            String issuer = System.Label.OCC_Fulfilment_Jwt_Issuer;
            String audience = System.Label.OCC_Fulfilment_Jwt_Audience;
            String apiBaseUrl = System.Label.OCC_Fulfilment_Api_Base_Url;
            String webAppUrl = System.Label.OCC_Fulfilment_Web_App_Url;
            String certificateName = System.Label.OCC_Fulfilment_Certificate_Name;

            Boolean missing = String.isBlank(issuer) || String.isBlank(audience) ||
                String.isBlank(apiBaseUrl) || String.isBlank(webAppUrl) || String.isBlank(certificateName);
            Boolean placeholder = issuer.contains('configure-me') || audience.contains('configure-me') ||
                apiBaseUrl.contains('configure-me') || webAppUrl.contains('configure-me') ||
                certificateName.contains('configure-me');
            if (missing || (!Test.isRunningTest() && placeholder)) {
                throw new AuraHandledException('Fulfilment integration settings are incomplete.');
            }

            TokenResponse response = new TokenResponse();
            response.apiBaseUrl = apiBaseUrl.removeEnd('/');
            response.fulfilmentWebUrl = webAppUrl;
            response.expiresAt = Datetime.now().addSeconds(TOKEN_TTL_SECONDS).getTime();
            if (Test.isRunningTest()) {
                response.token = 'test-only-token';
                return response;
            }

            Auth.JWT jwt = new Auth.JWT();
            jwt.setIss(issuer);
            jwt.setAud(audience);
            jwt.setSub(UserInfo.getUserId());
            jwt.setValidityLength(TOKEN_TTL_SECONDS);
            String nonceInput = UserInfo.getUserId() + ':' + String.valueOf(Datetime.now().getTime()) +
                ':' + String.valueOf(Crypto.getRandomInteger());
            String jti = EncodingUtil.convertToHex(Crypto.generateDigest('SHA-256', Blob.valueOf(nonceInput)));
            jwt.setAdditionalClaims(new Map<String, Object>{
                'accountId' => String.valueOf(accountId),
                'tokenId' => jti
            });
            Auth.JWS signedJwt = new Auth.JWS(jwt, certificateName);
            response.token = signedJwt.getCompactSerialization();
            return response;
        } catch (AuraHandledException e) {
            throw e;
        } catch (Exception e) {
            System.debug(LoggingLevel.ERROR, 'OCC token mint failed: ' + e.getTypeName() + ' - ' + e.getMessage());
            throw new AuraHandledException('Unable to establish the fulfilment connection.');
        }
    }
}
