import { useCallback, useEffect, useRef, useState } from 'react';
import "@salesforce/platform-sdk/ui-embedding";
import { getViewSDK } from "@salesforce/platform-sdk";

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
    (async () => {
      try {
        console.info("[OCC React] Initializing View SDK");
        const sdkPromise = getViewSDK();
        console.info("[OCC React] getViewSDK() invoked; awaiting bootstrap");
        const view = await Promise.race([sdkPromise, new Promise<never>((_, reject) => setTimeout(() => reject(new Error("getViewSDK bootstrap wait exceeded 5 seconds")), 5000))]);
        console.info("[OCC React] View SDK initialized", { viewAvailable: !!view, getUiStateAvailable: typeof view?.getUiState === "function" });
        const ui = view?.getUiState?.();
        if (cancelled) return;
        if (!ui) {
          console.warn("[OCC React] View SDK initialized, but UI state is unavailable");
          return;
        }
        console.info("[OCC React] Host UI state available", { propsAvailable: !!ui.state?.props, subscribeAvailable: typeof ui.subscribe === "function" });
        viewRef.current = view;
        setProps(ui.state?.props ?? {});
        unsubscribe = ui.subscribe((next) => {
          if (!cancelled) setProps(next?.props ?? {});
        });
      } catch (error) {
        console.warn("[OCC React] Host bridge unavailable; standalone mode", error);
      }
    })();
    return () => { cancelled = true; unsubscribe?.(); viewRef.current = null; };
  }, []);

  const emit = useCallback((type: string, detail: unknown) => {
    return viewRef.current?.dispatchEvent?.(new CustomEvent(type, { detail, bubbles: true }));
  }, []);

  return { props, connected: props !== null, emit };
}
