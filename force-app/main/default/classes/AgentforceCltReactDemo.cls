global with sharing class AgentforceCltReactDemo {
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

    @JsonAccess(serializable='always' deserializable='always')
    global AgentforceCltReactDemo() {}

    @InvocableMethod(label='Generate CLT React Demo Output' description='Returns sample structured output for the Agentforce Custom Lightning Type React embedding POC.')
    global static List<AgentforceCltReactDemo> generateDemoOutput() {
        AgentforceCltReactDemo result = new AgentforceCltReactDemo();
        result.title = 'React UI Bundle inside Agentforce CLT';
        result.message = 'This is structured Apex output rendered by the experimental Custom Lightning Type.';
        result.appUrl = '';
        result.payload = '{"source":"Agentforce CLT","status":"POC","records":[{"label":"Alpha","value":1},{"label":"Beta","value":2}]}';
        return new List<AgentforceCltReactDemo>{ result };
    }
}