import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "@salesforce/platform-sdk/ui-embedding";
import { embedAgentforceClient } from "@salesforce/agentforce-conversation-client";
import {
  createAccEmbedder,
  getAccEmbed
} from "@salesforce/agentforce-conversation-client/ui-bundle";
import { fetchAccounts, type SalesforceAccount } from "./api/accounts";
import AccountOrderAnalytics from "./components/AccountOrderAnalytics";
import OrderInsightsCard from "./components/OrderInsightsCard";

const agentforceEmbedder = createAccEmbedder(embedAgentforceClient);
const AGENT_ID = "0Xxaj000004xWsqCAE";
const salesforceOrigin = (
  globalThis as typeof globalThis & {
    SFDC_ENV?: { orgUrl?: string };
  }
).SFDC_ENV?.orgUrl;

function accountName(account: SalesforceAccount): string {
  return account.Name?.value?.trim() || "Unnamed Account";
}

function accountLocation(account: SalesforceAccount): string {
  return [account.BillingCity?.value, account.BillingState?.value]
    .filter(Boolean)
    .join(", ");
}

function withBridgeAckTimeout<T>(
  operation: Promise<T>,
  operationName: string
): Promise<T> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  return Promise.race([
    operation,
    new Promise<T>((_, reject) => {
      timeoutId = setTimeout(
        () =>
          reject(
            new Error(
              `${operationName} was not acknowledged within 10 seconds.`
            )
          ),
        10_000
      );
    })
  ]).finally(() => {
    if (timeoutId !== undefined) clearTimeout(timeoutId);
  });
}

function AgentforceChat({ onStatus }: { onStatus: (status: string) => void }) {
  useEffect(() => {
    let active = true;
    let readyFrame: HTMLElement | null = null;
    const handleAccReady = () => {
      if (active) onStatus("Agentforce ready");
    };

    try {
      agentforceEmbedder.embedAcc(
        {
          agentId: AGENT_ID,
          agentLabel: "Account Order Assistant",
          floatingButtonLabel: "Ask Agentforce",
          styleTokens: {
            fabBackground: "#0176d3",
            fabForegroundColor: "#ffffff",
            headerBlockBackground: "#0176d3",
            headerBlockTextColor: "#ffffff"
          },
          renderingConfig: {
            mode: "floating",
            showHeaderIcon: true
          }
        },
        {
          salesforceOrigin
        },
        undefined,
        {
          onError: (error) => {
            console.error("Agentforce chat failed to load.", error);
            const type =
              typeof error === "object" &&
              error !== null &&
              "type" in error &&
              typeof error.type === "string"
                ? error.type
                : "unknown";
            onStatus(`Agentforce failed to load (${type}).`);
          }
        }
      );

      // The UI-bundle embedder registers its bridge asynchronously after
      // embedAcc() starts. Retry briefly instead of reading it synchronously.
      void (async () => {
        const deadline = Date.now() + 10_000;
        let embed = getAccEmbed();
        while (active && !embed && Date.now() < deadline) {
          await new Promise((resolve) => setTimeout(resolve, 50));
          embed = getAccEmbed();
        }
        if (!active) return;
        if (!embed) {
          onStatus("Agentforce chat bridge did not initialize within 10 seconds.");
          return;
        }

        readyFrame = embed.chatClientComponent;
        // Only mark the chat ready after ACC explicitly signals readiness.
        readyFrame.addEventListener("accready", handleAccReady, { once: true });
      })();
    } catch (error) {
      console.error("Agentforce chat could not be initialized.", error);
      onStatus(
        `Agentforce could not be initialized: ${
          error instanceof Error ? error.message : String(error)
        }`
      );
    }

    return () => {
      active = false;
      readyFrame?.removeEventListener("accready", handleAccReady);
    };
  }, [onStatus]);

  return null;
}

