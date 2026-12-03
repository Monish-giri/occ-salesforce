/**
 * Thin GraphQL client with centralized error handling and app-level telemetry.
 * Each invocation is one GraphQL request; pagination invokes this once per page.
 */
import { createDataSDK } from '@salesforce/platform-sdk';
import { recordApiCall } from '@/lib/apiTelemetry';

function isMutation(operation: string): boolean {
  return /^\\s*mutation\\b/.test(operation.replace(/#[^\\n\\r]*/g, ''));
}

function getOperationName(operation: string): string {
  const match = operation.match(/\\b(?:query|mutation|subscription)\\s*([A-Za-z_][A-Za-z0-9_]*)?/);
  return match?.[1] ?? (isMutation(operation) ? 'Anonymous mutation' : 'Anonymous query');
}

export async function executeGraphQL<TData, TVariables>(
  operation: string,
  variables?: TVariables
): Promise<TData> {
  const startedAt = performance.now();
  const operationName = getOperationName(operation);
  let status: 'Success' | 'Failed' = 'Failed';
  let detail: string | undefined;

  try {
    const data = await createDataSDK();
    const result = isMutation(operation)
      ? await data.graphql!.mutate<TData, TVariables>({
          mutation: operation,
          variables,
        })
      : await data.graphql!.query<TData, TVariables>({
          query: operation,
          variables,
        });

    if (result.errors?.length) {
      const msg = result.errors.map(error => error.message).join('; ');
      throw new Error(`GraphQL Error: ${msg}`);
    }
    if (result.data == null) throw new Error('GraphQL response data is null');

    status = 'Success';
    return result.data;
  } catch (error) {
    detail = error instanceof Error ? error.message : 'Unknown GraphQL error';
    throw error;
  } finally {
    recordApiCall({
      source: 'React',
      kind: 'GraphQL',
      operation: operationName,
      status,
      durationMs: performance.now() - startedAt,
      detail,
    });
  }
}
