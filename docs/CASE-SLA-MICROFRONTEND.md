# Case SLA Tracker microfrontend integration

## Current implementation

The existing `orderCommandCenter` LWC is record-aware:

- Account record (prefix `001`): renders the existing Salesforce-hosted `orderPipeline` UI Bundle.
- Case record (prefix `500`): reads CaseNumber, Priority, and CreatedDate using Lightning Data Service, then renders the externally hosted SLA Tracker from the reference Microfrontends repository.
- Other record types: shows an unsupported-record message.

The Case guest receives a plain props object:

```js
{
  caseNumber,
  priority,
  createdDate
}
```

The React guest emits `escalatecase`. The host ignores the guest's case-number value as an identity and updates only its own current `recordId` through `updateRecord`, then shows a Salesforce toast.

## External app URL

The current URL in the host and Trusted URL metadata is the URL from the reference repository's README:

`https://lambent-nasturtium-fc6c74.netlify.app`

That URL is controlled by the reference author. It is a reference/demo URL, not a deployment owned by this project. Before production use, deploy the React app from the reference repo's `app/` directory to a hosting account controlled by this project and replace the URL in:

- `orderCommandCenter.js` (`CASE_SLA_APP_URL`)
- `cspTrustedSites/CaseSlaTracker.cspTrustedSite-meta.xml`

The app host must allow framing by this Salesforce org (no incompatible `X-Frame-Options` or restrictive `frame-ancestors` response header), serve the app without a login redirect, and use HTTPS.

## Deploy

After confirming the externally hosted app URL and updating the two locations above:

```bash
sf project deploy start --source-dir force-app/main/default/lwc/orderCommandCenter --source-dir force-app/main/default/cspTrustedSites --target-org QuickBookingsPOC
```

Place the existing Order Command Center component on both Account and Case record pages using Lightning App Builder. It is now exposed to both objects through its target configuration.

## Not yet verified

- The reference Netlify URL has not been checked for availability, public access, redirects, or response framing headers.
- The integration has not yet been deployed to or browser-tested in the target Salesforce org.
- The reference app's escalation handler relies on the wrapper record context; it does not trust the Case number sent by the guest.
