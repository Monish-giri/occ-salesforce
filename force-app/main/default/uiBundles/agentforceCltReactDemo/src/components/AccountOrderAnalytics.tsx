import { useEffect, useMemo, useState } from "react";
import { fetchAccountOrders, type SalesOrder } from "../api/orders";

const STATUS_ORDER = [
  "Draft",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delayed",
  "Delivered",
  "Cancelled"
];
const CLOSED_STATUSES = new Set(["Delivered", "Cancelled"]);
const SUGGESTED_QUESTIONS = [
  {
    label: "Order health",
    prompt:
      "Give me an order health summary for this Account, including total orders, total order value, open order value, delayed orders, and high-risk open orders."
  },
  {
    label: "Open value",
    prompt:
      "How much order value is still open for this Account, and which statuses contribute the most value?"
  },
  {
    label: "Delayed & high risk",
    prompt:
      "How many delayed or high-risk open orders does this Account have? Tell me what to prioritize."
  }
];

function amountOf(order: SalesOrder): number {
  const value = Number(order.Total_Amount__c?.value ?? 0);
  return Number.isFinite(value) ? value : 0;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

interface AccountOrderAnalyticsProps {
  accountId: string;
  accountName: string;
  onAskAgent: (question: string) => Promise<void>;
}

export default function AccountOrderAnalytics({
  accountId,
  accountName,
  onAskAgent
}: AccountOrderAnalyticsProps) {
  const [orders, setOrders] = useState<SalesOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [asking, setAsking] = useState<string | null>(null);
  const [askStatus, setAskStatus] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchAccountOrders(accountId)
      .then((result) => {
        if (!cancelled) setOrders(result);
      })
      .catch((cause: unknown) => {
        if (!cancelled) {
          setError(
            cause instanceof Error
              ? cause.message
              : "An unexpected error occurred while loading orders."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [accountId, refreshKey]);

  const metrics = useMemo(() => {
    const openOrders = orders.filter(
      (order) => !CLOSED_STATUSES.has(order.Status__c?.value ?? "")
    );
    return {
      totalOrders: orders.length,
      openValue: openOrders.reduce(
        (total, order) => total + amountOf(order),
        0
      ),
      delayedOrders: openOrders.filter(
        (order) => order.Status__c?.value === "Delayed"
      ).length,
      highRiskOrders: openOrders.filter(
        (order) => order.Risk_Level__c?.value === "High"
      ).length
    };
  }, [orders]);

  const statusTotals = useMemo(() => {
    const totals = new Map<string, { count: number; amount: number }>();
    STATUS_ORDER.forEach((status) =>
      totals.set(status, { count: 0, amount: 0 })
    );

    orders.forEach((order) => {
      const status = order.Status__c?.value || "Unknown";
      const total = totals.get(status) ?? { count: 0, amount: 0 };
      total.count += 1;
      total.amount += amountOf(order);
      totals.set(status, total);
    });

    return Array.from(totals.entries()).filter(([, total]) => total.count > 0);
  }, [orders]);
  const maxAmount = Math.max(
    ...statusTotals.map(([, total]) => total.amount),
    1
  );

  async function handleAskAgent(question: string, label: string) {
    setAsking(label);
    setAskStatus(null);
    try {
      await onAskAgent(question);
      setAskStatus(
        "Question sent. Look for the Order Health Card in Agentforce's reply."
      );
    } catch (cause) {
      setAskStatus(
        cause instanceof Error
          ? cause.message
          : "The request could not be sent."
      );
    } finally {
      setAsking(null);
    }
  }

  return (
    <section
      style={{
        background: "#fff",
        border: "1px solid #d8dde6",
        borderRadius: 12,
        boxShadow: "0 2px 8px rgba(23, 32, 51, 0.08)",
        minWidth: 0,
        padding: 18
      }}
    >
      <header
        style={{
          alignItems: "flex-start",
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          justifyContent: "space-between"
        }}
      >
        <div>
          <p style={{ color: "#5c5c5c", fontSize: 12, margin: "0 0 6px" }}>
            LIVE SALESFORCE DATA
          </p>
          <h2 style={{ fontSize: 20, margin: 0 }}>Order health</h2>
        </div>
        <button
          disabled={loading}
          onClick={() => setRefreshKey((key) => key + 1)}
          style={{
            background: "#fff",
            border: "1px solid #c9cdd5",
            borderRadius: 6,
            cursor: loading ? "not-allowed" : "pointer",
            padding: "7px 10px"
          }}
          type="button"
        >
          Refresh
        </button>
      </header>

      <p style={{ color: "#5c5c5c", fontSize: 13, margin: "8px 0 16px" }}>
        {accountName}: status mix, open value, and delivery risks.
      </p>

      {loading && (
        <p role="status" style={{ color: "#5c5c5c" }}>
          Loading related sales orders...
        </p>
      )}
      {error && (
        <div
          role="alert"
          style={{
            background: "#fff1f0",
            border: "1px solid #f2b8b5",
            borderRadius: 8,
            color: "#8e211b",
            padding: 12
          }}
        >
          <strong>Could not load Account orders.</strong>
          <p style={{ margin: "4px 0 0" }}>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
          {orders.length === 0 ? (
            <p style={{ color: "#5c5c5c" }}>
              No sales orders are visible for this Account.
            </p>
          ) : (
            <>
              <div
                style={{
                  display: "grid",
                  gap: 8,
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  marginBottom: 18
                }}
              >
                {[
                  ["Total orders", String(metrics.totalOrders)],
                  ["Open value", formatCurrency(metrics.openValue)],
                  ["Delayed", String(metrics.delayedOrders)],
                  ["High-risk open", String(metrics.highRiskOrders)]
                ].map(([label, value]) => (
                  <div
                    key={label}
                    style={{
                      background: "#f7f8fa",
                      border: "1px solid #e5e8ef",
                      borderRadius: 8,
                      padding: 10
                    }}
                  >
                    <span
                      style={{
                        color: "#5c5c5c",
                        display: "block",
                        fontSize: 11,
                        marginBottom: 4
                      }}
                    >
                      {label}
                    </span>
                    <strong style={{ fontSize: 16 }}>{value}</strong>
                  </div>
                ))}
              </div>

              <h3 style={{ fontSize: 14, margin: "0 0 10px" }}>
                Order value by status
              </h3>
              <div
                aria-label="Sales order value grouped by status"
                role="img"
                style={{ display: "grid", gap: 10 }}
              >
                {statusTotals.map(([status, total]) => (
                  <div
                    key={status}
                    style={{
                      alignItems: "center",
                      display: "grid",
                      gap: 8,
                      gridTemplateColumns: "72px minmax(30px, 1fr) auto",
                      minWidth: 0
                    }}
                  >
                    <span style={{ fontSize: 11 }}>{status}</span>
                    <div
                      style={{
                        background: "#e9edf4",
                        borderRadius: 99,
                        height: 12,
                        overflow: "hidden"
                      }}
                    >
                      <div
                        style={{
                          background:
                            status === "Delayed" ? "#d9534f" : "#1b96ff",
                          borderRadius: 99,
                          height: "100%",
                          minWidth: total.amount > 0 ? 3 : 0,
                          width: `${(total.amount / maxAmount) * 100}%`
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 11, textAlign: "right" }}>
                      {formatCurrency(total.amount)} · {total.count}
                    </span>
                  </div>
                ))}
              </div>
              <p style={{ color: "#5c5c5c", fontSize: 11, margin: "10px 0 0" }}>
                Bars show total value; the final number is order count. Open
                value excludes delivered and cancelled orders.
              </p>
            </>
          )}
        </>
      )}

      <div
        style={{
          borderTop: "1px solid #e5e8ef",
          marginTop: 16,
          paddingTop: 14
        }}
      >
        <p style={{ color: "#5c5c5c", fontSize: 11, margin: "0 0 8px" }}>
          TRY ASKING AGENTFORCE
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
          {SUGGESTED_QUESTIONS.map(({ label, prompt }) => (
            <button
              disabled={asking !== null || loading || Boolean(error)}
              key={label}
              onClick={() => handleAskAgent(prompt, label)}
              style={{
                background: label === "Order health" ? "#0176d3" : "#f2f7fc",
                border:
                  label === "Order health"
                    ? "1px solid #0176d3"
                    : "1px solid #c8dff1",
                borderRadius: 6,
                color: label === "Order health" ? "#fff" : "#1769aa",
                cursor:
                  asking !== null || loading || Boolean(error)
                    ? "not-allowed"
                    : "pointer",
                fontSize: 11,
                fontWeight: 700,
                padding: "8px 10px"
              }}
              type="button"
            >
              {asking === label ? "Sending..." : label}
            </button>
          ))}
        </div>
        {askStatus && (
          <p
            role="status"
            style={{ color: "#5c5c5c", fontSize: 12, margin: "8px 0 0" }}
          >
            {askStatus}
          </p>
        )}
      </div>
    </section>
  );
}
