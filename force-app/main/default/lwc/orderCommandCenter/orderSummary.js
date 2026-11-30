export function createSelectedOrder(orderId, summary) {
  return {
    orderId,
    orderName: summary?.orderNumber ?? "Selected order",
    status: summary?.status ?? "Draft",
    priority: summary?.priority ?? "Normal",
    riskLevel: summary?.riskLevel ?? "Low"
  };
}
