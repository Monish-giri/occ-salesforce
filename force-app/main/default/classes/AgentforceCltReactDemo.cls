public with sharing class AgentforceCltReactDemo {
  public class Response {
    @InvocableVariable(
      label='Demo Output'
      description='Structured demo output rendered by the standard Custom Lightning Type.'
    )
    public AgentforceCltReactDemoOutput result;
  }

  @InvocableMethod(
    label='Generate CLT Demo Output'
    description='Returns sample structured output for the standard Account Order Health Custom Lightning Type.'
  )
  public static List<Response> generateDemoOutput(List<String> demoRequests) {
    List<Response> results = new List<Response>();

    for (String demoRequest : demoRequests) {
      AgentforceCltReactDemoOutput output = new AgentforceCltReactDemoOutput();
      output.title = 'Sample Account Order Health';
      output.message = String.isBlank(demoRequest)
        ? 'Example data to verify standard Lightning rendering.'
        : 'Request received: ' +
          demoRequest +
          '. Example data to verify standard Lightning rendering.';
      output.appUrl = '';
      output.payload = JSON.serialize(
        new Map<String, Object>{
          'accountName' => 'Sample Account',
          'totalOrders' => 4,
          'totalOrderValue' => 9000,
          'openOrders' => 3,
          'openOrderValue' => 7000,
          'delayedOrders' => 1,
          'highRiskOpenOrders' => 1,
          'statusBreakdown' => new List<Map<String, Object>>{
            new Map<String, Object>{
              'status' => 'Draft',
              'count' => 2,
              'amount' => 5000
            },
            new Map<String, Object>{
              'status' => 'Delayed',
              'count' => 1,
              'amount' => 2000
            },
            new Map<String, Object>{
              'status' => 'Delivered',
              'count' => 1,
              'amount' => 2000
            }
          }
        }
      );

      Response response = new Response();
      response.result = output;
      results.add(response);
    }

    return results;
  }
}
