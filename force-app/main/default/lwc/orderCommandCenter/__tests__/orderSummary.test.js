import { createSelectedOrder } from "../orderSummary";

describe("createSelectedOrder", () => {
  it("maps the Apex order summary DTO to host display fields", () => {
    expect(
      createSelectedOrder("a00aj00003zHrmYAAS", {
        orderNumber: "SO-0007",
        status: "Draft",
        priority: "Expedited",
        riskLevel: "Medium"
      })
    ).toEqual({
      orderId: "a00aj00003zHrmYAAS",
      orderName: "SO-0007",
      status: "Draft",
      priority: "Expedited",
      riskLevel: "Medium"
    });
  });
});
