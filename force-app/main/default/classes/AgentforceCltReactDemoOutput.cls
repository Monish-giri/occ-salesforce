@JsonAccess(serializable='always' deserializable='always')
global class AgentforceCltReactDemoOutput {
  @AuraEnabled
  global String title;

  @AuraEnabled
  global String message;

  @AuraEnabled
  global String appUrl;

  @AuraEnabled
  global String payload;
}
