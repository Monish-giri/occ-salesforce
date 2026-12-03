import { useEffect, useMemo, useState } from 'react';
import {
  clearApiCalls,
  getApiCalls,
  subscribeApiCalls,
  type ApiCallEvent,
  type ApiCallKind,
} from '@/lib/apiTelemetry';

const FILTERS: Array<'All' | ApiCallKind> = ['All', 'GraphQL', 'Apex', 'LDS'];

function formatTime(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date(value));
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-1 text-xl font-semibold text-slate-900 tabular-nums">{value}</div>
    </div>
  );
}

export default function ApiUsageMonitor() {
  const [events, setEvents] = useState<ApiCallEvent[]>(getApiCalls);
  const [filter, setFilter] = useState<'All' | ApiCallKind>('All');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => subscribeApiCalls(() => setEvents(getApiCalls())), []);

  const counts = useMemo(() => ({
    total: events.length,
    graphql: events.filter(event => event.kind === 'GraphQL').length,
    apex: events.filter(event => event.kind === 'Apex').length,
    lds: events.filter(event => event.kind === 'LDS').length,
    failed: events.filter(event => event.status === 'Failed').length,
  }), [events]);

  const visibleEvents = filter === 'All'
    ? events
    : events.filter(event => event.kind === filter);

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm" aria-label="Application API usage monitor">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <h2 className="font-semibold text-slate-900">App API Usage</h2>
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">Live session</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Requests and data operations observed from this Order Pipeline app only</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={clearApiCalls} className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">Clear history</button>
          <button type="button" aria-expanded={expanded} onClick={() => setExpanded(value => !value)} className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700">{expanded ? 'Collapse' : 'View history'}</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-5">
        <Metric label="Observed operations" value={counts.total} />
        <Metric label="GraphQL requests" value={counts.graphql} />
        <Metric label="Apex actions" value={counts.apex} />
        <Metric label="LDS observations" value={counts.lds} />
        <Metric label="Failures" value={counts.failed} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-3">
        <p className="text-xs text-slate-500">GraphQL counts represent app-issued requests. Apex and LDS are shown separately, not added to the GraphQL request count.</p>
        <div className="flex gap-1" role="group" aria-label="Filter activity">
          {FILTERS.map(value => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={`rounded-md px-2 py-1 text-xs font-medium ${filter === value ? 'bg-blue-100 text-blue-800' : 'text-slate-600 hover:bg-white'}`}>{value}</button>
          ))}
        </div>
      </div>

      {expanded && (
        <div className="max-h-80 overflow-auto border-t border-slate-200 bg-white">
          {visibleEvents.length === 0 ? (
            <p className="p-6 text-center text-sm text-slate-500">No tracked activity yet. App operations will appear here as they occur.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {visibleEvents.map((event: ApiCallEvent) => (
                <li key={event.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded px-2 py-0.5 text-xs font-semibold ${event.kind === 'GraphQL' ? 'bg-violet-100 text-violet-800' : event.kind === 'Apex' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'}`}>{event.kind}</span>
                      <span className="text-sm font-medium text-slate-800">{event.operation}</span>
                      <span className={`text-xs font-medium ${event.status === 'Success' ? 'text-emerald-700' : 'text-red-700'}`}>{event.status}</span>
                    </div>
                    <p className="mt-1 truncate text-xs text-slate-500">{formatTime(event.timestamp)} · {event.source}{event.detail ? ` · ${event.detail}` : ''}</p>
                  </div>
                  <span className="shrink-0 text-xs tabular-nums text-slate-600">{Math.round(event.durationMs)} ms</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
