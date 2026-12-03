import { LightningElement, api } from "lwc";

const STATUS_ORDER = [
  "Draft",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delayed",
  "Delivered",
  "Cancelled"
];

function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonNegativeNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isNonNegativeInteger(value) {
  return isNonNegativeNumber(value) && Number.isInteger(value);
}

function isStatusSummary(value) {
  return (
    isRecord(value) &&
    typeof value.status === "string" &&
    isNonNegativeInteger(value.count) &&
    isNonNegativeNumber(value.amount)
  );
}

function parsePayload(raw) {
  if (typeof raw !== "string") {
    return { ok: false, error: "The order summary payload is missing." };
  }

  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return { ok: false, error: "The order summary payload is invalid JSON." };
  }

  if (
    !isRecord(value) ||
    typeof value.accountName !== "string" ||
    !isNonNegativeInteger(value.totalOrders) ||
    !isNonNegativeNumber(value.totalOrderValue) ||
    !isNonNegativeInteger(value.openOrders) ||
    !isNonNegativeNumber(value.openOrderValue) ||
    !isNonNegativeInteger(value.delayedOrders) ||
    !isNonNegativeInteger(value.highRiskOpenOrders) ||
    !Array.isArray(value.statusBreakdown) ||
    !value.statusBreakdown.every(isStatusSummary)
  ) {
    return {
      ok: false,
      error: "The order summary data is incomplete or invalid."
    };
  }

  return {
    ok: true,
    payload: {
      accountName: value.accountName,
      totalOrders: value.totalOrders,
      totalOrderValue: value.totalOrderValue,
      openOrders: value.openOrders,
      openOrderValue: value.openOrderValue,
      delayedOrders: value.delayedOrders,
      highRiskOpenOrders: value.highRiskOpenOrders,
      statusBreakdown: value.statusBreakdown
    }
  };
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

export default class AccountOrderHealthCardRenderer extends LightningElement {
  @api value;

  get title() {
    return this.value?.title || "Account order health";
  }

  get message() {
    return this.value?.message || "";
  }

  get parsedPayload() {
    return parsePayload(this.value?.payload);
  }

  get hasError() {
    return !this.parsedPayload.ok;
  }

  get errorMessage() {
    return this.parsedPayload.error;
  }

  get accountName() {
    return this.parsedPayload.ok ? this.parsedPayload.payload.accountName : "";
  }

  get metrics() {
    if (!this.parsedPayload.ok) return [];
    const payload = this.parsedPayload.payload;
    return [
      { key: "totalOrders", label: "Total orders", value: payload.totalOrders },
      {
        key: "totalOrderValue",
        label: "Total order value",
        value: formatCurrency(payload.totalOrderValue)
      },
      { key: "openOrders", label: "Open orders", value: payload.openOrders },
      {
        key: "openOrderValue",
        label: "Open order value",
        value: formatCurrency(payload.openOrderValue)
      }
    ];
  }

  get attentionSummary() {
    if (!this.parsedPayload.ok) return "";
    const payload = this.parsedPayload.payload;
    return `${payload.delayedOrders} delayed · ${payload.highRiskOpenOrders} high-risk open`;
  }

  get statusRows() {
    if (!this.parsedPayload.ok) return [];
    const rows = [...this.parsedPayload.payload.statusBreakdown].sort(
      (left, right) => {
        const leftIndex = STATUS_ORDER.indexOf(left.status);
        const rightIndex = STATUS_ORDER.indexOf(right.status);
        return (
          (leftIndex < 0 ? STATUS_ORDER.length : leftIndex) -
            (rightIndex < 0 ? STATUS_ORDER.length : rightIndex) ||
          left.status.localeCompare(right.status)
        );
      }
    );
    const maxAmount = Math.max(...rows.map((row) => row.amount), 1);
    return rows.map((row) => ({
      ...row,
      amountLabel: formatCurrency(row.amount),
      barClass: row.status === "Delayed" ? "bar delayed" : "bar",
      barStyle: `width: ${(row.amount / maxAmount) * 100}%`
    }));
  }
}
