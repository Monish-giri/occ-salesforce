import { createPipelineProps } from "../hostProps";

describe("createPipelineProps", () => {
  it("returns a Map snapshot that avoids LWC proxying and copies nested state", () => {
    const state = {
      selectedOrderId: "a00aj00003zHrmRAAS",
      expedite: {
        requestId: null,
        status: "idle",
        caseId: null,
        error: null
      },
      orderPatch: {
        orderId: "a00aj00003zHrmRAAS",
        priority: "Expedited"
      }
    };

    const props = createPipelineProps("001000000000001AAA", state);
    const snapshot = Object.fromEntries(props);

    expect(props).toBeInstanceOf(Map);
    expect(snapshot.expedite).not.toBe(state.expedite);
    expect(snapshot.orderPatch).not.toBe(state.orderPatch);
    expect(snapshot).toEqual({
      v: 1,
      recordId: "001000000000001AAA",
      selectedOrderId: "a00aj00003zHrmRAAS",
      expedite: {
        requestId: null,
        status: "idle",
        caseId: null,
        error: null
      },
      orderPatch: {
        orderId: "a00aj00003zHrmRAAS",
        priority: "Expedited"
      }
    });
  });

  it("keeps an absent order patch null", () => {
    const props = createPipelineProps("001000000000001AAA", {
      selectedOrderId: null,
      expedite: {
        requestId: null,
        status: "idle",
        caseId: null,
        error: null
      },
      orderPatch: null
    });

    expect(Object.fromEntries(props)).toEqual({
      v: 1,
      recordId: "001000000000001AAA",
      selectedOrderId: null,
      expedite: {
        requestId: null,
        status: "idle",
        caseId: null,
        error: null
      },
      orderPatch: null
    });
  });
});
