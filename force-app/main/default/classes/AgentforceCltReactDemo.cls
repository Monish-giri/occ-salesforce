public with sharing class AgentforceCltReactDemo {
    public class DemoOutput {
        @AuraEnabled
        public String title;
        @AuraEnabled
        public String message;
        @AuraEnabled
        public String appUrl;
        @AuraEnabled
        public String payload;
    }

    @InvocableMethod(label='Generate CLT React Demo Output' description='Returns sample structured output for the Agentforce Custom Lightning Type React embedding POC.')
    public static List<DemoOutput> generateDemoOutput() {
        DemoOutput result = new DemoOutput();
        result.title = 'React UI Bundle inside Agentforce CLT';
        result.message = 'This is structured Apex output rendered by the experimental Custom Lightning Type.';
        result.appUrl = '';
        result.payload = '{"source":"Agentforce CLT","status":"POC","records":[{"label":"Alpha","value":1},{"label":"Beta","value":2}]}';
        return new List<DemoOutput>{ result };
    }
}
