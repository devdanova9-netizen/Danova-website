import { useEffect, useRef, useState } from 'react';
import {
  Edit3,
  Eye,
  Image as ImageIcon,
  Loader2,
  MessageSquareQuote,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  deleteCmsTestimonial,
  saveCmsTestimonial,
  toggleCmsTestimonialStatus,
  uploadMediaFile,
  validateImageFile,
} from '../../lib/cmsService';
import type {
  CmsTestimonialInput,
  CmsTestimonialRecord,
  MediaAssetRecord,
  PublishStatus,
} from '../../types/cms';
import { MediaPickerModal } from './AdminMediaTab';
import { ConfirmModal, PublishBadge } from './AdminUi';

interface AdminTestimonialsTabProps {
  testimonials: CmsTestimonialRecord[];
  media: MediaAssetRecord[];
  openCreateNonce: number;
  notify: (kind: 'success' | 'error' | 'info', text: string) => void;
}

const EMPTY_FORM: CmsTestimonialInput = {
  clientName: '',
  role: '',
  company: '',
  country: '',
  city: '',
  message: '',
  highlightPhrase: '',
  photoUrl: '',
  associatedProject: '',
  platformOrDeliverable: '',
  dateReceived: '',
  layoutVariant: 'standard',
  status: 'draft',
};

