# OCC-04 — Production Readiness Checklist

"Production ready" here means every **Required** item below is verified with evidence (test output, screenshot, log line), not asserted. Items marked *Recommended* are expected for a real client rollout. Nobody can promise "flawless" code; this checklist is how you find the flaws before a client does.

## 1. Security

| # | Item | Level |
|---|---|---|
| S1 | Every guest-supplied value is validated in the shell **and** re-validated in Apex (IDs, enums, lengths) | Required |
| S2 | Apex uses `with sharing` and user-mode data access; CRUD/FLS enforced; tests run as a restricted user | Required |
| S3 | No secrets or tokens in props except the short-lived API token, and only to the guest that needs it | Required |
| S4 | API token lifetime ≤ 5 minutes, signed, verified for signature, `iss`, `aud`, `exp`, and account scope; keys rotatable by `kid` | Required |
| S5 | Trusted URLs contain only exact required origins (no wildcards beyond `*.salesforce.app`) | Required |
| S6 | External app sends `frame-ancestors` limited to Salesforce hosts, no `X-Frame-Options: DENY`, CORS limited to its own origin | Required |
| S7 | `sandbox` attribute left at defaults unless a concrete need is documented; no widening "just in case" | Required |
| S8 | Dependency audit clean (`npm audit`, lockfiles committed, pinned versions) for React bundle, Angular app and API | Required |
| S9 | No PII or tokens in logs; errors to the client are generic | Required |
| S10 | Threat model note: what a compromised guest can do (answer should be "emit intents only; shell and Apex decide") | Recommended |
| S11 | Rate limiting and abuse controls on the external API | Required |

## 2. Reliability and error handling

| # | Item | Level |
|---|---|---|
| R1 | Both guests render a clear **standalone/not connected** state when the view SDK resolves empty | Required |
| R2 | `sf-embedding.component.error` handled in the shell with a retry affordance when `retryable`, and a visible error otherwise | Required |
| R3 | `expedite` is idempotent (same `requestId` never creates two Cases); double-click and retry tested | Required |
| R4 | Each MFE failing independently leaves the other usable | Required |
| R5 | SSE reconnect with capped exponential backoff and a visible "stale data" indicator | Required |
| R6 | Token refresh failure path (bounded retries, user-visible message, no infinite loops) | Required |
| R7 | Payloads are structured-clone-safe; no pre-stringified JSON, no functions or DOM nodes | Required |
| R8 | `src` never changes after mount; remount via `lwc:if` when a different URL is needed | Required |
| R9 | Contract versioning: `v` field in props, guests ignore unknown fields and refuse unknown major versions gracefully | Recommended |
| R10 | Governor and API limits reviewed (GraphQL calls on load, Apex calls per interaction) | Recommended |

## 3. Performance

| # | Item | Level |
|---|---|---|
| P1 | Budgets set and recorded (for example time to interactive, bundle gzip KB) with the scorecard method | Required |
| P2 | Second iframe is mounted only when needed (token ready), no work before the user can see it | Recommended |
| P3 | React and Angular bundles code-split; no unused heavy libraries | Recommended |
| P4 | API p95 latency and SSE connection counts load-tested at expected concurrency | Recommended |

## 4. Accessibility

| # | Item | Level |
|---|---|---|
| A1 | Each iframe has an accessible name (title attribute per Phase 0 finding) | Required |
| A2 | Keyboard-only flow works across shell, MFE-A and MFE-B, with logical focus order and visible focus | Required |
| A3 | Status never conveyed by color alone; live updates announced politely (`aria-live`) | Required |
| A4 | Axe/Lighthouse: zero serious or critical issues in each guest and in the assembled page | Required |
| A5 | Review the "Make an Embedded App Accessible to Screen Reader Users" doc and test with one screen reader | Recommended |
| A6 | Locale from host applied to dates, numbers and currency; no hard-coded formats | Recommended |

## 5. Testing

| Layer | Minimum |
|---|---|
| Apex | ≥ 90% coverage with real assertions; negative tests (no access, wrong account, duplicates, invalid input) |
| Shell LWC | Jest: validation functions, state transitions, error paths, timer cleanup |
| React | Component tests for loading/empty/error/selected; hook tests with a mocked view SDK (including the empty-SDK case) |
| Angular | Unit tests for the bridge service (signals, token expiry, stale state), component tests |
| API | Integration tests for auth (valid, expired, tampered, wrong scope), SSE, input validation |
| End to end | A scripted run of all three flows in a scratch org or sandbox against a staging API; at minimum a manual runbook with screenshots |

## 6. Observability

- Correlation ID created per user action in the shell, passed to Apex logs, the API request (header), and guest logs.
- Structured JSON logs in the API; Apex errors logged to a custom object or platform events, no sensitive payloads.
- Multi-Framework Insights (Beta) in Scale Center can be reviewed for the React bundle's performance and usage, but is Beta; do not make it your only monitoring.
- Frontend error reporting for the Angular app (your own tooling).

## 7. Delivery and operations

| # | Item | Level |
|---|---|---|
| D1 | Salesforce side deployed only from source control via SFDX (LWC, Apex, UIBundle, objects, permission sets); no manual-only config except documented Trusted URL/CSP steps | Required |
| D2 | External app and API have their own pipeline, environments (staging and prod) and rollback | Required |
| D3 | Environment-specific URLs externalized (custom metadata or labels), not literals in the shell | Required |
| D4 | Release order and compatibility rules written down: which side can deploy first, how the `v` contract is evolved | Required |
| D5 | Runbook: what to do when the external API is down, certificate expires, or a Salesforce release changes the embedding behavior | Recommended |
| D6 | Re-read the UI Embedding and Multi-Framework docs and release notes each Salesforce release; this area moved quickly in 2026 | Recommended |
| D7 | Packaging plan if distributing: Winter '27 supports managed packaging for non-site (internal) Multi-Framework apps; site-based apps are not supported | As needed |

## 8. Go / No-go

**Go** only if every Required item has evidence attached, the scorecard is filled in, both flows (select and expedite) pass as two different users, and the degraded-state demo (API down, token expired) behaves as specified. Anything else is "pilot", not "production".

## 9. Review protocol (how we use this together)

For each phase, paste your code (or a link to the repo and file list) plus the Phase's Definition of Done with your evidence. Review comments will be grouped as **Blocker** (breaks a Required item), **Fix** (defect or maintainability), **Consider** (design alternative). Resolve all Blockers before moving to the next phase.
