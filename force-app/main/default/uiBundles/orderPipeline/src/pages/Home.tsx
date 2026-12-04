import { useEffect, useMemo, useState } from 'react';
import { fetchAccountOrders, type SalesOrder } from '@/api/orders';
import { useHostState } from '@/hooks/useHostState';
import ApiUsageMonitor from '@/components/ApiUsageMonitor';

const STATUSES = ['Draft', 'Confirmed', 'Packed', 'Shipped', 'Delayed', 'Delivered', 'Cancelled'];

function formatAmount(value?: number | null) {
  if (value == null) return '—';
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}
function formatDate(value?: string | null) {
  if (!value) return 'No ship date';
  const date = new Date(value + (value.length === 10 ? 'T00:00:00' : ''));
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date);
}
function badgeClass(value?: string | null) {
  const normalized = (value ?? '').toLowerCase();
  if (normalized === 'high' || normalized === 'delayed' || normalized === 'expedited') return 'bg-red-100 text-red-800';
  if (normalized === 'medium' || normalized === 'packed' || normalized === 'shipped') return 'bg-amber-100 text-amber-800';
  return 'bg-slate-100 text-slate-700';
}

function OrderCard({ order, selected, emit }: { order: SalesOrder; selected: boolean; emit: (type: string, detail: unknown) => unknown }) {
  const [expediteOpen, setExpediteOpen] = useState(false);
  const [reason, setReason] = useState('');
  const name = order.Name?.value ?? 'Unnamed order';
  const selection = { orderId: order.Id };

  function selectOrder() { emit('orderselected', selection); }
  function requestExpedite() {
    if (!reason.trim()) return;
    const dispatched = emit('expeditionrequested', { orderId: order.Id, requestId: crypto.randomUUID(), reason: reason.trim() });
    if (dispatched) { setExpediteOpen(false); setReason(''); }
  }

  return (
    <div className={`rounded-xl border ${selected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'} bg-white p-4 shadow-sm space-y-3`}>
      <button type="button" aria-pressed={selected} onClick={selectOrder} className="w-full text-left space-y-3 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500">
        <div className="flex items-start justify-between gap-3"><h3 className="font-semibold text-gray-900">{name}</h3><span className="text-sm font-semibold text-gray-700">{formatAmount(order.Total_Amount__c?.value)}</span></div>
        <p className="text-sm text-gray-500">Expected: {formatDate(order.Expected_Ship_Date__c?.value)}</p>
        <div className="flex flex-wrap gap-2">
          {order.Priority__c?.value && <span className={`rounded-full px-2 py-1 text-xs font-medium ${badgeClass(order.Priority__c.value)}`}>{order.Priority__c.value}</span>}
          {order.Risk_Level__c?.value && <span className={`rounded-full px-2 py-1 text-xs font-medium ${badgeClass(order.Risk_Level__c.value)}`}>{order.Risk_Level__c.value} risk</span>}
        </div>
      </button>
      <button type="button" onClick={selectOrder} className="text-sm text-blue-700 underline">Select order</button>
      <button type="button" onClick={() => setExpediteOpen(value => !value)} className="rounded-lg bg-amber-100 px-3 py-2 text-sm font-medium text-amber-900 hover:bg-amber-200">Request expedite</button>
      {expediteOpen && <div className="space-y-2 border-t pt-3">
        <label className="block text-sm font-medium text-gray-700">Reason for expedite</label>
        <textarea value={reason} onChange={event => setReason(event.target.value)} maxLength={500} rows={3} placeholder="Explain why this order needs to be expedited" className="w-full rounded-lg border border-gray-300 p-2 text-sm" />
        <div className="text-xs text-gray-500">{reason.length}/500 characters</div>
        <button type="button" disabled={!reason.trim()} onClick={requestExpedite} className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white disabled:opacity-50">Submit expedite request</button>
        <button type="button" onClick={() => setExpediteOpen(false)} className="ml-2 text-sm text-gray-600">Cancel</button>
      </div>}
    </div>
  );
}

export default function Home() {
  const { props, connected, emit } = useHostState();
  const accountId = props?.recordId ?? new URLSearchParams(window.location.search).get('accountId');
  const [data, setData] = useState<SalesOrder[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const selectedOrderId = props?.selectedOrderId ?? null;

  useEffect(() => {
    let cancelled = false;
    if (!accountId) { setLoading(false); return; }
    setLoading(true); setError(null);
    fetchAccountOrders(accountId).then(orders => { if (!cancelled) setData(orders); })
      .catch(err => { if (!cancelled) setError(err instanceof Error ? err.message : 'An error occurred'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [accountId]);

  useEffect(() => {
    const patch = props?.orderPatch;
    if (!patch?.orderId || !patch.priority) return;
    setData(current => current?.map(order => order.Id === patch.orderId
      ? { ...order, Priority__c: { ...(order.Priority__c ?? {}), value: patch.priority } }
      : order) ?? current);
    if (accountId) {
      let cancelled = false;
      fetchAccountOrders(accountId).then(orders => { if (!cancelled) setData(orders); })
        .catch(err => console.warn('[OCC React] Order reconciliation failed', err));
      return () => { cancelled = true; };
    }
  }, [props?.orderPatch?.orderId, props?.orderPatch?.priority, accountId]);

  const grouped = useMemo(() => {
    const map = new Map<string, SalesOrder[]>();
    STATUSES.forEach(status => map.set(status, []));
    (data ?? []).forEach(order => { const status = order.Status__c?.value ?? 'Draft'; if (!map.has(status)) map.set(status, []); map.get(status)!.push(order); });
    return map;
  }, [data]);

  if (!accountId) return <main className="mx-auto max-w-5xl p-8"><div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-900"><h1 className="text-xl font-semibold">Order Pipeline</h1><p className="mt-2">Provide an Account ID in the URL using <code>?accountId=001...</code> to load that account's orders.</p></div></main>;

  return <main className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 space-y-6">
    {!connected && <div role="status" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-900">Standalone mode — host synchronization is unavailable.</div>}
    <ApiUsageMonitor />
    <header className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-3xl font-bold text-gray-900">Order Pipeline</h1><p className="mt-1 text-sm text-gray-500">Salesforce orders for the selected Account</p></div><div className="rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700">{data?.length ?? 0} orders</div></header>
    {loading && <div role="status" className="rounded-lg bg-blue-50 p-4 text-blue-800">Loading orders…</div>}
    {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800"><strong>Unable to load orders.</strong><p className="mt-1">{error}</p></div>}
    {!loading && !error && data?.length === 0 && <div className="rounded-lg border border-gray-200 bg-white p-8 text-center text-gray-600">No orders found for this Account.</div>}
    {!loading && !error && data && data.length > 0 && <div className="flex gap-4 overflow-x-auto pb-4">{Array.from(grouped.entries()).map(([status, orders]) => <section key={status} aria-label={status} className="w-72 min-w-72 rounded-xl bg-gray-50 p-3"><div className="mb-3 flex items-center justify-between"><h2 className="font-semibold text-gray-800">{status}</h2><span className="rounded-full bg-white px-2 py-1 text-xs text-gray-600">{orders.length}</span></div><div className="space-y-3">{orders.length ? orders.map(order => <OrderCard key={order.Id} order={order} selected={selectedOrderId === order.Id} emit={emit} />) : <p className="rounded-lg border border-dashed border-gray-300 p-4 text-sm text-gray-400">No orders</p>}</div></section>)}</div>}
  </main>;
}
