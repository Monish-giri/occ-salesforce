import { createElement } from "lwc";
import AccountOrderHealthCardRenderer from "c/accountOrderHealthCardRenderer";

const payload = {
  accountName: "OCC Demo Account 01",
  totalOrders: 15,
  totalOrderValue: 28125,
  openOrders: 11,
  openOrderValue: 19625,
  delayedOrders: 2,
  highRiskOpenOrders: 3,
  statusBreakdown: [
    { status: "Draft", count: 3, amount: 5625 },
    { status: "Delayed", count: 2, amount: 3875 }
  ]
};

describe("c-account-order-health-card-renderer", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("renders a standard LWC order summary and status chart", () => {
    const element = createElement("c-account-order-health-card-renderer", {
      is: AccountOrderHealthCardRenderer
    });
    element.value = {
      title: "OCC Demo Account 01 - Order Health",
      message: "Verified account order metrics.",
      payload: JSON.stringify(payload)
    };
    document.body.appendChild(element);

    const root = element.shadowRoot;
    expect(root.textContent).toContain("OCC Demo Account 01");
    expect(root.textContent).toContain("$28,125");
    expect(root.textContent).toContain("$19,625");
    expect(root.textContent).toContain("2 delayed · 3 high-risk open");
    expect(root.querySelector('[role="img"]')).not.toBeNull();
    expect(root.querySelector(".bar.delayed").getAttribute("style")).toContain(
      "width:"
    );
  });

  it("surfaces invalid payloads instead of rendering a success-shaped card", () => {
    const element = createElement("c-account-order-health-card-renderer", {
      is: AccountOrderHealthCardRenderer
    });
    element.value = { payload: "not-json" };
    document.body.appendChild(element);

    expect(element.shadowRoot.querySelector('[role="alert"]').textContent).toBe(
      "The order summary payload is invalid JSON."
    );
    expect(element.shadowRoot.querySelector('[role="img"]')).toBeNull();
  });
});
