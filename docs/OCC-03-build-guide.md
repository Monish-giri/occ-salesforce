# OCC-03 — Build Guide

Conventions: **Spec** = you write it to this contract. **Seam** = doc-derived snippet where integration correctness depends on exact usage; adapt names, keep the shape. **DoD** = Definition of Done for the phase. Paste your code per phase for review.

---

## Phase 0 — Environment and verification (half a day)

**Steps**
1. Org: Developer Edition or sandbox on **Hyperforce**, on the **Winter '27** release (UI Embedding GA; Multi-Framework needs Summer '26+). Confirm in Setup > Company Information. If English is not the default language, UI Embedding is not available.
2. Tools: current Salesforce CLI (`sf update`), Node.js LTS, Git, VS Code with Salesforce extensions, and `sf-lwc-jest`/Jest for LWC tests.
3. Clone the recipes repo `trailheadapps/multiframework-recipes`. Read its React recipes, Angular recipes and the microfrontend recipes before writing anything.
4. Resolve the doc conflicts in `OCC-00` (C1 to C4):
   - `sf template generate ui-bundle --help` and `sf template generate ui-embedding --help`: record template names and flags.
   - Scaffold a throwaway React bundle, open its `package.json`, and record which SDK package it depends on and which functions it exports (`createViewSDK` or `getViewSDK`, `createDataSDK`, `gql`).
   - Open the current `lightning-ui-embedding` component reference and record the title attribute name and the full attribute list.
   - Open the "Embed an Internally Hosted App as a UI Bundle" page: is it still marked Beta? Note the framework limitation it states.
5. Create a Git monorepo:

```
occ-poc/
  salesforce/          # SFDX project: objects, Apex, LWC shell, UIBundle (React)
  fulfilment-api/      # Node API + Postgres migrations
  fulfilment-web/      # Angular app
  docs/                # these .md files and the scorecard
```

**DoD:** conflict answers written into `docs/decisions.md`; recipes cloned; empty project deploys to the org.

---

## Phase 1 — Salesforce data model and security (half a day)

**Spec: objects**
- `Sales_Order__c`: `Account__c` (Lookup to Account, required), `Status__c` (picklist: Draft, Confirmed, Packed, Shipped, Delayed, Delivered, Cancelled), `Total_Amount__c` (Currency), `Expected_Ship_Date__c` (Date), `Priority__c` (picklist: Normal, Expedited), `Expedite_Request_Id__c` (Text 36, **External ID, Unique**), `Risk_Level__c` (picklist: Low, Medium, High).
- Use standard `Case` for expedite requests; add a lookup `Sales_Order__c` on Case.
- Sharing: Private for `Sales_Order__c`, so sharing rules are exercised. Create roles/users so at least two users see different order sets.

**Spec: permissions**
- Permission set `OCC_Account_Manager`: read/edit `Sales_Order__c` fields as needed, create Case, **Apex class access** for the shell controllers, **access to the React UI bundle's custom application**, FLS for every field used.
- Permission set `OCC_Read_Only` to test negative paths (cannot expedite).

**Spec: seed data**
Anonymous Apex or a Data Loader script creating 3 accounts, 15 orders each, spread across statuses. Deterministic IDs/names so the Postgres seed can reference the same Salesforce IDs (export them to `docs/seed-order-ids.csv`).

**DoD:** deployed through SFDX source (no click-only config); two users with different visibility confirmed; seed data loaded.

---

## Phase 2 — Shell LWC skeleton and Apex (1 day)

### 2.1 Apex, spec (write to these rules)

`OrderCommandController` (`with sharing`, `@AuraEnabled`):
- `getOrderForAccount(Id accountId, Id orderId)`: returns minimal fields only if the order belongs to the account **and** the user can read it. Used to validate guest-supplied IDs. Use `WITH USER_MODE` in SOQL (or `Security.stripInaccessible` for older patterns) and respect CRUD/FLS.
- `requestExpedite(Id accountId, Id orderId, String requestId, String reason)`:
  - validate the three IDs and `requestId` (36-char UUID format) and `reason` length (≤ 500) server-side;
  - verify the order belongs to the account; verify user has edit access;
  - **idempotent:** if an order already carries this `Expedite_Request_Id__c`, return the existing Case without creating a duplicate;
  - in one transaction, create the Case and update `Priority__c` and `Expedite_Request_Id__c` (DML in user mode);
  - return a small DTO `{ requestId, caseId, orderId, priority, status }`;
  - on failure throw `AuraHandledException` with a **safe** message, log details server-side.
