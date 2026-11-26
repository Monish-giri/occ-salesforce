import {
    isSalesforceId,
    isValidExpeditionRequestedDetail,
    isValidOrderSelectedDetail,
    isValidShipmentStatusChangedDetail
} from '../eventValidation';

describe('Order Command Center event validation', () => {
    const validOrderId = 'a00aj00003zHrmRAAS';
    const validRequestId = '00000000-0000-4000-8000-000000000101';

    describe('isSalesforceId', () => {
        it('accepts 15- and 18-character Salesforce IDs', () => {
            expect(isSalesforceId('001000000000001')).toBe(true);
            expect(isSalesforceId(validOrderId)).toBe(true);
        });

        it('rejects malformed IDs and non-string values', () => {
            expect(isSalesforceId('not-an-id')).toBe(false);
            expect(isSalesforceId('00100000000000!')).toBe(false);
            expect(isSalesforceId(null)).toBe(false);
        });
    });

    describe('isValidOrderSelectedDetail', () => {
        it('accepts a valid order selection', () => {
            expect(isValidOrderSelectedDetail({ orderId: validOrderId, orderName: 'SO-0001', status: 'Confirmed', priority: 'Normal', riskLevel: 'Low' })).toBe(true);
        });

        it('rejects missing, malformed, or unexpected properties', () => {
            expect(isValidOrderSelectedDetail({})).toBe(false);
            expect(isValidOrderSelectedDetail({ orderId: 'bad', orderName: 'SO-0001', status: 'Confirmed', priority: 'Normal', riskLevel: 'Low' })).toBe(false);
            expect(isValidOrderSelectedDetail({ orderId: validOrderId, admin: true })).toBe(false);
            expect(isValidOrderSelectedDetail(null)).toBe(false);
        });
    });

    describe('isValidExpeditionRequestedDetail', () => {
        const validDetail = {
            orderId: validOrderId,
            requestId: validRequestId,
            reason: 'Customer needs this sooner.'
        };

        it('accepts a valid expedite intent', () => {
            expect(isValidExpeditionRequestedDetail(validDetail)).toBe(true);
        });

        it('rejects invalid IDs, UUIDs, oversized reasons, and injected properties', () => {
            expect(isValidExpeditionRequestedDetail({ ...validDetail, orderId: 'bad' })).toBe(false);
            expect(isValidExpeditionRequestedDetail({ ...validDetail, requestId: 'not-a-uuid' })).toBe(false);
            expect(isValidExpeditionRequestedDetail({ ...validDetail, reason: 'x'.repeat(501) })).toBe(false);
            expect(isValidExpeditionRequestedDetail({ ...validDetail, isAdmin: true })).toBe(false);
        });

        it('rejects non-object payloads', () => {
            expect(isValidExpeditionRequestedDetail(undefined)).toBe(false);
            expect(isValidExpeditionRequestedDetail([])).toBe(false);
        });
    });

    describe('isValidShipmentStatusChangedDetail', () => {
        it('accepts only the allowed shipment statuses', () => {
            expect(isValidShipmentStatusChangedDetail({ orderId: validOrderId, status: 'Delayed' })).toBe(true);
            expect(isValidShipmentStatusChangedDetail({ orderId: validOrderId, status: 'Delivered' })).toBe(true);
        });

        it('rejects unknown statuses and unexpected properties', () => {
            expect(isValidShipmentStatusChangedDetail({ orderId: validOrderId, status: 'Cancelled' })).toBe(false);
            expect(isValidShipmentStatusChangedDetail({ orderId: validOrderId, status: 'Delayed', extra: 'value' })).toBe(false);
        });
    });
});
