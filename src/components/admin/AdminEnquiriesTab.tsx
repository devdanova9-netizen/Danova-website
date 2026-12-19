import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Inbox,
  Mail,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { deleteEnquiry, updateEnquiryStatus } from '../../lib/cmsService';
import type { ContactEnquiryRecord, EnquiryStatus } from '../../types/cms';
import { ConfirmModal, EnquiryBadge, formatDateTime } from './AdminUi';

interface AdminEnquiriesTabProps {
  mode: 'messages' | 'enquiries';
  enquiries: ContactEnquiryRecord[];
  notify: (kind: 'success' | 'error' | 'info', text: string) => void;
}

const STATUS_OPTIONS: { value: EnquiryStatus; label: string }[] = [
  { value: 'new', label: 'Unread' },
  { value: 'read', label: 'Read' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'completed', label: 'Completed' },
  { value: 'archived', label: 'Archived' },
];

export function AdminEnquiriesTab({ mode, enquiries, notify }: AdminEnquiriesTabProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<EnquiryStatus | 'all'>('all');
  const [selected, setSelected] = useState<ContactEnquiryRecord | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<ContactEnquiryRecord | null>(null);
  const [busyDelete, setBusyDelete] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (mode === 'messages' && statusFilter === 'all' && item.status === 'archived') return false;
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        (item.company || '').toLowerCase().includes(q) ||
        item.serviceRequested.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  }, [enquiries, mode, search, statusFilter]);

  const unreadCount = enquiries.filter((e) => e.status === 'new').length;

  const handleOpen = async (item: ContactEnquiryRecord) => {
    setSelected(item);
    if (item.status === 'new') {
      try {
        await updateEnquiryStatus(item.id, 'read');
      } catch {
        // non-blocking
      }
    }
  };

  const handleStatusChange = async (id: string, nextStatus: EnquiryStatus) => {
    setBusyId(id);
    try {
      await updateEnquiryStatus(id, nextStatus);
      setSelected((curr) => (curr && curr.id === id ? { ...curr, status: nextStatus } : curr));
      notify('success', `Enquiry marked as ${nextStatus}.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not update status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setBusyDelete(true);
    try {
      await deleteEnquiry(deleting.id);
      if (selected?.id === deleting.id) setSelected(null);
      notify('success', 'Enquiry deleted.');
      setDeleting(null);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not delete enquiry.');
    } finally {
      setBusyDelete(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">
            {mode === 'messages' ? 'Client Messages' : 'Contact Enquiries'}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {mode === 'messages'
              ? 'Active client conversations and project messages awaiting response.'
              : 'All contact form submissions saved directly from the Danova website.'}
          </p>
        </div>
        {unreadCount > 0 && (
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3.5 py-2 text-xs font-semibold text-[#7DD3FC]">
            <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
            {unreadCount} unread message{unreadCount === 1 ? '' : 's'}
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {[{ value: 'all' as const, label: 'All' }, ...STATUS_OPTIONS].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setStatusFilter(opt.value)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                statusFilter === opt.value
                  ? 'bg-[#38BDF8] text-slate-950 font-semibold'
                  : 'border border-white/10 bg-[#0B132B] text-slate-300 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, service…"
            className="w-full rounded-xl border border-white/12 bg-[#060A18] py-2 pr-3 pl-9 text-xs text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0B132B] py-16 text-center">
          <Inbox className="mx-auto h-8 w-8 text-slate-500" />
          <p className="mt-3 text-sm font-medium text-slate-300">No enquiries match this filter</p>
          <p className="mt-1 text-xs text-slate-500">
            New messages submitted through the homepage contact form will appear here immediately.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B132B]">
          <div className="divide-y divide-white/[0.07]">
            {filtered.map((item) => {
              const isNew = item.status === 'new';
              return (
                <div
                  key={item.id}
                  onClick={() => handleOpen(item)}
                  className={`flex cursor-pointer flex-col gap-3 px-5 py-4 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between ${
                    isNew ? 'bg-[#38BDF8]/[0.04]' : ''
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {isNew && (
                        <span
                          className="h-2 w-2 rounded-full bg-[#38BDF8]"
                          aria-label="Unread message"
                        />
                      )}
                      <p className="font-display text-sm font-semibold text-white">
                        {item.fullName}
                      </p>
                      {item.company && (
                        <span className="text-xs text-slate-400">· {item.company}</span>
                      )}
                      <EnquiryBadge status={item.status} />
                    </div>
                    <p className="text-xs text-slate-400">
                      {item.email} · <span className="text-[#38BDF8]">{item.serviceRequested}</span>
                      {item.timeline ? ` · ${item.timeline}` : ''}
                    </p>
                    <p className="line-clamp-1 text-xs text-slate-300">{item.message}</p>
                  </div>

                  <div
                    className="flex shrink-0 items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="hidden text-[11px] font-mono text-slate-500 xl:inline">
                      {formatDateTime(item.createdAt)}
                    </span>
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() =>
                        handleStatusChange(item.id, item.status === 'new' ? 'read' : 'completed')
                      }
                      className="cursor-pointer rounded-lg border border-white/12 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 hover:border-[#38BDF8]/50 hover:text-white disabled:opacity-50"
                    >
                      {item.status === 'new' ? 'Mark Read' : 'Complete'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleting(item)}
                      aria-label={`Delete enquiry from ${item.fullName}`}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:border-rose-500/50 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Detail Drawer */}
      {selected && (
        <>
          <div
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] bg-[#030611]/70 backdrop-blur-[2px]"
          />
          <aside className="fixed top-0 right-0 bottom-0 z-[75] flex w-full max-w-lg flex-col border-l border-white/12 bg-[#080D20] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <EnquiryBadge status={selected.status} />
                  <span className="font-mono text-[11px] text-slate-400">
                    {formatDateTime(selected.createdAt)}
                  </span>
                </div>
                <h3 className="font-display mt-2 text-xl font-bold text-white">
                  {selected.fullName}
                </h3>
                {selected.company && (
                  <p className="text-xs text-slate-400">{selected.company}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close enquiry drawer"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              <dl className="grid gap-3 rounded-2xl border border-white/10 bg-[#0B132B] p-4 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-slate-400">Email</dt>
                  <dd className="mt-1 font-medium text-white break-all">{selected.email}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Platform / Niche</dt>
                  <dd className="mt-1 font-medium text-[#38BDF8]">{selected.serviceRequested}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Company</dt>
                  <dd className="mt-1 font-medium text-white">{selected.company || 'Not provided'}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Timeline</dt>
                  <dd className="mt-1 font-medium text-white">{selected.timeline || 'Flexible'}</dd>
                </div>
              </dl>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Project Message
                </h4>
                <div className="mt-2 rounded-2xl border border-white/10 bg-[#060A18] p-4 text-sm leading-relaxed text-slate-200 whitespace-pre-wrap">
                  {selected.message}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Update Status
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      disabled={busyId === selected.id}
                      onClick={() => handleStatusChange(selected.id, opt.value)}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50 ${
                        selected.status === opt.value
                          ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                          : 'border-white/12 bg-[#0B132B] text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {selected.status === opt.value && <CheckCircle2 className="h-3.5 w-3.5 text-[#38BDF8]" />}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-6 py-4">
              <a
                href={`mailto:${encodeURIComponent(selected.email)}?subject=${encodeURIComponent(
                  `Re: Danova Website Enquiry — ${selected.serviceRequested}`
                )}`}
                onClick={() => {
                  if (selected.status === 'read' || selected.status === 'new') {
                    handleStatusChange(selected.id, 'contacted');
                  }
                }}
                className="danova-gradient-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
              >
                <Mail className="h-4 w-4" />
                Reply via Email
              </a>
              <button
                type="button"
                onClick={() => setDeleting(selected)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </button>
            </div>
          </aside>
        </>
      )}

      <ConfirmModal
        open={Boolean(deleting)}
        title="Delete enquiry?"
        description={`Permanently delete the enquiry from ${deleting?.fullName ?? ''}? This cannot be undone.`}
        confirmLabel="Delete Enquiry"
        busy={busyDelete}
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