function App() {
  const [accounts, setAccounts] = useState<SalesforceAccount[]>([]);
  const [selectedAccountId, setSelectedAccountId] = useState("");
  const [search, setSearch] = useState("");
  const [agentStatus, setAgentStatus] = useState("Connecting to Agentforce...");
  const [contextStatus, setContextStatus] = useState("");
  const [loadingAccounts, setLoadingAccounts] = useState(true);
  const [accountsError, setAccountsError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAccounts()
      .then((result) => {
        if (cancelled) return;
        setAccounts(result);
        setSelectedAccountId(result[0]?.Id ?? "");
      })
      .catch((cause: unknown) => {
        if (!cancelled) {
          setAccountsError(
            cause instanceof Error
              ? cause.message
              : "An unexpected error occurred while loading Accounts."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingAccounts(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredAccounts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    if (!query) return accounts;
    return accounts.filter((account) =>
      [
        accountName(account),
        account.Type?.value,
        account.Industry?.value,
        accountLocation(account)
      ]
        .filter(Boolean)
        .some((value) => value?.toLocaleLowerCase().includes(query))
    );
  }, [accounts, search]);

  const selectedAccount = accounts.find(
    (account) => account.Id === selectedAccountId
  );
  const selectedAccountName = selectedAccount
    ? accountName(selectedAccount)
    : "";

  useEffect(() => {
    if (agentStatus !== "Agentforce ready" || !selectedAccount) return;

    const embed = getAccEmbed();
    if (!embed) return;

    let active = true;
    withBridgeAckTimeout(
      embed.setContext(
        [
          {
            name: "$Context.selectedAccountId",
            value: selectedAccount.Id,
            type: "Text"
          },
          {
            name: "$Context.selectedAccountName",
            value: selectedAccountName,
            type: "Text"
          }
        ],
        { awaitApplied: true }
      ),
      "Account context"
    )
      .then(({ applied }) => {
        if (active) {
          setContextStatus(
            `Context sent to agent: ${selectedAccountName} (${selectedAccount.Id}), variables applied: ${applied}`
          );
        }
        if (active && applied !== 2) {
          setAgentStatus(
            "Agentforce is ready, but the selected Account context was not applied."
          );
        }
      })
      .catch((cause: unknown) => {
        console.error(
          "Could not sync the selected Account with Agentforce.",
          cause
        );
        if (active) {
          setAgentStatus(
            `Agentforce is ready, but Account context failed: ${
              cause instanceof Error ? cause.message : String(cause)
            }`
          );
        }
      });

    return () => {
      active = false;
    };
  }, [agentStatus, selectedAccount?.Id]);

  async function askAgent(question: string) {
    const embed = getAccEmbed();
    if (!embed) {
      throw new Error("Agentforce is not ready yet.");
    }
    if (!selectedAccount) {
      throw new Error("Select an Account before asking for an analysis.");
    }

    const contextResult = await withBridgeAckTimeout(
      embed.setContext(
        [
          {
            name: "$Context.selectedAccountId",
            value: selectedAccount.Id,
            type: "Text"
          },
          {
            name: "$Context.selectedAccountName",
            value: selectedAccountName,
            type: "Text"
          }
        ],
        { awaitApplied: true }
      ),
      "Account context"
    );

    if (contextResult.applied !== 2) {
      throw new Error("Agentforce did not acknowledge the selected Account context.");
    }

    await withBridgeAckTimeout(
      embed.execute(
        `${question}\n\nAnalyze the selected Account "${selectedAccountName}" using the current Account context supplied by the host application. Use the Summarize Account Orders action and include its native Order Health Card. Do not ask the user for an Account ID, use another Account, or invent metrics.`,
        AGENT_ID
      ),
      "Agentforce request"
    );
  }

  return (
    <main style={styles.page}>
      <header style={styles.topbar}>
        <AgentforceChat onStatus={setAgentStatus} />
        <div style={styles.brandMark} aria-hidden="true">
          O
        </div>
        <div>
          <p style={styles.eyebrow}>SALESFORCE · ORDER INTELLIGENCE</p>
          <h1 style={styles.pageTitle}>Account Order Explorer</h1>
          <p style={styles.subtitle}>
            Browse Accounts, understand order health, and ask Agentforce for an
            explanation.
          </p>
          <p role="status" style={styles.agentStatus}>
            {agentStatus}
          </p>
          {contextStatus && (
            <p role="status" style={styles.agentStatus}>
              {contextStatus}
            </p>
          )}
        </div>
      </header>

      <div style={styles.workspace}>
        <aside style={styles.panel}>
          <div style={styles.panelHeading}>
            <div>
              <p style={styles.eyebrow}>YOUR SALESFORCE DATA</p>
              <h2 style={styles.panelTitle}>Accounts</h2>
            </div>
            {!loadingAccounts && (
              <span style={styles.countBadge}>{accounts.length}</span>
            )}
          </div>
          <label htmlFor="account-search" style={styles.searchLabel}>
            Find an Account
          </label>
          <input
            autoComplete="off"
            id="account-search"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, industry, location..."
            style={styles.searchInput}
            type="search"
            value={search}
          />

          {loadingAccounts && (
            <p role="status" style={styles.mutedText}>
              Loading Accounts from Salesforce...
            </p>
          )}
          {accountsError && (
            <div role="alert" style={styles.errorBox}>
              <strong>Could not load Accounts.</strong>
              <p style={{ margin: "5px 0 0" }}>{accountsError}</p>
            </div>
          )}
          {!loadingAccounts && !accountsError && accounts.length === 0 && (
            <p style={styles.mutedText}>
              No Accounts are visible to your Salesforce user.
            </p>
          )}
          {!loadingAccounts &&
            !accountsError &&
            accounts.length > 0 &&
            filteredAccounts.length === 0 && (
              <p style={styles.mutedText}>No Accounts match your search.</p>
            )}

          <div aria-label="Salesforce Accounts" style={styles.accountList}>
            {filteredAccounts.map((account) => {
              const isSelected = account.Id === selectedAccountId;
              const location = accountLocation(account);
              return (
                <button
                  aria-current={isSelected ? "true" : undefined}
                  key={account.Id}
                  onClick={() => setSelectedAccountId(account.Id)}
                  style={{
                    ...styles.accountButton,
                    ...(isSelected ? styles.selectedAccountButton : {})
                  }}
                  type="button"
                >
                  <span style={styles.accountName}>{accountName(account)}</span>
                  <span style={styles.accountMeta}>
                    {[account.Type?.value, account.Industry?.value]
                      .filter(Boolean)
                      .join(" · ") || "Account"}
                  </span>
                  {location && (
                    <span style={styles.accountMeta}>{location}</span>
                  )}
                </button>
              );
            })}
          </div>
          <p style={styles.listFootnote}>
            Showing {filteredAccounts.length} of {accounts.length} Accounts
          </p>
        </aside>

        {selectedAccount ? (
          <section style={styles.dashboardColumn}>
            <div style={styles.accountBanner}>
              <div>
                <p style={styles.eyebrow}>SELECTED ACCOUNT</p>
                <h2 style={styles.selectedAccountTitle}>
                  {selectedAccountName}
                </h2>
                <p style={styles.mutedText}>
                  {[
                    selectedAccount.Type?.value,
                    selectedAccount.Industry?.value,
                    accountLocation(selectedAccount)
                  ]
                    .filter(Boolean)
                    .join(" · ") || "Account order overview"}
                </p>
              </div>
              <div aria-hidden="true" style={styles.accountIcon}>
                {selectedAccountName.charAt(0).toUpperCase()}
              </div>
            </div>
            <AccountOrderAnalytics
              accountId={selectedAccount.Id}
              accountName={selectedAccountName}
              onAskAgent={askAgent}
            />
          </section>
        ) : (
          <section style={styles.emptyState}>
            <div style={styles.emptyIcon} aria-hidden="true">
              {accountsError ? "!" : "↗"}
            </div>
            <h2 style={styles.panelTitle}>
              {accountsError
                ? "Account data is unavailable"
                : loadingAccounts
                  ? "Preparing your workspace"
                  : "Select an Account"}
            </h2>
            <p style={styles.mutedText}>
              {accountsError
                ? "Resolve the Salesforce data access issue and reload the app."
                : "Choose an Account from the list to see its related sales orders and insights."}
            </p>
          </section>
        )}
      </div>
      <footer style={styles.footer}>
        Account and order data are retrieved from Salesforce using the signed-in
        user&apos;s access.
      </footer>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    background: "#f3f6fb",
    boxSizing: "border-box",
    color: "#172033",
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    padding: "24px 28px"
  },
  topbar: {
    alignItems: "center",
    display: "flex",
    gap: 14,
    margin: "0 auto 22px",
    maxWidth: 1800
  },
  brandMark: {
    alignItems: "center",
    background: "linear-gradient(135deg, #0176d3, #00a1e0)",
    borderRadius: 12,
    boxShadow: "0 6px 16px rgba(1, 118, 211, .22)",
    color: "#fff",
    display: "flex",
    fontSize: 22,
    fontWeight: 700,
    height: 46,
    justifyContent: "center",
    width: 46
  },
  eyebrow: {
    color: "#68758a",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: 1.1,
    margin: "0 0 5px"
  },
  pageTitle: { fontSize: 25, letterSpacing: -0.5, margin: 0 },
  subtitle: { color: "#667085", fontSize: 13, margin: "5px 0 0" },
  agentStatus: { color: "#69778b", fontSize: 11, margin: "4px 0 0" },
  workspace: {
    alignItems: "start",
    display: "grid",
    gap: 16,
    gridTemplateColumns: "minmax(230px, 270px) minmax(0, 1fr)",
    margin: "0 auto",
    maxWidth: 1800
  },
  panel: {
    background: "#fff",
    border: "1px solid #e1e7f0",
    borderRadius: 12,
    boxShadow: "0 3px 12px rgba(23, 32, 51, .045)",
    minWidth: 0,
    padding: 16
  },
  panelHeading: {
    alignItems: "center",
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 14
  },
  panelTitle: { fontSize: 18, letterSpacing: -0.2, margin: 0 },
  countBadge: {
    background: "#edf5fc",
    borderRadius: 20,
    color: "#1769aa",
    fontSize: 12,
    fontWeight: 700,
    padding: "5px 9px"
  },
  searchLabel: {
    color: "#364152",
    display: "block",
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 6
  },
  searchInput: {
    background: "#fff",
    border: "1px solid #cbd4e1",
    borderRadius: 7,
    boxSizing: "border-box",
    font: "inherit",
    fontSize: 12,
    marginBottom: 10,
    outlineColor: "#0176d3",
    padding: "10px 11px",
    width: "100%"
  },
  accountList: {
    display: "grid",
    gap: 5,
    maxHeight: "calc(100vh - 300px)",
    minHeight: 140,
    overflowY: "auto"
  },
  accountButton: {
    background: "#fff",
    border: "1px solid transparent",
    borderRadius: 8,
    color: "#172033",
    cursor: "pointer",
    minWidth: 0,
    padding: "10px 9px",
    textAlign: "left"
  },
  selectedAccountButton: {
    background: "#eff7ff",
    borderColor: "#91c9f7",
    boxShadow: "inset 3px 0 #0176d3"
  },
  accountName: {
    display: "block",
    fontSize: 12,
    fontWeight: 700,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  accountMeta: {
    color: "#778397",
    display: "block",
    fontSize: 10,
    marginTop: 4,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  listFootnote: {
    borderTop: "1px solid #edf0f5",
    color: "#7a8698",
    fontSize: 10,
    margin: "12px 0 0",
    paddingTop: 10
  },
  dashboardColumn: { display: "grid", gap: 12, minWidth: 0 },
  accountBanner: {
    alignItems: "center",
    background: "linear-gradient(120deg, #fff, #f8fbff)",
    border: "1px solid #e1e7f0",
    borderRadius: 12,
    boxShadow: "0 3px 12px rgba(23, 32, 51, .045)",
    display: "flex",
    justifyContent: "space-between",
    minWidth: 0,
    padding: "15px 18px"
  },
  selectedAccountTitle: {
    fontSize: 20,
    letterSpacing: -0.4,
    margin: 0,
    overflowWrap: "anywhere"
  },
  mutedText: { color: "#69778b", fontSize: 11, lineHeight: 1.5 },
  accountIcon: {
    alignItems: "center",
    background: "#e5f2fc",
    borderRadius: 10,
    color: "#1769aa",
    display: "flex",
    flex: "0 0 auto",
    fontSize: 18,
    fontWeight: 700,
    height: 40,
    justifyContent: "center",
    marginLeft: 10,
    width: 40
  },
  errorBox: {
    background: "#fff1f0",
    border: "1px solid #f2b8b5",
    borderRadius: 8,
    color: "#8e211b",
    fontSize: 11,
    margin: "8px 0",
    padding: 10
  },
  emptyState: {
    alignContent: "center",
    background: "#fff",
    border: "1px solid #e1e7f0",
    borderRadius: 12,
    boxShadow: "0 3px 12px rgba(23, 32, 51, .045)",
    minHeight: 300,
    padding: 24,
    textAlign: "center"
  },
  emptyIcon: {
    alignItems: "center",
    background: "#edf5fc",
    borderRadius: 18,
    color: "#0176d3",
    display: "flex",
    fontSize: 22,
    height: 52,
    justifyContent: "center",
    margin: "0 auto 16px",
    width: 52
  },
  footer: {
    color: "#7a8698",
    fontSize: 10,
    margin: "18px auto 0",
    maxWidth: 1800
  }
};

const payload = new URLSearchParams(window.location.search).get("payload");
createRoot(document.getElementById("root")!).render(
  payload === null ? <App /> : <OrderInsightsCard payloadJson={payload} />
);
