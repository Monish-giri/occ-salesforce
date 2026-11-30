import { useCallback, useEffect, useRef, useState } from 'react';
import { createViewSDK } from '@salesforce/platform-sdk/view';

// Share the SDK initialization promise across React StrictMode effect re-mounts.
let viewSDKPromise: ReturnType<typeof createViewSDK> | null = null;
function initViewSDK() {
  if (!viewSDKPromise) viewSDKPromise = createViewSDK();
  return viewSDKPromise;
}

export type OCCHostProps = {
  v?: number;
  recordId?: string;
  selectedOrderId?: string | null;
  expedite?: { requestId: string | null; status: string; caseId: string | null; error: string | null };
  orderPatch?: { orderId: string; priority: string } | null;
};

export function useHostState() {
  const [props, setProps] = useState<OCCHostProps | null>(null);
  const viewRef = useRef<Awaited<ReturnType<typeof createViewSDK>> | null>(null);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    const startedAt = Date.now();
    let diagnosticTimer: ReturnType<typeof setTimeout> | undefined;

    console.info('[OCC React] Calling createViewSDK()', { startedAt });
    diagnosticTimer = setTimeout(() => {
      if (!cancelled) {
        console.warn('[OCC React] createViewSDK() still pending after 10 seconds', {
          elapsedMs: Date.now() - startedAt
        });
      }
    }, 10000);

    initViewSDK().then((sdk) => {
      if (diagnosticTimer) clearTimeout(diagnosticTimer);
      console.info('[OCC React] createViewSDK() resolved', {
        elapsedMs: Date.now() - startedAt,
        sdkAvailable: !!sdk,
        getUiStateAvailable: typeof sdk?.getUiState === 'function',
        dispatchEventAvailable: typeof sdk?.dispatchEvent === 'function'
      });
      if (cancelled) return;

      const ui = sdk.getUiState?.();
      if (!ui) {
        console.warn('[OCC React] SDK resolved, but getUiState() returned no state', {
          elapsedMs: Date.now() - startedAt
        });
        return;
      }

      console.info('[OCC React] UI state acquired', {
        elapsedMs: Date.now() - startedAt,
        props: ui.state?.props,
        subscribeAvailable: typeof ui.subscribe === 'function'
      });
      viewRef.current = sdk;
      setProps(ui.state?.props ?? {});
      unsubscribe = ui.subscribe((next) => {
        if (!cancelled) {
          console.info('[OCC React] Host props update received', next?.props);
          setProps(next?.props ?? {});
        }
      });
    }).catch((error) => {
      if (diagnosticTimer) clearTimeout(diagnosticTimer);
      console.error('[OCC React] createViewSDK() rejected', {
        elapsedMs: Date.now() - startedAt,
        error
      });
    });

    return () => {
      cancelled = true;
      if (diagnosticTimer) clearTimeout(diagnosticTimer);
      unsubscribe?.();
      viewRef.current = null;
      console.info('[OCC React] Host SDK effect cleanup');
    };
  }, []);

  const emit = useCallback((type: string, detail: unknown) => {
    console.info('[OCC React] Dispatching host event', type, detail);
    return viewRef.current?.dispatchEvent?.(new CustomEvent(type, { detail, bubbles: true }));
  }, []);

  return { props, connected: props !== null, emit };
}
