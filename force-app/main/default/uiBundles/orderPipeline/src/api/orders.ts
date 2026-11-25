import { executeGraphQL } from './graphqlClient';

const ORDERS_QUERY = `
  query GetAccountOrders($accountId: ID!, $first: Int!, $after: String) {
    uiapi {
      query {
        Sales_Order__c(
          first: $first
          after: $after
          where: { Account__c: { eq: $accountId } }
        ) {
          edges {
            node {
              Id
              Name { value }
              Status__c { value }
              Total_Amount__c { value }
              Expected_Ship_Date__c { value }
              Priority__c { value }
              Risk_Level__c { value }
            }
          }
          pageInfo { hasNextPage endCursor }
        }
      }
    }
  }
`;

export interface SalesOrder {
  Id: string;
  Name?: { value?: string | null } | null;
  Status__c?: { value?: string | null } | null;
  Total_Amount__c?: { value?: number | null } | null;
  Expected_Ship_Date__c?: { value?: string | null } | null;
  Priority__c?: { value?: string | null } | null;
  Risk_Level__c?: { value?: string | null } | null;
}

interface OrdersResponse {
  uiapi: {
    query: {
      Sales_Order__c: {
        edges: Array<{ node: SalesOrder }>;
        pageInfo: { hasNextPage: boolean; endCursor?: string | null };
      };
    };
  };
}

export async function fetchAccountOrders(accountId: string): Promise<SalesOrder[]> {
  const orders: SalesOrder[] = [];
  let after: string | null = null;
  let hasNextPage = true;

  while (hasNextPage) {
    const response: OrdersResponse = await executeGraphQL<OrdersResponse, { accountId: string; first: number; after: string | null }>(
      ORDERS_QUERY,
      { accountId, first: 50, after }
    );
    const connection: OrdersResponse['uiapi']['query']['Sales_Order__c'] = response.uiapi.query.Sales_Order__c;
    orders.push(...connection.edges.map(edge => edge.node));
    hasNextPage = connection.pageInfo.hasNextPage;
    after = connection.pageInfo.endCursor ?? null;
    if (hasNextPage && !after) throw new Error('GraphQL pagination returned no cursor.');
  }

  return orders;
}
