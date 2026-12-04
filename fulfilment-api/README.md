# OCC Fulfilment API

Node.js + TypeScript API for the Angular fulfilment microfrontend.

1. Install Node.js 22+ and PostgreSQL 15+.
2. Copy `.env.example` to `.env` and configure the values.
3. Create the database and apply `migrations/001_initial_schema.sql`.
4. Run `npm install`, then `npm run dev`.

JWT verification is deliberately mandatory. Until the Salesforce Apex token issuer and matching public key are configured, protected routes return 401. Use a dedicated test keypair for automated tests; do not add an authentication bypass.

Routes:
- `GET /health`
- `GET /v1/orders/:sfOrderId/shipment`
- `GET /v1/orders/:sfOrderId/stock`
- `GET /v1/orders/:sfOrderId/stream`

Every protected route requires an RS256 JWT with configured issuer/audience and an `accountId` claim. Queries match both `sf_order_id` and `sf_account_id`.