- Bulk-safe, no SOQL/DML in loops, no hardcoded IDs, no reflection of raw exceptions to the client.
- `FulfilmentTokenController.mintToken(Id accountId)`: see Phase 4.3.

Tests: ≥ 90% coverage with meaningful asserts. Cover happy path, wrong account, no access (run as `OCC_Read_Only`), duplicate `requestId`, invalid IDs, oversized reason.

### 2.2 Shell state model, spec

One plain object owned by the shell, replaced immutably on every change:

```js
// contract version 1
state = {
  v: 1,
  recordId: "<accountId>",
  selectedOrderId: null,        // 18-char Id or null
  expedite: { requestId: null, status: "idle", caseId: null, error: null }, // idle|pending|done|error
  orderPatch: null              // { orderId, priority } after a successful expedite
};
```

Derive **per-guest props** from it (least privilege):

| Guest | Props it receives |
|---|---|
| React (MFE-A) | `v`, `recordId`, `selectedOrderId`, `expedite`, `orderPatch` |
| Angular (MFE-B) | `v`, `recordId`, `selectedOrderId`, `expedite`, `apiToken`, `apiTokenExpiresAt`, `apiBaseUrl` |

Props are **full snapshots** each time; never rely on diffs.

### 2.3 Event contract (guest → shell)

| Event | From | `detail` | Shell action |
|---|---|---|---|
| `orderselected` | React | `{ orderId }` | validate Id, call `getOrderForAccount`, then set `selectedOrderId` |
| `expeditionrequested` | Angular | `{ orderId, requestId, reason }` | validate, call `requestExpedite`, update `expedite` + `orderPatch`, toast |
| `shipmentstatuschanged` | Angular | `{ orderId, status }` | whitelist status, optionally refresh order, toast |
| `navigaterecord` (optional) | either | `{ recordId }` | validate, `NavigationMixin` |

Rules: lowercase, no dots. **Never trust `detail`.** Whitelist keys and validate every value (regex for IDs, enums for statuses, length limits). Ignore and log unknown or malformed events.

**DoD (Phase 2):** Apex tests pass; shell LWC renders a placeholder card on the Account page; a Jest test drives the shell's validation functions with good and malicious payloads.

---

## Phase 3 — MFE-A: React UI bundle (1.5 days)

### 3.1 Scaffold and run standalone first
```bash
sf template generate ui-bundle -n orderPipeline -d "./force-app/main/default/uiBundles" -t reactbasic  # use the template name from Phase 0
cd force-app/main/default/uiBundles/orderPipeline && npm install   # install inside the bundle directory
```
Deploy with `sf project deploy start --source-dir force-app/main/default/uiBundles/orderPipeline`. Grant `OCC_Account_Manager` access to the app. **Open it from the App Launcher and confirm it works standalone before any embedding.** The docs require this.

### 3.2 Data access, spec
- Use the Data SDK GraphQL. **Do not hand-guess field shapes:** generate types with the bundle's GraphQL codegen scripts against your org's schema, then write queries from the generated names.
- Illustrative query shape only (validate against codegen):

```graphql
query OrdersForAccount($accountId: ID) {
  uiapi { query {
    Sales_Order__c(where: { Account__c: { eq: $accountId } }, first: 200, orderBy: { Expected_Ship_Date__c: { order: ASC } }) {
      edges { node { Id Name { value } Status__c { value } Total_Amount__c { value } Priority__c { value } Risk_Level__c { value } } }
    }
  } }
}
```
- Handle pagination if > 200, loading, empty and error states. Surface GraphQL errors; never swallow them.
- Money and dates use the user's locale (the Winter '27 i18n module is for this).

### 3.3 UI, spec
- Board grouped by `Status__c` with cards: name, amount, ship date, risk badge, priority badge.
- Keyboard-accessible selection (cards are buttons; arrow-key navigation is a bonus), visible focus, `aria-pressed` for the selected card, status text for screen readers (not color alone).
- Selected card is driven by **props from the host** (`selectedOrderId`), so MFE-B or the shell can change it.
- Apply `orderPatch` from the host to the local list immediately, then refetch to reconcile.
- Optional differentiator that justifies React: filter + search + chart with a charting library, drag to reprioritize (writes go through the shell as an event, not directly).

