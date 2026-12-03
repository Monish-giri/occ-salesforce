import { createElement } from "lwc";
import AgentforceCltReactRenderer from "c/agentforceCltReactRenderer";

const value = {
  title: "OCC Demo Account 01 - Order Health",
  message: "Verified account order metrics.",
  payload: JSON.stringify({
    accountName: "OCC Demo Account 01",
    totalOrders: 15,
    totalOrderValue: 28125,
    openOrders: 11,
    openOrderValue: 19625,
    delayedOrders: 2,
    highRiskOpenOrders: 3,
    statusBreakdown: [{ status: "Draft", count: 3, amount: 5625 }]
  })
};

describe("c-agentforce-clt-react-renderer", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("renders the structured result through a native LWC", () => {
    const element = createElement("c-agentforce-clt-react-renderer", {
      is: AgentforceCltReactRenderer
    });
    element.value = value;
    document.body.appendChild(element);

    const renderer = element.shadowRoot.querySelector(
      "c-account-order-health-card-renderer"
    );
    expect(renderer).not.toBeNull();
    expect(renderer.value).toEqual(value);
    expect(
      element.shadowRoot.querySelector("lightning-ui-embedding")
    ).toBeNull();
  });
});
