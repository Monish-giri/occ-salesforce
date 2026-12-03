@IsTest
private class AgentforceCltReactDemoTest {
  @IsTest
  static void returnsSampleOrderHealthCard() {
    List<AgentforceCltReactDemo.Response> responses = AgentforceCltReactDemo.generateDemoOutput(
      new List<String>{ 'verify standard CLT' }
    );

    System.assertEquals(1, responses.size());
    System.assertNotEquals(null, responses[0].result);
    System.assertEquals(
      'Sample Account Order Health',
      responses[0].result.title
    );
    System.assert(
      responses[0].result.message.contains('standard Lightning rendering')
    );

    Map<String, Object> payload = (Map<String, Object>) JSON.deserializeUntyped(
      responses[0].result.payload
    );
    System.assertEquals('Sample Account', payload.get('accountName'));
    System.assertEquals(4, payload.get('totalOrders'));
    System.assertEquals(9000, payload.get('totalOrderValue'));
    System.assertEquals(3, payload.get('openOrders'));
    System.assertEquals(7000, payload.get('openOrderValue'));
    System.assertEquals(1, payload.get('delayedOrders'));
    System.assertEquals(1, payload.get('highRiskOpenOrders'));
  }
}