### 3.4 Host bridge, seam (React)
```jsx
// useHostState.js: package/entry names per Phase 0 decision
import { useEffect, useRef, useState, useCallback } from "react";
import "@salesforce/platform-sdk/ui-embedding";
import { createViewSDK } from "@salesforce/platform-sdk/view";

export function useHostState() {
  const [props, setProps] = useState(null);       // null = not embedded / not ready
  const viewRef = useRef(null);

  useEffect(() => {
    let cancelled = false, unsubscribe;
    (async () => {
      try {
        const view = await createViewSDK();
        const ui = view?.getUiState?.();
        if (cancelled || !ui) return;              // off an embedding surface: stay "not connected"
        viewRef.current = view;
        setProps(ui.state?.props ?? {});
        unsubscribe = ui.subscribe((next) => setProps(next?.props ?? {}));
      } catch (e) { /* log; stay disconnected */ }
    })();
    return () => { cancelled = true; unsubscribe?.(); };
  }, []);

  const emit = useCallback((type, detail) => {
    viewRef.current?.dispatchEvent?.(new CustomEvent(type, { detail, bubbles: true }));
  }, []);

  return { props, connected: props !== null, emit };
}
```
Rules: payloads are plain structured-cloneable objects (no functions, no pre-`JSON.stringify`); one subscription; clean up on unmount; show a visible "Standalone mode" banner when not connected.

### 3.5 Embedding prerequisites
- Setup > Trusted URLs: add `*.salesforce.app` with `frame-src` (Lightning pages).
- Copy the bundle's full `*.salesforce.app` URL from the App Launcher tab; this is `src`.

**DoD:** works standalone with real GraphQL data as two different users (different visible orders); all states covered; component tests (Vitest/Jest + React Testing Library) for loading/empty/error/selected; axe has zero serious violations; bundle size recorded in the scorecard.

---

## Phase 4 — MFE-B: Angular + API + Postgres (2 days)

### 4.1 Database, spec
Tables keyed to Salesforce IDs, **no copies of CRM fields**:

- `shipments(id uuid pk, sf_order_id char(18) not null, carrier text, status text, eta timestamptz, updated_at timestamptz)`
- `shipment_events(id bigserial pk, shipment_id uuid fk, type text, detail jsonb, occurred_at timestamptz)` indexed on `(shipment_id, occurred_at desc)`
- `stock_levels(sku text, warehouse text, on_hand int, reserved int, updated_at timestamptz)`
- Seed from `docs/seed-order-ids.csv`. Migrations are versioned and repeatable.

### 4.2 API, spec (Node + TypeScript; framework of your choice)
- `GET /v1/orders/:sfOrderId/shipment`, `GET /v1/orders/:sfOrderId/stock`
- `GET /v1/orders/:sfOrderId/stream` (**real-time**): server-sent events. `EventSource` cannot send an `Authorization` header, so use a fetch-based SSE client in Angular (for example `@microsoft/fetch-event-source`) or an equivalent that supports headers.
- Every route requires `Authorization: Bearer <jwt>`. Verify signature, `iss`, `aud`, `exp`, and that the token's `accountId` scope covers the requested order's account. Reject otherwise with 401/403.
- Parameterized queries only, input validation (Salesforce 15/18-char ID regex), rate limiting, structured logs with a correlation ID, health endpoint, graceful shutdown, no stack traces to clients.
- Security headers on **both API and Angular static host**: allow framing only from Salesforce, e.g. `Content-Security-Policy: frame-ancestors https://*.lightning.force.com https://*.my.salesforce.com` and **no** `X-Frame-Options: DENY`. Confirm the exact ancestor hosts for your org from the browser console CSP error if the frame is blocked. Do not use `*`.
- CORS: allow only the Angular app's origin.

### 4.3 Token minting, spec (verify Apex JWT docs first, not researched here)
Goal: the Angular app needs to prove "this is a Salesforce user entitled to this account" to your API without ever seeing Salesforce credentials.
- `FulfilmentTokenController.mintToken(Id accountId)` (`with sharing`, `@AuraEnabled`): first verify the user can read the account; then issue a **short-lived (≤ 5 min) JWT** signed with an org certificate using Apex's JWT/JWS classes. Claims: `iss` (org), `aud` (your API), `sub` (user Id), `accountId`, `exp`, and a custom `tokenId`. Apex `Auth.JWT.setAdditionalClaims()` rejects standard JWT claims such as `jti`, so use a non-standard claim name.
- API verifies with the certificate's public key (store as config, rotate by `kid`).
- Shell refreshes the token at ~80% of its lifetime and pushes it as a new `props` snapshot. **Only the Angular guest gets this prop.**
- Alternative to compare in review: Named Credential + server-to-server callouts from Apex (keeps tokens off the client entirely, loses the live stream).

