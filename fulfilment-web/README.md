# OCC Fulfilment Web

Standalone Angular fulfilment microfrontend. Requires Node.js 22+.

```bash
npm install
npm start
```

The app shows a standalone-mode state until Salesforce embeds it and provides a full props snapshot.

Required host props:

```ts
{
  v: 1,
  recordId: string,
  selectedOrderId: string | null,
  expedite: { requestId: string | null, status: "idle" | "pending" | "done" | "error", caseId: string | null, error: string | null },
  apiToken: string,
  apiTokenExpiresAt: number,
  apiBaseUrl: string,
  locale?: string
}
```

The API token must be short-lived (five minutes maximum), account-scoped and minted by Salesforce Apex. Do not put Salesforce session IDs or private signing keys in this application.