export function AdminTestimonialsTab({
  testimonials,
  media,
  openCreateNonce,
  notify,
}: AdminTestimonialsTabProps) {
  const [editorOpen, setEditorOpen] = useState(false);
  const [form, setForm] = useState<CmsTestimonialInput>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<CmsTestimonialInput | null>(null);
  const [deleting, setDeleting] = useState<CmsTestimonialRecord | null>(null);
  const [busyDelete, setBusyDelete] = useState(false);

  const photoFileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (openCreateNonce > 0) {
      setForm({ ...EMPTY_FORM });
      setEditorOpen(true);
    }
  }, [openCreateNonce]);

  const openEdit = (rec: CmsTestimonialRecord) => {
    setForm({
      id: rec.id,
      clientName: rec.clientName,
      role: rec.role || '',
      company: rec.company || '',
      country: rec.country || '',
      city: rec.city || '',
      message: rec.message,
      highlightPhrase: rec.highlightPhrase || '',
      photoUrl: rec.photoUrl || '',
      associatedProject: rec.associatedProject || '',
      platformOrDeliverable: rec.platformOrDeliverable || '',
      dateReceived: rec.dateReceived || '',
      layoutVariant: rec.layoutVariant || 'standard',
      status: rec.status,
    });
    setEditorOpen(true);
  };

  const handlePhotoUpload = async (file: File | undefined) => {
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      notify('error', err);
      return;
    }
    setUploadingPhoto(true);
    try {
      const asset = await uploadMediaFile(file, 'testimonial', form.clientName || file.name);
      setForm((prev) => ({ ...prev, photoUrl: asset.url }));
      notify('success', 'Client photo uploaded.');
    } catch (e) {
      notify('error', e instanceof Error ? e.message : 'Upload failed.');
    } finally {
      setUploadingPhoto(false);
      if (photoFileRef.current) photoFileRef.current.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent, overrideStatus?: PublishStatus) => {
    e.preventDefault();
    setSaving(true);
    try {
      const next = overrideStatus ? { ...form, status: overrideStatus } : form;
      await saveCmsTestimonial(next);
      notify(
        'success',
        next.status === 'published'
          ? `Testimonial from "${next.clientName}" published.`
          : `Testimonial from "${next.clientName}" saved as draft.`
      );
      setEditorOpen(false);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not save testimonial.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (rec: CmsTestimonialRecord) => {
    const next: PublishStatus = rec.status === 'published' ? 'draft' : 'published';
    try {
      await toggleCmsTestimonialStatus(rec.id, next);
      notify('success', `Testimonial marked as ${next}.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not update testimonial.');
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setBusyDelete(true);
    try {
      await deleteCmsTestimonial(deleting.id);
      notify('success', `Deleted testimonial from "${deleting.clientName}".`);
      setDeleting(null);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not delete testimonial.');
    } finally {
      setBusyDelete(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Testimonials Management</h2>
          <p className="mt-1 text-sm text-slate-400">
            Publish genuine feedback received from clients. Published reviews display cleanly without fabricated ratings.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm({ ...EMPTY_FORM });
            setEditorOpen(true);
          }}
          className="danova-gradient-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          Add Testimonial
        </button>
      </div>

      {testimonials.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0B132B] py-16 text-center">
          <MessageSquareQuote className="mx-auto h-8 w-8 text-slate-500" />
          <p className="mt-3 text-sm font-medium text-slate-300">No CMS testimonials yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Add genuine client feedback here to display it alongside your public testimonials section.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B132B] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                  <PublishBadge status={t.status} />
                  <span className="font-mono text-[11px] text-slate-400">
                    {t.dateReceived || t.country || 'Client Review'}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-200 italic">“{t.message}”</p>
                {t.highlightPhrase && (
                  <p className="mt-2 text-xs text-[#38BDF8]">Highlight: “{t.highlightPhrase}”</p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  {t.photoUrl ? (
                    <img
                      src={t.photoUrl}
                      alt={t.clientName}
                      className="h-9 w-9 shrink-0 rounded-full object-cover border border-white/15"
                    />
                  ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-xs font-bold text-[#38BDF8]">
                      {t.clientName
                        .split(/\s+/)
                        .map((s) => s[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{t.clientName}</p>
                    <p className="truncate text-xs text-slate-400">
                      {[t.role, t.company].filter(Boolean).join(' · ') || 'Client'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleToggle(t)}
                    className="cursor-pointer rounded-lg border border-white/12 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 hover:border-[#38BDF8]/50 hover:text-white"
                  >
                    {t.status === 'published' ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(t)}
                    aria-label={`Edit ${t.clientName}`}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:border-[#38BDF8]/50 hover:text-white"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleting(t)}
                    aria-label={`Delete ${t.clientName}`}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:border-rose-500/50 hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Editor Modal */}
      {editorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[72] flex items-center justify-center overflow-y-auto bg-[#030611]/80 p-4 backdrop-blur-sm"
        >
          <form
            onSubmit={(e) => handleSave(e)}
            className="my-auto flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#080D20] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <h3 className="font-display text-lg font-bold text-white">
                {form.id ? 'Edit Testimonial' : 'Add Genuine Client Testimonial'}
              </h3>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="cursor-pointer text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-slate-300">
                  Client name *
                  <input
                    type="text"
                    required
                    value={form.clientName}
                    onChange={(e) => setForm((p) => ({ ...p, clientName: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
                <label className="block text-xs font-medium text-slate-300">
                  Role / position (optional)
                  <input
                    type="text"
                    value={form.role}
                    onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                    placeholder="e.g. Founder"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
                <label className="block text-xs font-medium text-slate-300">
                  Business / company (optional)
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
                <label className="block text-xs font-medium text-slate-300">
                  Country (optional)
                  <input
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                    placeholder="e.g. United Kingdom"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
                <label className="block text-xs font-medium text-slate-300">
                  City (optional)
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
                <label className="block text-xs font-medium text-slate-300">
                  Date received (optional)
                  <input
                    type="date"
                    value={form.dateReceived}
                    onChange={(e) => setForm((p) => ({ ...p, dateReceived: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
                <label className="block text-xs font-medium text-slate-300">
                  Associated project (optional)
                  <input
                    type="text"
                    value={form.associatedProject}
                    onChange={(e) => setForm((p) => ({ ...p, associatedProject: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
                <label className="block text-xs font-medium text-slate-300">
                  Platform / deliverable (optional)
                  <input
                    type="text"
                    value={form.platformOrDeliverable}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, platformOrDeliverable: e.target.value }))
                    }
                    placeholder="e.g. Shopify Store"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
              </div>

              <label className="block text-xs font-medium text-slate-300">
                Testimonial message *
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Enter the client's genuine feedback verbatim."
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                />
              </label>

              <label className="block text-xs font-medium text-slate-300">
                Key highlight phrase (optional)
                <input
                  type="text"
                  value={form.highlightPhrase}
                  onChange={(e) => setForm((p) => ({ ...p, highlightPhrase: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                />
              </label>

              {/* Client photo or logo */}
              <div className="rounded-xl border border-white/10 bg-[#0B132B] p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-white">Client Photo or Logo (optional)</p>
                  <div className="flex gap-2">
                    <input
                      ref={photoFileRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={(e) => handlePhotoUpload(e.target.files?.[0])}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingPhoto}
                      onClick={() => photoFileRef.current?.click()}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] text-white hover:border-[#38BDF8]/50 disabled:opacity-50"
                    >
                      {uploadingPhoto ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Upload className="h-3 w-3 text-[#38BDF8]" />
                      )}
                      Upload
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerOpen(true)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] text-white hover:border-[#38BDF8]/50"
                    >
                      <ImageIcon className="h-3 w-3 text-[#38BDF8]" />
                      Library
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  value={form.photoUrl}
                  onChange={(e) => setForm((p) => ({ ...p, photoUrl: e.target.value }))}
                  placeholder="https://... (optional)"
                  className="w-full rounded-xl border border-white/12 bg-[#060A18] px-3 py-2 text-xs text-white focus:border-[#38BDF8]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-xs text-slate-300">
                  Card style:
                  <select
                    value={form.layoutVariant}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        layoutVariant: e.target.value as 'featured' | 'standard',
                      }))
                    }
                    className="rounded-lg border border-white/15 bg-[#060A18] px-3 py-1.5 text-xs text-white"
                  >
                    <option value="standard">Standard</option>
                    <option value="featured">Featured Highlight</option>
                  </select>
                </label>

                <label className="flex items-center gap-2 text-xs text-slate-300">
                  Status:
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, status: e.target.value as PublishStatus }))
                    }
                    className="rounded-lg border border-white/15 bg-[#060A18] px-3 py-1.5 text-xs text-white"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-6 py-4">
              <button
                type="button"
                onClick={() => setPreviewItem(form)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-[#38BDF8]/50"
              >
                <Eye className="h-4 w-4 text-[#38BDF8]" />
                Preview
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={(e) => handleSave(e, 'draft')}
                  className="cursor-pointer rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2.5 text-xs font-semibold text-amber-200 hover:bg-amber-400/20 disabled:opacity-50"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={(e) => handleSave(e, 'published')}
                  className="danova-gradient-btn cursor-pointer rounded-xl px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
                >
                  {saving ? 'Saving…' : 'Publish Review'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Preview Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#030611]/85 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-sky-400/30 bg-[#0B132B] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
              <span className="text-xs font-semibold text-[#38BDF8]">Client Review Preview</span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="cursor-pointer text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <MessageSquareQuote className="h-6 w-6 text-sky-400/40" />
            <p className="mt-2 text-sm leading-relaxed text-slate-200 italic">
              “{previewItem.message || 'Client feedback preview...'}”
            </p>
            {previewItem.highlightPhrase && (
              <div className="mt-3 rounded-lg border border-sky-400/15 bg-sky-500/[0.04] p-2.5 text-xs text-slate-300">
                <span className="font-semibold text-[#38BDF8]">Highlight: </span>“
                {previewItem.highlightPhrase}”
              </div>
            )}
            <div className="mt-5 flex items-center gap-3 border-t border-white/[0.08] pt-4">
              {previewItem.photoUrl ? (
                <img
                  src={previewItem.photoUrl}
                  alt={previewItem.clientName}
                  className="h-10 w-10 rounded-full object-cover border border-white/15"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 text-xs font-bold text-white">
                  {(previewItem.clientName || 'CL')
                    .split(/\s+/)
                    .map((s) => s[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-white">
                  {previewItem.clientName || 'Client Name'}
                </p>
                <p className="text-xs text-slate-400">
                  {[previewItem.role, previewItem.company, previewItem.country]
                    .filter(Boolean)
                    .join(' · ') || 'Client'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <MediaPickerModal
        open={pickerOpen}
        media={media}
        onSelect={(url) => setForm((p) => ({ ...p, photoUrl: url }))}
        onClose={() => setPickerOpen(false)}
      />

      <ConfirmModal
        open={Boolean(deleting)}
        title="Delete testimonial?"
        description={`Permanently delete the testimonial from "${deleting?.clientName ?? ''}"?`}
        confirmLabel="Delete Review"
        busy={busyDelete}
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
