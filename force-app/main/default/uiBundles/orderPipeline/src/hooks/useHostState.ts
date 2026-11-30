import { useCallback, useEffect, useRef, useState } from 'react';
import { getViewSDK } from '@salesforce/platform-sdk';

export type OCCHostProps = {
  v?: number;
  recordId?: string;
  selectedOrderId?: string | null;
  expedite?: { requestId: string | null; status: string; caseId: string | null; error: string | null };
  orderPatch?: { orderId: string; priority: string } | null;
};

export function useHostState() {
  const [props, setProps] = useState<OCCHostProps | null>(null);
  const viewRef = useRef<Awaited<ReturnType<typeof getViewSDK>> | null>(null);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    console.info('[OCC React] Calling getViewSDK()');
    getViewSDK().then((sdk) => {
      if (cancelled) return;
      console.info('[OCC React] getViewSDK() resolved', {
        sdkAvailable: !!sdk,
        getUiStateAvailable: typeof sdk?.getUiState === 'function',
        dispatchEventAvailable: typeof sdk?.dispatchEvent === 'function'
      });

      const ui = sdk.getUiState?.();
      if (!ui) {
        console.warn('[OCC React] SDK resolved, but getUiState() returned no state');
        return;
      }

      console.info('[OCC React] UI state acquired', {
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
      console.error('[OCC React] getViewSDK() rejected', error);
    });

    return () => {
      cancelled = true;
      unsubscribe?.();
      viewRef.current = null;
    };
  }, []);

  const emit = useCallback((type: string, detail: unknown) => {
    console.info('[OCC React] Dispatching host event', type, detail);
    return viewRef.current?.dispatchEvent?.(new CustomEvent(type, { detail, bubbles: true }));
  }, []);

  return { props, connected: props !== null, emit };
}
