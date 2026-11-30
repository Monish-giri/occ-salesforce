import { useCallback, useEffect, useRef, useState } from 'react';
import "@salesforce/platform-sdk/ui-embedding";
import { createViewSDK } from "@salesforce/platform-sdk/view";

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

    (async () => {
      try {
        console.info("[OCC React] Initializing View SDK with createViewSDK()");
        const view = await createViewSDK();
        console.info("[OCC React] View SDK initialized", {
          viewAvailable: !!view,
          getUiStateAvailable: typeof view?.getUiState === "function"
        });

        if (cancelled) return;
        const ui = view?.getUiState?.();
        if (!ui) {
          console.warn("[OCC React] View SDK returned no UI state; standalone mode");
          return;
        }

        console.info("[OCC React] Host UI state available", {
          propsAvailable: !!ui.state?.props,
          subscribeAvailable: typeof ui.subscribe === "function"
        });
        viewRef.current = view;
        setProps(ui.state?.props ?? {});
        if (typeof ui.subscribe === "function") {
          unsubscribe = ui.subscribe((next) => {
            if (!cancelled) {
              console.info("[OCC React] Host UI state snapshot received");
              setProps(next?.props ?? {});
            }
          });
        }
      } catch (error) {
        console.warn("[OCC React] View SDK initialization failed; standalone mode", error);
      }
    })();

    return () => {
      cancelled = true;
      unsubscribe?.();
      viewRef.current = null;
    };
  }, []);

  const emit = useCallback((type: string, detail: unknown) => {
    console.info("[OCC React] Dispatching host event", type);
    return viewRef.current?.dispatchEvent?.(new CustomEvent(type, { detail, bubbles: true }));
  }, []);

  return { props, connected: props !== null, emit };
}
