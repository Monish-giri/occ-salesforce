# OCC Fulfilment API

Node.js + TypeScript API for the Angular fulfilment microfrontend.

## Local setup

1. Install Node.js 22+ and Docker.
2. Copy `.env.example` to `.env` and configure values.
3. Start PostgreSQL: `docker compose up -d`.
4. Install dependencies: `npm install`.
5. Seed the database from the repository's Salesforce seed export: `npm run seed`.
6. Start the API: `npm run dev`.

JWT verification is mandatory. Until the Salesforce Apex token issuer and matching X.509 certificate are configured, protected routes return 401. Use a dedicated test keypair for automated tests; do not add an authentication bypass.

Routes:
- `GET /health`
- `GET /v1/orders/:sfOrderId/shipment`
- `GET /v1/orders/:sfOrderId/stock`
- `GET /v1/orders/:sfOrderId/stream`

Every protected route requires an RS256 JWT with configured issuer/audience and an `accountId` claim. Queries match both `sf_order_id` and `sf_account_id`.

The static Angular host must send a restrictive `frame-ancestors` policy listing only the Salesforce Lightning and My Domain origins. The included `fulfilment-web/public/_headers` is a starting point for Netlify-compatible static hosting; verify the exact org origins before production.
