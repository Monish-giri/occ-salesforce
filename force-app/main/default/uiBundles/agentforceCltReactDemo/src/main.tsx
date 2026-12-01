import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const params = new URLSearchParams(window.location.search);
  const payloadRaw = params.get('payload');
  let payload: unknown = null;
  try {
    payload = payloadRaw ? JSON.parse(payloadRaw) : null;
  } catch {
    payload = payloadRaw;
  }

  return (
    <main style={{ fontFamily: 'Arial, sans-serif', padding: 16, color: '#172033' }}>
      <h2>React app inside a Salesforce UI Bundle</h2>
      <p>This standalone React UI is the guest application for the CLT embedding experiment.</p>
      <div style={{ padding: 12, border: '1px solid #d8dde6', borderRadius: 8 }}>
        <strong>Payload received through query string</strong>
        <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{JSON.stringify(payload, null, 2) ?? 'No payload received'}</pre>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
