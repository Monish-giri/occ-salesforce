export type ApiCallSource = 'React' | 'LWC';
export type ApiCallKind = 'GraphQL' | 'Apex' | 'LDS';

export interface ApiCallEvent {
  id: string;
  timestamp: string;
  source: ApiCallSource;
  kind: ApiCallKind;
  operation: string;
  status: 'Success' | 'Failed';
  durationMs: number;
  detail?: string;
}

const MAX_EVENTS = 100;
let events: ApiCallEvent[] = [];
const listeners = new Set<() => void>();

export function recordApiCall(
  event: Omit<ApiCallEvent, 'id' | 'timestamp'>
): void {
  const next: ApiCallEvent = {
    ...event,
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    timestamp: new Date().toISOString(),
  };
  events = [next, ...events].slice(0, MAX_EVENTS);
  listeners.forEach(listener => listener());
}

export function getApiCalls(): ApiCallEvent[] {
  return events;
}

export function subscribeApiCalls(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function clearApiCalls(): void {
  events = [];
  listeners.forEach(listener => listener());
}
