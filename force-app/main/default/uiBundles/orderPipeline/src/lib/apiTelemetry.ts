export type ApiCallSource = 'React' | 'LWC';
export type ApiCallKind = 'GraphQL' | 'Apex';

export interface ApexGovernorUsage {
  soqlQueries: number;
  soqlLimit: number;
  dmlStatements: number;
  dmlLimit: number;
  dmlRows: number;
  dmlRowsLimit: number;
  cpuTimeMs: number;
  cpuTimeLimitMs: number;
  heapSizeBytes: number;
  heapLimitBytes: number;
  callouts: number;
  calloutsLimit: number;
}

export interface OrgApiUsage {
  used: number;
  maximum: number;
  remaining: number;
  usagePercent: number;
  capturedAt: string;
}

export interface ApiCallEvent {
  id: string;
  timestamp: string;
  source: ApiCallSource;
  kind: ApiCallKind;
  operation: string;
  status: 'Success' | 'Failed';
  durationMs: number;
  detail?: string;
  governorUsage?: ApexGovernorUsage;
}

const MAX_EVENTS = 100;
let events: ApiCallEvent[] = [];
let orgApiUsage: OrgApiUsage | null = null;
let orgApiUsageError: string | null = null;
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

export function setOrgApiUsage(usage: OrgApiUsage | null, error: string | null = null): void {
  orgApiUsage = usage;
  orgApiUsageError = error;
  listeners.forEach(listener => listener());
}

export function getOrgApiUsageState() {
  return { usage: orgApiUsage, error: orgApiUsageError };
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