### 4.4 Angular app, spec
- Standalone Angular app (current LTS), strict TypeScript, OnPush, signals or RxJS consistently.
- `HostBridgeService` mirrors the React hook: connects via the view SDK, exposes `props` as a signal/observable, `emit()` for events, and a "standalone mode" state. Wrap SDK callbacks in `NgZone.run` if change detection does not fire.
- Features: shipment timeline, stock table, live stream indicator with reconnect/backoff and "stale data" state, "Request expedite" button (disabled while `expedite.status === "pending"`; `requestId` generated client-side per click with `crypto.randomUUID()`).
- Reacts to `selectedOrderId` changes: cancels the previous stream and request (AbortController), loads the new order.
- Handle token expiry: on 401, wait for the next host snapshot with a fresh token (bounded wait), then retry once.
- i18n/locale: take locale from the host props; format dates/numbers accordingly.
- Hosting: any HTTPS host (static + API). The Angular origin **must differ from the Salesforce org origin**.

**DoD:** API integration tests (valid, expired, wrong-account, tampered token); SSE reconnect tested by killing the API; Angular unit tests for the bridge service and stale/expired states; axe clean; app works standalone with a mocked host; origin allow-listed for framing.

---

## Phase 5 — Wire the shell (1.5 days)

### 5.1 Trust configuration
- Setup > Trusted URLs: add the Angular app's exact origin (scheme + host) for inline frames/`frame-src`, plus `*.salesforce.app`. A mismatched origin prevents loading.

### 5.2 Template, seam
```html
<!-- orderCommandCenter.html -->
<template>
  <lightning-card title="Order Command Center" icon-name="standard:orders">
    <div class="slds-grid slds-wrap slds-gutters slds-p-horizontal_small">
      <div class="slds-col slds-size_1-of-1 slds-large-size_7">
        <lightning-ui-embedding
          lwc:ref="pipeline"
          src={pipelineUrl}
          props={pipelineProps}
          width="100%" height="560"
          onorderselected={handleOrderSelected}>
        </lightning-ui-embedding>
      </div>
      <div class="slds-col slds-size_1-of-1 slds-large-size_5">
        <template lwc:if={tokenReady}>
          <lightning-ui-embedding
            lwc:ref="fulfilment"
            src={fulfilmentUrl}
            props={fulfilmentProps}
            width="100%" height="560"
            onexpeditionrequested={handleExpeditionRequested}
            onshipmentstatuschanged={handleShipmentStatusChanged}>
          </lightning-ui-embedding>
        </template>
        <template lwc:else><lightning-spinner alternative-text="Connecting to fulfilment service"></lightning-spinner></template>
      </div>
    </div>
  </lightning-card>
</template>
```
Add the accessible-name attribute (`title` or `shell-title`) per Phase 0 finding C3, and no `sandbox` overrides unless something concrete needs them. Least privilege. Do not change `src` after mount; the `lwc:if` above mounts MFE-B only once the token exists, and it never changes URL afterwards.

