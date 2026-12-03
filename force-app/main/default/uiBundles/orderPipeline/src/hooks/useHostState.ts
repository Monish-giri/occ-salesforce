import { useCallback, useEffect, useRef, useState } from 'react';
import { createViewSDK } from '@salesforce/platform-sdk/view';
import { recordApiCall, setOrgApiUsage, type ApexGovernorUsage, type OrgApiUsage } from '@/lib/apiTelemetry';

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
  expedite?: {
    requestId: string | null;
    status: string;
    caseId: string | null;
    error: string | null;
  };
  orderPatch?: { orderId: string; priority: string } | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isExpedite(
  value: unknown
): value is NonNullable<OCCHostProps['expedite']> {
  if (!isRecord(value)) return false;
  return (
    (value.requestId === null || typeof value.requestId === 'string') &&
    typeof value.status === 'string' &&
    (value.caseId === null || typeof value.caseId === 'string') &&
    (value.error === null || typeof value.error === 'string')
  );
}

function isOrderPatch(
  value: unknown
): value is NonNullable<OCCHostProps['orderPatch']> {
  return (
    isRecord(value) &&
    typeof value.orderId === 'string' &&
    typeof value.priority === 'string'
  );
}

export function normalizeHostProps(value: unknown): OCCHostProps | null {
  const source = value instanceof Map ? Object.fromEntries(value) : value;
  if (!isRecord(source)) return null;

  const props: OCCHostProps = {};
  if (typeof source.v === 'number') props.v = source.v;
  if (typeof source.recordId === 'string') props.recordId = source.recordId;
  if (
    source.selectedOrderId === null ||
    typeof source.selectedOrderId === 'string'
  ) {
    props.selectedOrderId = source.selectedOrderId;
  }
  if (isExpedite(source.expedite)) props.expedite = source.expedite;
  if (source.orderPatch === null || isOrderPatch(source.orderPatch))
    props.orderPatch = source.orderPatch;
  return props;
}

export function useHostState() {
  const [props, setProps] = useState<OCCHostProps | null>(null);
  const viewRef = useRef<Awaited<ReturnType<typeof createViewSDK>> | null>(
    null
  );

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    let removeHostStateListener: (() => void) | undefined;
    let removeApiTelemetryListener: (() => void) | undefined;
    let removeOrgUsageListener: (() => void) | undefined;
    const startedAt = Date.now();
    let diagnosticTimer: ReturnType<typeof setTimeout> | undefined;

    console.info('[OCC React] Calling createViewSDK()', { startedAt });
    diagnosticTimer = setTimeout(() => {
      if (!cancelled) {
        console.warn(
          '[OCC React] createViewSDK() still pending after 10 seconds',
          {
            elapsedMs: Date.now() - startedAt,
          }
        );
      }
    }, 10000);

    initViewSDK()
      .then(sdk => {
        if (diagnosticTimer) clearTimeout(diagnosticTimer);
        console.info('[OCC React] createViewSDK() resolved', {
          elapsedMs: Date.now() - startedAt,
          sdkAvailable: !!sdk,
          getUiStateAvailable: typeof sdk?.getUiState === 'function',
          dispatchEventAvailable: typeof sdk?.dispatchEvent === 'function',
        });
        if (cancelled) return;

        const ui = sdk.getUiState?.();
        if (!ui) {
          console.warn(
            '[OCC React] SDK resolved, but getUiState() returned no state',
            {
              elapsedMs: Date.now() - startedAt,
            }
          );
          return;
        }

        console.info('[OCC React] UI state acquired', {
          elapsedMs: Date.now() - startedAt,
          props: ui.state?.props,
          subscribeAvailable: typeof ui.subscribe === 'function',
        });
        viewRef.current = sdk;
        setProps(normalizeHostProps(ui.state?.props));
        const handleHostStateChanged = (event: Event) => {
          const detail = (event as CustomEvent<unknown>).detail;
          const nextProps = normalizeHostProps(detail);
          console.info('[OCC React] Host state event received', {
            eventType: event.type,
            isMap: detail instanceof Map,
            detailKeys: isRecord(detail) ? Object.keys(detail) : [],
          });
          if (nextProps?.recordId) setProps(nextProps);
        };
        sdk.addEventListener?.('hoststatechanged', handleHostStateChanged);
        removeHostStateListener = () =>
          sdk.removeEventListener?.('hoststatechanged', handleHostStateChanged);
        const handleApiTelemetry = (event: Event) => {
          const detail = (event as CustomEvent<{
            operation?: string;
            status?: 'Success' | 'Failed';
            durationMs?: number;
            detail?: string;
            governorUsage?: ApexGovernorUsage;
          }>).detail;
          if (!detail || typeof detail.operation !== 'string') return;
          recordApiCall({
            source: 'LWC',
            kind: 'Apex',
            operation: detail.operation,
            status: detail.status === 'Failed' ? 'Failed' : 'Success',
            durationMs: typeof detail.durationMs === 'number' ? detail.durationMs : 0,
            detail: typeof detail.detail === 'string' ? detail.detail : undefined,
            governorUsage: detail.governorUsage,
          });
        };
        sdk.addEventListener?.('apitelemetry', handleApiTelemetry);
        removeApiTelemetryListener = () =>
          sdk.removeEventListener?.('apitelemetry', handleApiTelemetry);

        const handleOrgUsageChanged = (event: Event) => {
          const detail = (event as CustomEvent<{
            usage?: OrgApiUsage;
            error?: string;
          }>).detail;
          if (!detail) return;
          if (detail.usage) setOrgApiUsage(detail.usage, null);
          else if (typeof detail.error === 'string') setOrgApiUsage(null, detail.error);
        };
        sdk.addEventListener?.('orgusagechanged', handleOrgUsageChanged);
        removeOrgUsageListener = () =>
          sdk.removeEventListener?.('orgusagechanged', handleOrgUsageChanged);
        unsubscribe = ui.subscribe(next => {
          if (!cancelled) {
            console.info('[OCC React] Host props update received', next?.props);
            const nextProps = normalizeHostProps(next?.props);
            if (nextProps?.recordId) setProps(nextProps);
          }
        });
      })
      .catch(error => {
        if (diagnosticTimer) clearTimeout(diagnosticTimer);
        console.error('[OCC React] createViewSDK() rejected', {
          elapsedMs: Date.now() - startedAt,
          error,
        });
      });

    return () => {
      cancelled = true;
      if (diagnosticTimer) clearTimeout(diagnosticTimer);
      unsubscribe?.();
      removeHostStateListener?.();
      removeApiTelemetryListener?.();
      removeOrgUsageListener?.();
      viewRef.current = null;
      console.info('[OCC React] Host SDK effect cleanup');
    };
  }, []);

  const emit = useCallback((type: string, detail: unknown) => {
    console.info('[OCC React] Dispatching host event', type, detail);
    return viewRef.current?.dispatchEvent?.(
      new CustomEvent(type, { detail, bubbles: true })
    );
  }, []);

  return { props, connected: props !== null, emit };
}
