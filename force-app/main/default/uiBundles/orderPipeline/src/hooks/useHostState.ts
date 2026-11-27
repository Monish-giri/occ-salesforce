import { useCallback, useEffect, useRef, useState } from 'react';
import "@salesforce/platform-sdk/ui-embedding";
import { createViewSDK } from "@salesforce/platform-sdk/view";

export function useHostState() {
  const [props, setProps] = useState(null);
  const viewRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe;
    (async () => {
      try {
        const view = await createViewSDK();
        const ui = view?.getUiState?.();
        if (cancelled || !ui) return;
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

  const emit = useCallback((type, detail) => {
    return viewRef.current?.dispatchEvent?.(new CustomEvent(type, { detail, bubbles: true }));
  }, []);

  return { props, connected: props !== null, emit };
}
