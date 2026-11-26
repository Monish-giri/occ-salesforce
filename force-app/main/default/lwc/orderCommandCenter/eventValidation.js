const SALESFORCE_ID = /^[a-zA-Z0-9]{15}$|^[a-zA-Z0-9]{18}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SHIPMENT_STATUSES = new Set(['Packed', 'Shipped', 'Delayed', 'Delivered']);
const ORDER_STATUSES = new Set(['Draft', 'Confirmed', 'Packed', 'Shipped', 'Delayed', 'Delivered', 'Cancelled']);
const PRIORITIES = new Set(['Normal', 'Expedited']);
const RISKS = new Set(['Low', 'Medium', 'High']);

function hasOnlyKeys(value, allowedKeys) {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
    return Object.keys(value).every((key) => allowedKeys.includes(key));
}

export function isSalesforceId(value) {
    return typeof value === 'string' && SALESFORCE_ID.test(value);
}

export function isValidOrderSelectedDetail(detail) {
    return (
        hasOnlyKeys(detail, ['orderId', 'orderName', 'status', 'priority', 'riskLevel']) &&
        isSalesforceId(detail.orderId) &&
        typeof detail.orderName === 'string' &&
        detail.orderName.length > 0 && detail.orderName.length <= 80 &&
        typeof detail.status === 'string' && ORDER_STATUSES.has(detail.status) &&
        typeof detail.priority === 'string' && PRIORITIES.has(detail.priority) &&
        typeof detail.riskLevel === 'string' && RISKS.has(detail.riskLevel)
    );
}

export function isValidExpeditionRequestedDetail(detail) {
    return (
        hasOnlyKeys(detail, ['orderId', 'requestId', 'reason']) &&
        isSalesforceId(detail.orderId) &&
        typeof detail.requestId === 'string' &&
        UUID.test(detail.requestId) &&
        typeof detail.reason === 'string' &&
        detail.reason.length <= 500
    );
}

export function isValidShipmentStatusChangedDetail(detail) {
    return (
        hasOnlyKeys(detail, ['orderId', 'status']) &&
        isSalesforceId(detail.orderId) &&
        typeof detail.status === 'string' &&
        SHIPMENT_STATUSES.has(detail.status)
    );
}
