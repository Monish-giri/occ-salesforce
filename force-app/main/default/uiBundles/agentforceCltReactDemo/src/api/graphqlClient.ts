import { createDataSDK } from "@salesforce/platform-sdk";

export async function executeGraphQL<TData, TVariables>(
  operation: string,
  variables?: TVariables
): Promise<TData> {
  const sdk = await createDataSDK();
  if (!sdk.graphql) {
    throw new Error("Salesforce GraphQL is unavailable in this UI Bundle.");
  }

  const result = await sdk.graphql.query<TData, TVariables>({
    query: operation,
    variables
  });

  if (result.errors?.length) {
    throw new Error(
      `GraphQL error: ${result.errors.map((error) => error.message).join("; ")}`
    );
  }
  if (result.data == null) {
    throw new Error("Salesforce returned no GraphQL data.");
  }

  return result.data;
}
