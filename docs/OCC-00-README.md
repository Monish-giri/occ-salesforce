# Order Command Center — Multi-Framework + Microfrontend POC

**Status snapshot:** 17 Nov 2026 (Winter '27 era). Everything below is grounded in the Salesforce developer docs and blogs listed in "Sources". Where sources disagree, this is called out explicitly and turned into a Phase 0 verification step. Nothing here has been executed against your org, so treat the "Definition of Done" lists as the real proof of correctness, not the text itself.

## Document set

| File | What it is | Read when |
|---|---|---|
| `OCC-00-README.md` | This index, status, known doc conflicts, sources | First |
| `OCC-01-poc-concept.md` | The POC idea, architecture, data-backend decision, LWC baseline, client pitch | Before building, and before any client conversation |
| `OCC-02-frameworks-reference.md` | LWC vs Multi-Framework vs Microfrontend (UI Embedding): what each is, limits, security model | While building |
| `OCC-03-build-guide.md` | Phase-by-phase build instructions with acceptance criteria and the integration seams | While building |
| `OCC-04-production-readiness.md` | Security, reliability, accessibility, testing, CI/CD, go/no-go checklist | Before calling anything "production ready" |

## How to use the build guide (working agreement)

1. Build one phase at a time. Each phase ends with a **Definition of Done**.
2. You and your colleague write the business logic. The guide gives contracts, behaviors and the small doc-derived "seam" snippets (the parts where a wrong guess breaks the integration).
3. Paste your code per phase for review. Review is against the acceptance criteria and `OCC-04`.
4. Record measurements in the scorecard in `OCC-01` §7 as you go. That scorecard is what makes the POC convincing to a client.

## Status of the technologies (per sources, as of Oct–Nov 2026)

| Capability | Status per sources |
|---|---|
| Multi-Framework, React UI bundles | GA (July 2026). Runs on Hyperforce orgs, Summer '26+ |
| Multi-Framework, Angular UI bundles | GA with Winter '27. Vue announced as next |
| Microfrontend / UI Embedding, externally hosted apps | GA (blog says GA since Sept 2026; Winter '27 post confirms GA) |
| Microfrontend embedding of Salesforce-hosted UI bundles | Winter '27 post says GA for React and Angular. One docs page still says Beta / React only. **See conflict C1** |
| Multi-Framework Insights | Beta |
| UI Embedding availability | Enterprise, Performance, Unlimited, Developer, Partner Developer; Hyperforce orgs where English is the default language |

## Known documentation conflicts (resolve in Phase 0, do not guess)

- **C1 — Embedding a Salesforce-hosted bundle:** the "Embed an Internally Hosted App as a UI Bundle" page is labeled Beta, says React only, and lists manual Trusted URL/CSP steps. The Winter '27 blog says Microfrontend is GA for React and Angular. Your org's release and the live docs page decide. The build guide follows the manual Trusted URL steps, which are safe in both cases.
- **C2 — SDK entry points:** the "Get Started" and "Exchange Data" docs use `createViewSDK` from `@salesforce/platform-sdk/view` plus a side-effect import `@salesforce/platform-sdk/ui-embedding`. The Winter '27 and October blog posts use `getViewSDK` from `@salesforce/platform-sdk`. An older beta-era blog uses `@salesforce/sdk-data`. Pin one version, read its type definitions, and use whatever it exports. The Multi-Framework recipes repo is the tie-breaker.
- **C3 — Embedding element title attribute:** "Get Started" says to set `title` for the iframe's accessible name; one blog sample uses `shell-title`. Check the `lightning-ui-embedding` component reference for your release.
- **C4 — Template names:** beta docs mention `reactinternalapp` / `reactexternalapp`; newer material uses `reactbasic`. Run `sf template generate ui-bundle --help` and use what your CLI lists.

## Sources (read these, they outrank this guide)

- Multi-Framework overview: https://developer.salesforce.com/docs/platform/multiframework/overview
- Multi-Framework guide: https://developer.salesforce.com/docs/platform/multiframework/guide
- React development with Multi-Framework: https://developer.salesforce.com/docs/platform/multiframework/guide/reactdev-overview.html
- Integrate your React app (UIBundle metadata, plugins): https://developer.salesforce.com/docs/platform/multiframework/guide/reactdev-integrate.html
- Multi-Framework recipes: https://github.com/trailheadapps/multiframework-recipes
- UI Embedding — Get Started: https://developer.salesforce.com/docs/platform/microfrontend/guide/get-started.html
- UI Embedding — Exchange data: https://developer.salesforce.com/docs/platform/microfrontend/guide/exchange-data.html
- UI Embedding — Style, Resize, Unsaved changes, Accessibility, Package-free bridge, Recipes (linked from the Get Started nav)
- UI Embedding — Internally hosted UI bundle: https://developer.salesforce.com/docs/platform/microfrontend/guide/internal-ui-bundles.html
- UI Embedding error codes: https://developer.salesforce.com/docs/platform/microfrontend/references/microfrontend-error-codes/error-codes.md
- Blog, Microfrontends (Oct 13, 2026): https://developer.salesforce.com/blogs/2026/10/salesforce-microfrontends-embed-web-apps-in-lightning
- Blog, Angular GA / Winter '27 (Oct 15, 2026): https://developer.salesforce.com/blogs/2026/10/whats-new-in-salesforce-multi-framework-angular-is-now-ga
- Blog, Multi-Framework GA (July 2026): https://developer.salesforce.com/blogs/2026/07/build-with-react-on-salesforce-multi-framework-is-now-ga

**Not researched in this pass (verify in the Apex / Security docs before relying on it):** the Apex `Auth.JWT` / `Auth.JWS` classes used for the token-minting design in Phase 4, Named Credentials, and Salesforce Connect External Objects as alternatives.
