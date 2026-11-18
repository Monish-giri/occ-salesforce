# OCC-02 — Frameworks Reference

Source-grounded summary of the three models used in this POC. Re-check the linked docs for your release.

## 1. LWC (baseline)

Native Salesforce component model. Strengths per Salesforce's own comparison: built-in security, data binding via `@wire` and Lightning Data Service (with caching), composable and reusable components that work in Lightning Experience, Experience Builder sites and the Salesforce mobile app, and drag-and-drop in App Builder.

Use for: record-centric components, anything reusable across pages, anything that must feel native and share LDS cache, and the **shell** in this POC.

## 2. Multi-Framework (UI bundles)

A framework-agnostic runtime on the Salesforce platform for building full web apps with frameworks such as React and Angular.

- **Packaging:** the app is the `UIBundle` metadata type, stored in `force-app/main/default/uiBundles/<appName>/`. Each bundle has `<name>.uibundle-meta.xml`, `ui-bundle.json` (runtime config), `package.json`, and source. It lives in a normal Salesforce DX project and deploys with `sf project deploy start`.
- **Hosting:** Salesforce hosts it. Internal apps run on a dedicated `*.salesforce.app` domain, so the browser's origin boundary isolates them from the Lightning runtime.
- **Audience:** internal (employees, opened from the App Launcher, targets `CustomApplication`) or external (customers/partners via Experience Cloud, target `Experience`). Permission sets/profiles govern access to internal apps.
- **Data and security:** the Data SDK provides GraphQL, Apex invocation and UI API access with no token management in your code. Object-level security, field-level security, sharing and validation rules are enforced server-side on supported requests. MFA is supported with Winter '27.
- **Frameworks:** React GA, Angular GA (Winter '27), Vue announced as next.
- **Templates (names vary, run `--help`):** `reactbasic` (current), earlier `reactinternalapp`/`reactexternalapp`, and for Angular `angularinternalapp`, `angularexternalapp`, `angularbasic`.
- **Scaffolding:**
  - `sf template generate project --name <proj> --template angularinternalapp` (Angular, per the Winter '27 post)
  - `sf template generate ui-bundle -n <name> -d "./force-app/main/default/uiBundles" -t reactbasic` (React, per the April blog)
- **Helpful plugins** when not using a template: `@salesforce/vite-plugin-ui-bundle` (local dev server wired to org data) and `@salesforce/ui-bundle` (Data SDK helpers).
- **Data SDK sample shape** (illustrative, from the April blog; entry-point package name varies, see conflict C2):

```js
import { createDataSDK, gql } from '@salesforce/sdk-data'; // may be @salesforce/platform-sdk in your version
const sdk = await createDataSDK();
const res = await sdk.graphql(QUERY);
```

- **Standalone vs embedded:** a bundle first works as its own app; embedding it in a Lightning page is a second, optional step (see §3).

## 3. Microfrontends via UI Embedding

A host LWC renders the base component `lightning-ui-embedding`; Salesforce loads the guest app in a **sandboxed iframe** and provides a typed, versioned, two-way channel (`sf-embedding`). You never write `postMessage` code on the package path.

### Roles
- **Host:** your thin wrapper LWC. Owns Salesforce context and decides what to share.
- **Guest:** the web app. Can read UI state and send events. Remains responsible for its own authentication and data access beyond what the host shares.

### Two hosting modes, same component
| | Externally hosted | Salesforce-hosted UI bundle |
|---|---|---|
| Framework | Any standards-based web app (validated: React, Angular, Vue; automated tests are React-based) | React, Angular (see conflict C1) |
| `src` | Your HTTPS URL | The bundle's full `https://<...>.salesforce.app` URL (explicit only, no dynamic resolution) |
| Trust setup | Add the app's origin to trusted URLs for inline frames | Trusted URL `*.salesforce.app` with `frame-src` (Lightning pages) |
| Experience Cloud | Supported | Extra settings: three `frame-src` trusted URLs, site URL added under Trusted Domains for Inline Frames with type UIEmbedding, and disabling "Require first-party use of Salesforce cookies" |

### Host API (what you rely on)
- Attributes: `src` (required), `props`, `sandbox`, `removeSandboxTokens`, `width`, `height`, title attribute (see conflict C3).
- **`src`, `sandbox`, `removeSandboxTokens` are read once at mount.** Changing them later raises `sf-embedding.component.error` with `SESSION_BINDING_MUTATED`. To load another URL, unmount and remount (for example with `lwc:if`).
- A same-origin `src` is rejected (`SAME_ORIGIN_SRC`). The app's origin must differ from the org's.
- Lifecycle DOM events: `sf-embedding.component.ready` and `sf-embedding.component.error` (detail includes phase `configuration` or `bootstrap`, code, message, retryable). **Dotted names cannot be bound with `on*` template attributes**; add `lwc:ref` and call `addEventListener` imperatively (in `renderedCallback`, guarded so it runs once).
- Custom events sent by the guest surface on the host element. Use simple lowercase names without dots (for example `orderselected`) so `onorderselected={handler}` works declaratively.
- Host to guest: set `props`. When a host value changes, Salesforce sends an updated snapshot. **Snapshots are full replacements, not diffs.** Only one active UI-state subscription per session.

### Guest API (package path)
```js
// Entry points differ by doc version, see conflict C2. Pin one and read its types.
import "@salesforce/platform-sdk/ui-embedding";
import { createViewSDK } from "@salesforce/platform-sdk/view";
const view = await createViewSDK();           // off an embedding surface: resolves to {}
const ui = view.getUiState?.();                // { state: { props, styles }, subscribe(fn) }
const stop = ui?.subscribe((next) => apply(next.props));
view.dispatchEvent?.(new CustomEvent("orderselected", { detail, bubbles: true }));
```
Always guard calls with `?.`, because the guest must still render a clear "not connected" state outside an embedding surface.

### Data crossing the channel
Structured clone only. `Date`, `Map`, `Set`, typed arrays survive. **Do not `JSON.stringify` payloads; never send functions or DOM nodes.**

### Other documented capabilities (separate doc pages)
Style matching to Salesforce, auto-resize to content, unsaved-changes warning, screen-reader accessibility guidance, and a package-free bridge (implement the `sf-embedding` protocol yourself with `ui/events/dispatch` and `ui/subscribe/ui-state`). Winter '27 adds Lightning Experience, Experience Cloud, Salesforce mobile app and Mobile Publisher as embedding surfaces for externally hosted apps. CLI scaffold for the wrapper: `sf template generate ui-embedding --name <n> --src <url>`.

## 4. Side-by-side

| | LWC | Multi-Framework UI bundle | Microfrontend (external) |
|---|---|---|---|
| Runs | In Lightning runtime | Own `*.salesforce.app` origin | Your origin, iframe |
| Framework | LWC | React, Angular | Any |
| Hosted by | Salesforce | Salesforce | You |
| Data | LDS, `@wire`, Apex | Data SDK: GraphQL, Apex, UI API | Your API/DB; Salesforce only via what the host shares |
| Auth | Session | Salesforce session/SSO, MFA | Your own |
| Drag onto App Builder page | Yes | No, wrap in an LWC | No, wrap in an LWC |
| Reuse inside LWC compositions | Excellent | Requires microfrontend embedding | Requires microfrontend embedding |
| Release cadence | Salesforce deploy | Salesforce deploy | Independent |

## 5. Pitfalls to design around

1. Mutating `src`/`sandbox` after mount.
2. Sending non-cloneable or pre-stringified payloads.
3. Assuming the guest is always embedded. It must degrade when the SDK resolves empty.
4. Binding dotted events declaratively.
5. Treating guest events as trusted input. The channel authenticates the origin, not the data. Validate everything in the shell and again in Apex.
6. Sending secrets (tokens) to a guest that doesn't need them.
7. Forgetting the guest's own security headers (an external app that sends `X-Frame-Options: DENY` or a restrictive `frame-ancestors` will not load).
8. Docs drift: this area changed repeatedly in 2026 (Developer Preview `lwc-shell` and `bridge` were replaced by `lightning-ui-embedding`). Pin versions and re-read the docs at the start of each phase.
