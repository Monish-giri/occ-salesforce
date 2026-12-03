@JsonAccess(serializable='always' deserializable='always')
global class AccountOrderHealthCardOutput {
  @AuraEnabled
  global String title;

  @AuraEnabled
  global String message;

  @AuraEnabled
  global String payload;
}
