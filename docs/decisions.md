# OCC decisions and Phase 0 verification

- Keep the existing Salesforce DX project at repository root; add sibling `fulfilment-web/` and `fulfilment-api/` projects rather than moving Salesforce metadata.
- Node baseline: >=22, matching the existing React UI Bundle.
- Existing React bundle uses `@salesforce/platform-sdk ^12.13.0`; Angular bridge initially uses the same SDK line and the React View SDK seam. Confirm package type exports locally before deployment.
- Angular scaffold: v21 standalone, strict TypeScript, OnPush and signals.
- API: Node.js + TypeScript + Express + PostgreSQL.
- JWT: RS256; validate signature, issuer, audience, expiry and account scope. Apex token issuer remains a required follow-up.
- Add `sf_account_id` to shipments as a Salesforce-ID reference. This is needed to enforce JWT account scope locally; it is not a replicated CRM field.
- Exact HTTPS Angular/API origins remain deployment configuration.
- Target-org Hyperforce/Winter '27/default-English eligibility and current UI Embedding attribute reference still require verification.
- Run `sf template generate ui-bundle --help`, `sf template generate ui-embedding --help`, and inspect current `lightning-ui-embedding` docs before deployment.

## Data ownership and security
Salesforce owns Accounts, Sales Orders and Cases. PostgreSQL owns shipment events and stock levels. Angular calls the API; it never connects directly to PostgreSQL. The browser receives only a short-lived, account-scoped API JWT. Never send Salesforce session IDs, refresh tokens or signing private keys to the guest app.
