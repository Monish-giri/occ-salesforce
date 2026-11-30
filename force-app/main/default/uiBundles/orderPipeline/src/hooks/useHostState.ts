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
    const diagnosticTimer = window.setTimeout(() => {
      console.warn("[OCC React] View SDK initialization is still pending after 3 seconds");
    }, 3000);

    (async () => {
      try {
        console.info("[OCC React] Initializing View SDK with createViewSDK()");
        const view = await createViewSDK();
        window.clearTimeout(diagnosticTimer);
        console.info("[OCC React] View SDK initialized; returned SDK snapshot", {
          viewAvailable: !!view,
          sdkKeys: view && typeof view === "object" ? Object.keys(view) : [],
          getUiStateAvailable: typeof view?.getUiState === "function",
          dispatchEventAvailable: typeof view?.dispatchEvent === "function"
        });

        if (cancelled) return;
        const ui = view?.getUiState?.();
        console.info("[OCC React] getUiState() result", {
          uiStateAvailable: !!ui,
          uiKeys: ui && typeof ui === "object" ? Object.keys(ui) : [],
          stateAvailable: !!ui?.state,
          propsAvailable: !!ui?.state?.props,
          subscribeAvailable: typeof ui?.subscribe === "function"
        });
        if (!ui) {
          console.warn("[OCC React] View SDK returned no UI state; host state unavailable");
          return;
        }

        viewRef.current = view;
        setProps(ui.state?.props ?? {});
        if (typeof ui.subscribe === "function") {
          unsubscribe = ui.subscribe((next) => {
            if (!cancelled) {
              console.info("[OCC React] Host UI state snapshot received", {
                propsAvailable: !!next?.props,
                propsKeys: next?.props && typeof next.props === "object" ? Object.keys(next.props) : []
              });
              setProps(next?.props ?? {});
            }
          });
        } else {
          console.warn("[OCC React] UI state subscription unavailable");
        }
      } catch (error) {
        window.clearTimeout(diagnosticTimer);
        console.warn("[OCC React] View SDK initialization failed", error);
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(diagnosticTimer);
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
