export function createPipelineProps(recordId, state) {
  const expedite = {
    requestId: state.expedite.requestId,
    status: state.expedite.status,
    caseId: state.expedite.caseId,
    error: state.expedite.error
  };
  const orderPatch = state.orderPatch
    ? {
        orderId: state.orderPatch.orderId,
        priority: state.orderPatch.priority
      }
    : null;

  return new Map([
    ["v", 1],
    ["recordId", recordId],
    ["selectedOrderId", state.selectedOrderId],
    ["expedite", expedite],
    ["orderPatch", orderPatch]
  ]);
}
