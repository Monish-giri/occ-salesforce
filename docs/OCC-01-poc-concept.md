# OCC-01 — POC Concept: Order Command Center

## 1. The scenario (why a client would care)

A B2B distributor's account managers work from the Salesforce **Account** page. They need two things on one screen:

1. **Commercial view (CRM-owned):** open sales orders, value, status, risk. This is Salesforce data, governed by sharing and field-level security, reportable, and usable by flows and agents.
2. **Fulfilment view (operations-owned):** live shipment events and stock levels per order line. This is high-volume operational data that comes from a warehouse/logistics system with its own team, its own database, and its own release cycle.

The manager selects an order in the commercial view, instantly sees its fulfilment status, and can **request an expedite**, which must create a Salesforce Case and update the order, then reflect back in both views.

This is realistic because it is exactly where real projects land: the CRM owns the customer and the deal, another system owns operational telemetry, and the business wants one pane of glass without migrating the operational system into Salesforce.

## 2. Components and why each technology is justified

| Component | Technology | Hosting | Data | Why this and not LWC |
|---|---|---|---|---|
| **Shell** | LWC (`orderCommandCenter`) | Salesforce | LDS + Apex | LWC is the native fit for record context, security, navigation, toasts. It is the **only** place cross-microfrontend logic lives |
| **MFE-A: Order Pipeline Board** | **React** UI bundle (Multi-Framework) | Salesforce (`*.salesforce.app`) | Salesforce via Data SDK (GraphQL) | Rich interaction (drag-to-reprioritize, filtering, charts) where the React ecosystem is a real productivity gain; Salesforce supplies auth, security, hosting, so there is no separate stack |
| **MFE-B: Fulfilment Tracker** | **Angular**, externally hosted | Your infra (any HTTPS host) | Its own Postgres via its own API | Represents an existing operations app owned by another team. Keeps its framework, DB, real-time stream and release cadence. Salesforce only provides the embedding boundary |

Both microfrontends are sandboxed iframes. **They cannot talk to each other.** They only talk to the shell, and the shell mediates. That is the design requirement of this POC and also the correct production pattern.

## 3. Architecture

```mermaid
flowchart LR
  subgraph LEX[Lightning Experience: Account record page]
    SHELL[Shell LWC<br/>orderCommandCenter<br/>mediator + security gate]
    A[MFE-A React UI bundle<br/>Order Pipeline Board]
    B[MFE-B Angular external app<br/>Fulfilment Tracker]
  end
  SHELL -- props: recordId, selectedOrderId --> A
  A -- event: orderselected --> SHELL
  SHELL -- props: recordId, selectedOrderId, apiToken --> B
  B -- event: expeditionrequested --> SHELL
  SHELL -- Apex: requestExpedite --> SF[(Salesforce<br/>Sales_Order__c, Case)]
  A -- Data SDK GraphQL --> SF
  B -- HTTPS + short-lived JWT --> API[Fulfilment API<br/>Node + SSE]
  API --> PG[(PostgreSQL<br/>shipments, events, stock)]
  SF -- Apex mints JWT --> SHELL
```

Rules of the architecture:

- The shell is the **single owner of cross-component state** and the only party allowed to run privileged actions.
- Each microfrontend receives **only the props it needs** (least privilege). The API token goes to MFE-B only, never MFE-A.
- Guests never get to write to Salesforce through the shell on their own say-so. They emit an *intent*; the shell validates it and the server (Apex) re-validates it.

## 4. Backend decision: Salesforce, own database, or both?

**Answer for clients: choose by data ownership and shape, not by framework.** The frontend framework does not dictate the backend.

| Choose | When |
|---|---|
| **Salesforce as the backend** | Data is CRM-owned; needs sharing rules, FLS, reports, flows, approvals or agent access; moderate volume; one governance model wanted. Multi-Framework apps get Data SDK/GraphQL/Apex with Salesforce auth and no token management |
| **Own database** | High-volume or time-series data (events, telemetry), latency-critical reads, an existing system of record owned by another team, non-relational access patterns, residency or cost constraints (storage, API limits) |
| **Hybrid (this POC)** | CRM is system of record for the commercial entity; the operational system is system of record for its own entities; they **reference each other by ID** (`sf_order_id` in Postgres) and never duplicate-write the same field |

