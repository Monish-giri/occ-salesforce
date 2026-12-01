public with sharing class AgentforceCltReactDemo {
    @InvocableMethod(label='Generate CLT React Demo Output' description='Returns sample structured output for the Agentforce Custom Lightning Type React embedding POC.')
    public static List<AgentforceCltReactDemoOutput> generateDemoOutput(List<String> demoRequests) {
        List<AgentforceCltReactDemoOutput> results = new List<AgentforceCltReactDemoOutput>();

        for (String demoRequest : demoRequests) {
            AgentforceCltReactDemoOutput result = new AgentforceCltReactDemoOutput();
            result.title = 'React UI Bundle inside Agentforce CLT';
            result.message = String.isBlank(demoRequest)
                ? 'This is structured Apex output rendered by the experimental Custom Lightning Type.'
                : 'Request received: ' + demoRequest + '. This is structured Apex output rendered by the experimental Custom Lightning Type.';
            result.appUrl = 'https://orgfarm-d69e3c2a3c-dev-ed--c.develop.my.salesforce.app/app/c__agentforceCltReactDemo';
            result.payload = '{"source":"Agentforce CLT","status":"POC","records":[{"label":"Alpha","value":1},{"label":"Beta","value":2}]}';
            results.add(result);
        }

        return results;
    }
}
