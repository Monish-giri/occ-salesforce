import { describe, expect, it } from 'vitest';
import { normalizeHostProps } from './useHostState';

describe('normalizeHostProps', () => {
  it('converts the host Map snapshot into typed props', () => {
    const props = normalizeHostProps(
      new Map<string, unknown>([
        ['v', 1],
        ['recordId', '001000000000001AAA'],
        ['selectedOrderId', 'a00aj00003zHrmRAAS'],
        [
          'expedite',
          { requestId: null, status: 'idle', caseId: null, error: null },
        ],
        [
          'orderPatch',
          { orderId: 'a00aj00003zHrmRAAS', priority: 'Expedited' },
        ],
      ])
    );

    expect(props).toEqual({
      v: 1,
      recordId: '001000000000001AAA',
      selectedOrderId: 'a00aj00003zHrmRAAS',
      expedite: { requestId: null, status: 'idle', caseId: null, error: null },
      orderPatch: { orderId: 'a00aj00003zHrmRAAS', priority: 'Expedited' },
    });
  });

  it('accepts plain object host state updates', () => {
    expect(
      normalizeHostProps({
        recordId: '001000000000001AAA',
        selectedOrderId: 'a00aj00003zHrmRAAS',
      })
    ).toEqual({
      recordId: '001000000000001AAA',
      selectedOrderId: 'a00aj00003zHrmRAAS',
    });
  });

  it('rejects invalid snapshots and drops malformed fields', () => {
    expect(normalizeHostProps(null)).toBeNull();
    expect(
      normalizeHostProps({
        recordId: 123,
        selectedOrderId: false,
        expedite: { status: 1 },
        orderPatch: { orderId: 'a00aj00003zHrmRAAS' },
      })
    ).toEqual({});
  });
});
