const SALESFORCE_ID = /^[a-zA-Z0-9]{15}$|^[a-zA-Z0-9]{18}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SHIPMENT_STATUSES = new Set(['Packed', 'Shipped', 'Delayed', 'Delivered']);

function hasOnlyKeys(value, allowedKeys) {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
        return false;
    }

    const keys = Object.keys(value);
    return keys.every((key) => allowedKeys.includes(key));
}

export function isSalesforceId(value) {
    return typeof value === 'string' && SALESFORCE_ID.test(value);
}

export function isValidOrderSelectedDetail(detail) {
    return (
        hasOnlyKeys(detail, ['orderId']) &&
        isSalesforceId(detail.orderId)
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