### 5.3 JavaScript skeleton, seam + spec
```js
// orderCommandCenter.js (structure and the parts that must be exact; fill in the Spec items)
import { LightningElement, api } from "lwc";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import locale from "@salesforce/i18n/locale";
import getOrderForAccount from "@salesforce/apex/OrderCommandController.getOrderForAccount";
import requestExpedite from "@salesforce/apex/OrderCommandController.requestExpedite";
import mintToken from "@salesforce/apex/FulfilmentTokenController.mintToken";

const SF_ID = /^[a-zA-Z0-9]{15}$|^[a-zA-Z0-9]{18}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const STATUSES = new Set(["Packed", "Shipped", "Delayed", "Delivered"]);

export default class OrderCommandCenter extends LightningElement {
  @api recordId;
  state = { v: 1, selectedOrderId: null, expedite: { requestId: null, status: "idle", caseId: null, error: null }, orderPatch: null };
  token = null; tokenExpiresAt = 0; refreshTimer;
  hasWired = false;

  // Constants come from custom metadata or Custom Labels in the real build, not literals.
  pipelineUrl = "https://<your-bundle>.salesforce.app/...";
  fulfilmentUrl = "https://fulfilment.example.com/embedded";

  get tokenReady() { return !!this.token; }
  get pipelineProps() { return { v: 1, recordId: this.recordId, locale, ...this.state }; }
  get fulfilmentProps() {
    return { v: 1, recordId: this.recordId, locale, ...this.state, apiToken: this.token, apiTokenExpiresAt: this.tokenExpiresAt, apiBaseUrl: "https://fulfilment.example.com" };
  }

  connectedCallback() { this.refreshToken(); }
  disconnectedCallback() { clearTimeout(this.refreshTimer); }

  renderedCallback() {
    if (this.hasWired) return;
    const els = ["pipeline", "fulfilment"].map((r) => this.refs[r]).filter(Boolean);
    if (els.length === 0) return;                   // fulfilment not mounted yet; try next render
    // attach ready/error listeners (dotted names, must be imperative); wire each element once
    // SPEC: track which refs are wired so the late-mounted fulfilment element is wired too.
  }

  async refreshToken() { /* SPEC: mintToken(this.recordId) -> set token + expiry; schedule next refresh at ~80% TTL; on failure retry with capped backoff and show an inline error state */ }

  async handleOrderSelected(evt) {
    const orderId = evt.detail?.orderId;
    if (typeof orderId !== "string" || !SF_ID.test(orderId)) return this.rejectEvent("orderselected", evt.detail);
    try {
      await getOrderForAccount({ accountId: this.recordId, orderId });   // server-side ownership + access check
      this.state = { ...this.state, selectedOrderId: orderId };
    } catch (e) { this.toastError("Could not open that order."); }
  }

  async handleExpeditionRequested(evt) {
    const { orderId, requestId, reason } = evt.detail ?? {};
    const ok = SF_ID.test(orderId ?? "") && UUID.test(requestId ?? "") && typeof reason === "string" && reason.length <= 500;
    if (!ok) return this.rejectEvent("expeditionrequested", evt.detail);
    if (this.state.expedite.status === "pending") return;               // ignore double-fire
    this.state = { ...this.state, expedite: { requestId, status: "pending", caseId: null, error: null } };
    try {
      const r = await requestExpedite({ accountId: this.recordId, orderId, requestId, reason });
      this.state = { ...this.state, expedite: { requestId, status: "done", caseId: r.caseId, error: null }, orderPatch: { orderId: r.orderId, priority: r.priority } };
      // SPEC: success toast with a link to the Case via NavigationMixin
    } catch (e) {
      this.state = { ...this.state, expedite: { requestId, status: "error", caseId: null, error: "Expedite failed. Nothing was changed." } };
      this.toastError("Expedite request failed.");
    }
  }

  handleShipmentStatusChanged(evt) { /* SPEC: whitelist STATUSES + SF_ID, then optionally refresh and toast */ }
  rejectEvent(name, detail) { /* SPEC: console.warn structured, no PII; never throw into the channel */ }
  toastError(message) { this.dispatchEvent(new ShowToastEvent({ title: "Order Command Center", message, variant: "error" })); }
}
```
**Known gaps you must close (these are the review focus):** wiring lifecycle listeners for the late-mounted element, token refresh scheduling with backoff, success toast and navigation, status whitelist handling, externalizing URLs, and replacing `console` with a consistent logging approach. State replacement must always create a new object so reactivity fires.

### 5.4 Page setup
Add the shell to the Account record page in Lightning App Builder (full-width region), save and activate for the app. The wrapper is a normal LWC with `isExposed` true and target `lightning__RecordPage`.

**DoD:** all three flows from `OCC-01` §5 work for the Account Manager user; Read-Only user sees the data but expedite fails safely; killing the API leaves MFE-A fully functional and MFE-B in a clear degraded state; tampering with an event payload from DevTools is rejected and logged; no unhandled promise rejections in console.

---

## Phase 6 — LWC baseline and measurement (1 day)

1. Build `orderPipelineLwc` to the same acceptance criteria as Phase 3 (wire adapters, `lightning-card`, SLDS, same a11y rules).
2. Swap it into the shell behind a design-time or toggle flag, so the same page can run either board.
3. Measure everything in the `OCC-01` §7 scorecard with the same method for each variant (cold and warm loads, median of 5, same network profile, same user).
4. Write `docs/findings.md`: where each option won and lost, with the numbers, and a recommendation per use case.

**DoD:** scorecard complete; findings reviewed by both of you; the decision tree in `OCC-01` §8 updated with evidence.

---

## Phase 7 — Hardening and demo (1 day)

- Run the full `OCC-04` checklist; every "Required" item must pass.
- Demo script: select, expedite (success), expedite as read-only user (denied), kill API (degraded state), live stream update, reload page and token refresh.
- Rehearse the "when not to use this" slide; it builds more client trust than any feature.
