import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import type { Timestamp } from 'firebase/firestore';
import type { EnquiryStatus, PublishStatus } from '../../types/cms';

export interface ToastMessage {
  id: number;
  kind: 'success' | 'error' | 'info';
  text: string;
}

export function formatTimestamp(ts: Timestamp | null | undefined): string {
  if (!ts) return 'Just now';
  try {
    const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(String(ts));
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '—';
  }
}

export function formatDateTime(ts: Timestamp | null | undefined): string {
  if (!ts) return 'Just now';
  try {
    const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(String(ts));
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
}

export function formatFileSize(bytes: number): string {
  if (!bytes || bytes <= 0) return 'External URL';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function PublishBadge({ status }: { status: PublishStatus }) {
  return status === 'published' ? (
    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
      Published
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
      Draft
    </span>
  );
}

const ENQUIRY_BADGE_MAP: Record<EnquiryStatus, { label: string; cls: string }> = {
  new: {
    label: 'Unread',
    cls: 'border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#7DD3FC]',
  },
  read: {
    label: 'Read',
    cls: 'border-white/15 bg-white/[0.06] text-slate-200',
  },
  contacted: {
    label: 'Contacted',
    cls: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-300',
  },
  completed: {
    label: 'Completed',
    cls: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  },
  archived: {
    label: 'Archived',
    cls: 'border-slate-500/30 bg-slate-500/10 text-slate-400',
  },
};

export function EnquiryBadge({ status }: { status: EnquiryStatus }) {
  const cfg = ENQUIRY_BADGE_MAP[status] || ENQUIRY_BADGE_MAP.read;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${cfg.cls}`}
    >
      {cfg.label}
    </span>
  );
}

export function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: ToastMessage[];
  onDismiss: (id: number) => void;
}) {
  if (toasts.length === 0) return null;
  return (
    <div
      aria-live="polite"
      className="fixed right-4 bottom-4 z-[90] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      {toasts.map((t) => {
        const isErr = t.kind === 'error';
        const isInfo = t.kind === 'info';
        return (
          <div
            key={t.id}
            className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs shadow-2xl backdrop-blur-md ${
              isErr
                ? 'border-rose-500/40 bg-[#1B0C14]/95 text-rose-100'
                : isInfo
                  ? 'border-sky-400/35 bg-[#0B132B]/95 text-sky-100'
                  : 'border-emerald-500/35 bg-[#081A18]/95 text-emerald-100'
            }`}
          >
            {isErr ? (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            ) : isInfo ? (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            )}
            <p className="flex-1 leading-relaxed">{t.text}</p>
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              aria-label="Dismiss notification"
              className="cursor-pointer text-slate-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = 'Delete',
  busy = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#030611]/75 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0B132B] p-6 shadow-2xl">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h3 id="confirm-modal-title" className="font-display text-lg font-semibold text-white">
              {title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{description}</p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={onCancel}
            className="cursor-pointer rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 hover:border-white/30 hover:text-white disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className="cursor-pointer rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-50"
          >
            {busy ? 'Processing…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