Hybrid guardrails: one system of record per entity and per field; join by Salesforce ID, do not copy whole records; changes that must be consistent go through a single owner (here, the shell and Apex); decide up front what happens when the other side is down (read-only degraded state, see `OCC-04`). Alternatives to evaluate in a real engagement (not built in this POC, not verified in this research): Named Credentials callouts from Apex, Salesforce Connect external objects, event-driven sync.

## 5. Interaction flows the POC must demonstrate

1. **Select:** user clicks an order in MFE-A, which emits `orderselected`. Shell validates and stores it, then pushes new props to both MFEs. MFE-B loads that order's shipment timeline and stock.
2. **Expedite:** user clicks "Request expedite" in MFE-B, which emits `expeditionrequested` with a `requestId`. Shell calls Apex, which creates a Case and flags the order. On success the shell updates state, MFE-A shows the new status badge, MFE-B shows a confirmation, and a native toast fires. On failure both MFEs show an error state and nothing is half-applied.
3. **Live update:** the fulfilment API pushes a shipment event over a stream. MFE-B updates without refresh. If the event changes something commercial (for example "delayed"), MFE-B emits `shipmentstatuschanged`, and the shell decides whether to surface it to MFE-A.
4. **Context and locale:** record ID, locale and theme-relevant context come from the shell. Navigation (open the Case record) is done by the shell, never by a guest.

## 6. LWC-only baseline (required for a fair comparison)

Build the **Order Pipeline Board** a second time as a pure LWC (`orderPipelineLwc`) with the same acceptance criteria. Time-box it. Without this, the POC proves that React works, not that React was *worth choosing*. Be willing to conclude that LWC is enough for MFE-A. Salesforce's own guidance is that LWC remains optimal for integrated, reusable components, so an honest result may be "use LWC for the board, keep Angular only where an existing app justifies it".

## 7. Evaluation scorecard (fill this in during the build)

| Dimension | LWC baseline | React UI bundle | Angular external |
|---|---|---|---|
| Dev time (hours, per person) | | | |
| Lines of code (app only) | | | |
| Bundle size (KB, gzip) | | | |
| Time to interactive on Account page (median of 5 loads) | | | |
| Salesforce API/GraphQL calls on load | | | |
| Look-and-feel match with SLDS (1–5) | | | |
| Accessibility audit issues (axe) | | | |
| Test tooling effort (1–5) | | | |
| Deployment steps / pipelines | | | |
| Skills required beyond Salesforce | | | |
| Works in Salesforce mobile app (tested?) | | | |
| Failure behavior when dependency is down | | | |

## 8. Honest trade-offs to put in front of clients

- **Isolation costs you:** an iframe does not inherit SLDS automatically, does not share the Lightning Data Service cache, adds its own bundle download, and needs its own accessibility work. The docs include a styling guide for matching Salesforce; budget time for it.
- **Two (or three) stacks mean two (or three) skill sets,** test toolchains and pipelines.
- **App Builder limitation:** per the docs, you cannot drag a React/Angular bundle straight onto a page; you place a thin wrapper LWC (this is also why the shell exists).
- **Value comes from where the boundary belongs,** per Salesforce's own framing: an existing web app, an independent team and release cycle, or an ecosystem-heavy UI justify a microfrontend. Deep platform integration and reuse favor LWC.

### Decision tree (use in client workshops)

1. Is it a small, reusable, record-centric component tightly bound to platform behavior? **LWC.**
2. Is it a self-contained application experience that your team already builds in React/Angular and should run inside Salesforce security? **Multi-Framework UI bundle** (React or Angular).
3. Is it an existing externally hosted app, or owned by another team/release cycle/DB? **Microfrontend with external hosting.**
4. Need more than one of the above on one page? **LWC shell + microfrontends,** with the shell as the mediator.

## 9. Scope and success criteria

**In scope:** everything in sections 2–6, on a Developer Edition or sandbox org on Hyperforce, plus a hosted external app.

**Out of scope:** managed packaging, Experience Cloud embedding, Salesforce mobile (test only if time allows), Vue.

**POC succeeds when:** all three flows in section 5 work end to end; every item in `OCC-04` marked "Required" passes; the scorecard is filled in; and the team can state in one page, with numbers, where each technology wins and loses.
