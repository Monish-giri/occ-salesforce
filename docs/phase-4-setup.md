# OCC Phase 4 — Local setup and deployment handoff

This phase adds the Angular guest, fulfilment API, PostgreSQL schema, and Salesforce token issuer. The external services can be developed independently, but authenticated end-to-end operation requires the environment values below.

## 1. Start PostgreSQL

From `fulfilment-api/`:

```bash
docker compose up -d
npm install
npm run seed
```

The seed command reads `../docs/seed-order-ids.csv`, which must contain the IDs from the same Salesforce org being used for the demo. The checked-in CSV is a demo seed snapshot; confirm those IDs still exist in the target org before relying on them.

## 2. Create the Salesforce signing certificate

In Salesforce Setup, open **Certificate and Key Management** and create an RSA certificate for the OCC fulfilment API. Record its **Unique Name** exactly. Export/download the public certificate in PEM/X.509 format for the API verifier.

The private key stays in Salesforce. Never copy it into the API or Angular project.

## 3. Configure Custom Labels

Update these labels in `force-app/main/default/labels/CustomLabels.labels-meta.xml` before deploying:

| Label | Value |
|---|---|
| `OCC_Fulfilment_Api_Base_Url` | HTTPS base URL of the Node API, without a trailing slash |
| `OCC_Fulfilment_Web_App_Url` | HTTPS origin/path of the deployed Angular app |
| `OCC_Fulfilment_Jwt_Issuer` | Exact JWT issuer configured in the API environment |
| `OCC_Fulfilment_Jwt_Audience` | Exact JWT audience configured in the API environment |
| `OCC_Fulfilment_Certificate_Name` | Certificate Unique Name from Certificate and Key Management |

The issuer/audience strings must match byte-for-byte between Salesforce and the API.

## 4. Configure the API

Copy `.env.example` to `.env`. Set:

- `DATABASE_URL` to the PostgreSQL connection string.
- `ANGULAR_ORIGIN` to the exact browser origin of the hosted Angular app.
- `JWT_ISSUER` and `JWT_AUDIENCE` to the same values configured in Salesforce labels.
- `JWT_PUBLIC_CERTIFICATE` to the exported X.509 public certificate PEM. Preserve the BEGIN/END CERTIFICATE lines.

Then run:

```bash
npm run dev
```

The API imports the X.509 certificate and verifies RS256 signatures, issuer, audience, expiry and the Account scope claim. The database lookup also matches the Sales Order ID and Account ID.

## 5. Run the Angular app

From `fulfilment-web/`:

```bash
npm install
npm start
```

For production, build with `npm run build` and deploy the generated static output to an HTTPS host. The included `public/_headers` file is intended for Netlify-compatible hosting and restricts frame ancestors to Salesforce Lightning/My Domain hosts. Verify exact CSP origins against the target org before production.

## 6. Deploy Salesforce metadata and configure trust

Deploy the new Apex classes, labels, permission-set changes and updated LWC. Assign the appropriate OCC permission set to users. Configure Trusted URLs / CSP Trusted Sites for the Angular app origin and the Salesforce-hosted bundle origin according to the target release's UI Embedding documentation.

## 7. Validation sequence

1. Open the Angular URL directly. It should display Standalone mode without throwing.
2. Confirm `GET /health` reports the database as connected.
3. Verify protected API requests reject missing, expired, tampered and wrong-Account tokens.
4. Open an Account record in Salesforce. The React Order Pipeline and Angular Fulfilment Tracker should both mount.
5. Select an order in React. Angular should load shipment and stock data for that order.
6. Insert a shipment event in PostgreSQL. Angular should receive it over SSE without a page reload.
7. Request an expedite in Angular. Salesforce Apex should validate it, create the Case, update the Sales Order, and publish the result back to both embedded apps.

## Important status

The repository contains the implementation scaffold and integration seams. The external Angular/API builds, Apex tests, Salesforce deployment, certificate export, hosted-origin CSP, and live end-to-end workflow still need to be run against the target org/environment. Do not treat this phase as production-ready until the Phase 4/5 definitions of done and `OCC-04-production-readiness.md` pass.
