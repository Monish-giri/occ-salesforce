# Agentforce Custom Lightning Type + React UI Embedding POC

## Objective
Validate experimentally whether a React UI Bundle hosted on Salesforce can render inside an Agentforce Custom Lightning Type output renderer LWC via `lightning-ui-embedding`.

## Evidence and caveat
Custom Lightning Types support custom output LWCs for Apex-based action output. UI Embedding embeds a Salesforce-hosted UI Bundle in a sandboxed iframe. Salesforce documentation describes the two capabilities separately and does **not** explicitly establish that UI Embedding is supported inside the CLT renderer/chat bubble. This POC is experimental; do not treat compatibility as guaranteed until tested.

## POC stages
1. Deploy the Apex output shape and CLT bundle.
2. Configure the CLT output renderer LWC.
3. Deploy and publish the React UI Bundle and copy its app-launch URL.
4. Provide the URL in the action output.
5. Activate an Agentforce agent and test the renderer in the real conversation UI (Builder draft preview may not be reliable).
6. Verify iframe visibility, sizing, data handoff, lifecycle, and security behavior.

## Sample output fields
- `title`: display heading
- `message`: display text
- `appUrl`: full published UIBundle URL (must be a trusted, Salesforce-hosted URL)
- `payload`: serialized JSON string passed to React via URL query string

## Test limitations
This scaffold is not evidence of runtime compatibility. UI Embedding's documented use cases are Lightning and Experience Cloud pages. CLT renderer support must be established empirically in the target org.
