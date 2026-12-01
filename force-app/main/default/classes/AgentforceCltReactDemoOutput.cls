@JsonAccess(serializable='always' deserializable='always')
global class AgentforceCltReactDemoOutput {
    @AuraEnabled
    @InvocableVariable(label='Title')
    global String title;

    @AuraEnabled
    @InvocableVariable(label='Message')
    global String message;

    @AuraEnabled
    @InvocableVariable(label='App URL')
    global String appUrl;

    @AuraEnabled
    @InvocableVariable(label='Payload JSON')
    global String payload;
}
