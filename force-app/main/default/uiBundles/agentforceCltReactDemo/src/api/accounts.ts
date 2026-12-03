import { executeGraphQL } from "./graphqlClient";

const ACCOUNTS_QUERY = `
  query GetAccounts($first: Int!, $after: String) {
    uiapi {
      query {
        Account(first: $first, after: $after) {
          edges {
            node {
              Id
              Name { value }
              Type { value }
              Industry { value }
              BillingCity { value }
              BillingState { value }
            }
          }
          pageInfo { hasNextPage endCursor }
        }
      }
    }
  }
`;

export interface SalesforceAccount {
  Id: string;
  Name?: { value?: string | null } | null;
  Type?: { value?: string | null } | null;
  Industry?: { value?: string | null } | null;
  BillingCity?: { value?: string | null } | null;
  BillingState?: { value?: string | null } | null;
}

interface AccountsResponse {
  uiapi: {
    query: {
      Account: {
        edges: Array<{ node: SalesforceAccount }>;
        pageInfo: { hasNextPage: boolean; endCursor?: string | null };
      };
    };
  };
}

export async function fetchAccounts(): Promise<SalesforceAccount[]> {
  const accounts: SalesforceAccount[] = [];
  let after: string | null = null;
  let hasNextPage = true;

  while (hasNextPage) {
    const data: AccountsResponse = await executeGraphQL<
      AccountsResponse,
      { first: number; after: string | null }
    >(ACCOUNTS_QUERY, { first: 100, after });

    const connection: AccountsResponse["uiapi"]["query"]["Account"] =
      data.uiapi.query.Account;
    accounts.push(...connection.edges.map((edge) => edge.node));
    hasNextPage = connection.pageInfo.hasNextPage;
    after = connection.pageInfo.endCursor ?? null;
    if (hasNextPage && !after) {
      throw new Error("Account pagination returned no cursor.");
    }
  }

  return accounts.sort((a, b) =>
    (a.Name?.value ?? "").localeCompare(b.Name?.value ?? "")
  );
}
