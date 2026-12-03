import React from "react";

interface StatusSummary {
  status: string;
  count: number;
  amount: number;
}

interface OrderInsightsPayload {
  accountName: string;
  totalOrders: number;
  totalOrderValue: number;
  openOrders: number;
  openOrderValue: number;
  delayedOrders: number;
  highRiskOpenOrders: number;
  statusBreakdown: StatusSummary[];
}

type ParseResult =
  { ok: true; payload: OrderInsightsPayload } | { ok: false; error: string };

const STATUS_ORDER = [
  "Draft",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delayed",
  "Delivered",
  "Cancelled"
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonNegativeNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isNonNegativeInteger(value: unknown): value is number {
  return isNonNegativeNumber(value) && Number.isInteger(value);
}

function isStatusSummary(value: unknown): value is StatusSummary {
  return (
    isRecord(value) &&
    typeof value.status === "string" &&
    isNonNegativeInteger(value.count) &&
    isNonNegativeNumber(value.amount)
  );
}

function parsePayload(raw: string): ParseResult {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return { ok: false, error: "The order summary data could not be parsed." };
  }

  if (!isRecord(value) || typeof value.accountName !== "string") {
    return {
      ok: false,
      error: "The order summary data is missing its Account."
    };
  }

  const totalOrders = value.totalOrders;
  const totalOrderValue = value.totalOrderValue;
  const openOrders = value.openOrders;
  const openOrderValue = value.openOrderValue;
  const delayedOrders = value.delayedOrders;
  const highRiskOpenOrders = value.highRiskOpenOrders;
  if (
    !isNonNegativeInteger(totalOrders) ||
    !isNonNegativeNumber(totalOrderValue) ||
    !isNonNegativeInteger(openOrders) ||
    !isNonNegativeNumber(openOrderValue) ||
    !isNonNegativeInteger(delayedOrders) ||
    !isNonNegativeInteger(highRiskOpenOrders)
  ) {
    return {
      ok: false,
      error: "The order summary contains invalid metric values."
    };
  }

  const statusBreakdown = value.statusBreakdown;
  if (
    !Array.isArray(statusBreakdown) ||
    !statusBreakdown.every(isStatusSummary)
  ) {
    return {
      ok: false,
      error: "The order summary contains an invalid status breakdown."
    };
  }

  return {
    ok: true,
    payload: {
      accountName: value.accountName,
      totalOrders,
      totalOrderValue,
      openOrders,
      openOrderValue,
      delayedOrders,
      highRiskOpenOrders,
      statusBreakdown
    }
  };
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

export default function OrderInsightsCard({
  payloadJson
}: {
  payloadJson: string;
}) {
  const parsed = parsePayload(payloadJson);
  if (!parsed.ok) {
    return (
      <section role="alert" style={styles.error}>
        {parsed.error}
      </section>
    );
  }

  const payload = parsed.payload;
  const statusBreakdown = [...payload.statusBreakdown].sort((a, b) => {
    const aIndex = STATUS_ORDER.indexOf(a.status);
    const bIndex = STATUS_ORDER.indexOf(b.status);
    return (
      (aIndex < 0 ? STATUS_ORDER.length : aIndex) -
        (bIndex < 0 ? STATUS_ORDER.length : bIndex) ||
      a.status.localeCompare(b.status)
    );
  });
  const maxAmount = Math.max(...statusBreakdown.map((row) => row.amount), 1);

  return (
    <section aria-label="Account order health summary" style={styles.card}>
      <header style={styles.header}>
        <div>
          <p style={styles.eyebrow}>ACCOUNT ORDER HEALTH</p>
          <h2 style={styles.accountName}>{payload.accountName}</h2>
        </div>
        <span style={styles.badge}>LIVE DATA</span>
      </header>

      <div style={styles.metrics}>
        {[
          ["Total orders", String(payload.totalOrders)],
          ["Total order value", formatCurrency(payload.totalOrderValue)],
          ["Open orders", String(payload.openOrders)],
          ["Open order value", formatCurrency(payload.openOrderValue)]
        ].map(([label, value]) => (
          <div key={label} style={styles.metric}>
            <span style={styles.metricLabel}>{label}</span>
            <strong style={styles.metricValue}>{value}</strong>
          </div>
        ))}
      </div>

      <div style={styles.riskSummary}>
        <strong>Needs attention</strong>
        <span>
          {payload.delayedOrders} delayed · {payload.highRiskOpenOrders}{" "}
          high-risk open
        </span>
      </div>

      <h3 style={styles.chartTitle}>Order value by status</h3>
      {statusBreakdown.length === 0 ? (
        <p style={styles.empty}>No visible orders were returned.</p>
      ) : (
        <div aria-label="Order value by status" role="img" style={styles.chart}>
          {statusBreakdown.map((row) => (
            <div key={row.status} style={styles.row}>
              <span style={styles.status}>{row.status}</span>
              <div style={styles.track}>
                <div
                  style={{
                    ...styles.bar,
                    background:
                      row.status === "Delayed" ? "#d9534f" : "#1b96ff",
                    width: `${(row.amount / maxAmount) * 100}%`
                  }}
                />
              </div>
              <span style={styles.amount}>
                {formatCurrency(row.amount)} · {row.count}
              </span>
            </div>
          ))}
        </div>
      )}
      <p style={styles.note}>
        Open value excludes delivered and cancelled orders. Metrics reflect
        records visible to your Salesforce user.
      </p>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "#ffffff",
    border: "1px solid #dfe7f1",
    borderRadius: 12,
    boxSizing: "border-box",
    color: "#172033",
    fontFamily: "Arial, sans-serif",
    padding: 14,
    width: "100%"
  },
  header: {
    alignItems: "center",
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 12
  },
  eyebrow: {
    color: "#68758a",
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: 1,
    margin: "0 0 4px"
  },
  accountName: {
    fontSize: 15,
    margin: 0,
    overflowWrap: "anywhere"
  },
  badge: {
    background: "#edf5fc",
    borderRadius: 20,
    color: "#1769aa",
    fontSize: 8,
    fontWeight: 700,
    letterSpacing: 0.4,
    padding: "5px 7px"
  },
  metrics: {
    display: "grid",
    gap: 7,
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))"
  },
  metric: {
    background: "#f6f8fb",
    border: "1px solid #e6ebf2",
    borderRadius: 8,
    minWidth: 0,
    padding: 8
  },
  metricLabel: {
    color: "#69778b",
    display: "block",
    fontSize: 9,
    marginBottom: 4
  },
  metricValue: {
    display: "block",
    fontSize: 14,
    overflowWrap: "anywhere"
  },
  riskSummary: {
    alignItems: "center",
    background: "#fff8e6",
    border: "1px solid #f4dfaa",
    borderRadius: 8,
    color: "#694d00",
    display: "flex",
    flexWrap: "wrap",
    fontSize: 10,
    gap: 6,
    justifyContent: "space-between",
    marginTop: 9,
    padding: "8px 9px"
  },
  chartTitle: {
    fontSize: 12,
    margin: "13px 0 8px"
  },
  chart: {
    display: "grid",
    gap: 7
  },
  row: {
    alignItems: "center",
    display: "grid",
    gap: 7,
    gridTemplateColumns: "58px minmax(30px, 1fr) auto",
    minWidth: 0
  },
  status: {
    color: "#364152",
    fontSize: 9
  },
  track: {
    background: "#e9edf4",
    borderRadius: 99,
    height: 8,
    overflow: "hidden"
  },
  bar: {
    borderRadius: 99,
    height: "100%",
    minWidth: 2
  },
  amount: {
    color: "#364152",
    fontSize: 9,
    textAlign: "right",
    whiteSpace: "nowrap"
  },
  note: {
    color: "#7a8698",
    fontSize: 8,
    lineHeight: 1.4,
    margin: "9px 0 0"
  },
  empty: {
    color: "#69778b",
    fontSize: 10
  },
  error: {
    background: "#fff1f0",
    border: "1px solid #f2b8b5",
    borderRadius: 8,
    color: "#8e211b",
    fontFamily: "Arial, sans-serif",
    fontSize: 11,
    padding: 12
  }
};
