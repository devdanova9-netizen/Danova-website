import { useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Edit3,
  Image as ImageIcon,
  Link2,
  Loader2,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  addExternalMediaAsset,
  deleteMediaAsset,
  replaceMediaAssetMetadata,
  uploadMediaFile,
  validateImageFile,
} from '../../lib/cmsService';
import { STORAGE_BUCKET } from '../../lib/firebase';
import type { MediaAssetRecord, MediaCategory } from '../../types/cms';
import { ConfirmModal, formatFileSize, formatTimestamp } from './AdminUi';

interface AdminMediaTabProps {
  media: MediaAssetRecord[];
  notify: (kind: 'success' | 'error' | 'info', text: string) => void;
}

const CATEGORY_OPTIONS: { value: MediaCategory; label: string }[] = [
  { value: 'project', label: 'Project Cover' },
  { value: 'screenshot', label: 'Screenshot' },
  { value: 'testimonial', label: 'Client Photo / Logo' },
  { value: 'general', label: 'General' },
];

export function AdminMediaTab({ media, notify }: AdminMediaTabProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState<MediaCategory | 'all'>('all');
  const [uploadCategory, setUploadCategory] = useState<MediaCategory>('project');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const [extOpen, setExtOpen] = useState(false);
  const [extTitle, setExtTitle] = useState('');
  const [extUrl, setExtUrl] = useState('');
  const [extAlt, setExtAlt] = useState('');
  const [extCat, setExtCat] = useState<MediaCategory>('project');
  const [savingExt, setSavingExt] = useState(false);

  const [editing, setEditing] = useState<MediaAssetRecord | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAlt, setEditAlt] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [editCat, setEditCat] = useState<MediaCategory>('project');
  const [savingEdit, setSavingEdit] = useState(false);

  const [deleting, setDeleting] = useState<MediaAssetRecord | null>(null);
  const [busyDelete, setBusyDelete] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = media.filter((m) => {
    if (filterCat !== 'all' && m.category !== filterCat) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return m.title.toLowerCase().includes(q) || (m.altText || '').toLowerCase().includes(q);
  });

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadError(null);
    let successCount = 0;
    const errors: string[] = [];
    for (const file of Array.from(files)) {
      const err = validateImageFile(file);
      if (err) {
        const msg = `${file.name}: ${err}`;
        errors.push(msg);
        notify('error', msg);
        continue;
      }
      try {
        await uploadMediaFile(file, uploadCategory);
        successCount += 1;
      } catch (e) {
        const msg =
          e instanceof Error
            ? e.message
            : 'Upload failed. Ensure Firebase Storage is enabled and rules are published.';
        errors.push(`${file.name}: ${msg}`);
        notify('error', `Upload failed (${file.name}): ${msg}`);
      }
    }
    if (errors.length > 0) {
      setUploadError(errors[0]);
    }
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (successCount > 0) {
      notify('success', `Uploaded ${successCount} image${successCount === 1 ? '' : 's'} to Media Library.`);
    }
  };

  const handleAddExternal = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingExt(true);
    try {
      await addExternalMediaAsset({
        title: extTitle,
        url: extUrl,
        altText: extAlt,
        category: extCat,
      });
      notify('success', 'External image saved to Media Library.');
      setExtTitle('');
      setExtUrl('');
      setExtAlt('');
      setExtOpen(false);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not add image URL.');
    } finally {
      setSavingExt(false);
    }
  };

  const openEdit = (asset: MediaAssetRecord) => {
    setEditing(asset);
    setEditTitle(asset.title);
    setEditAlt(asset.altText || '');
    setEditUrl(asset.url);
    setEditCat(asset.category);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSavingEdit(true);
    try {
      await replaceMediaAssetMetadata(editing.id, {
        title: editTitle,
        altText: editAlt,
        category: editCat,
        url: editing.mimeType === 'external' ? editUrl : undefined,
      });
      notify('success', 'Media asset updated.');
      setEditing(null);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not update asset.');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setBusyDelete(true);
    try {
      await deleteMediaAsset(deleting);
      notify('success', `"${deleting.title}" removed from Media Library.`);
      setDeleting(null);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not delete asset.');
    } finally {
      setBusyDelete(false);
    }
  };

  const copyUrl = (asset: MediaAssetRecord) => {
    navigator.clipboard?.writeText(asset.url).catch(() => undefined);
    setCopiedId(asset.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Media Library</h2>
          <p className="mt-1 text-sm text-slate-400">
            Upload images (JPEG, PNG, WebP, GIF · max 5 MB) or save external image links to reuse across projects and testimonials.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setExtOpen((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-[#0B132B] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#38BDF8]/50"
        >
          <Link2 className="h-4 w-4 text-[#38BDF8]" />
          Add Image URL
        </button>
      </div>

      {/* Upload Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
          dragOver
            ? 'border-[#38BDF8] bg-[#38BDF8]/10'
            : 'border-white/15 bg-[#0B132B]/70 hover:border-white/25'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
          {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}
        </div>
        <p className="mt-3 text-sm font-semibold text-white">
          {uploading ? 'Uploading image(s)…' : 'Drag & drop images here, or browse files'}
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Supported: JPEG, PNG, WebP, GIF · Maximum size 5 MB per file
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <select
            value={uploadCategory}
            onChange={(e) => setUploadCategory(e.target.value as MediaCategory)}
            aria-label="Upload category"
            className="rounded-xl border border-white/15 bg-[#060A18] px-3 py-2 text-xs text-white focus:border-[#38BDF8]"
          >
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c.value} value={c.value}>
                Category: {c.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="danova-gradient-btn cursor-pointer rounded-xl px-5 py-2 text-xs font-semibold text-white disabled:opacity-50"
          >
            Choose Images
          </button>
        </div>
      </div>

      {/* Persistent upload error banner */}
      {uploadError && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-500/35 bg-rose-950/35 p-4 text-xs leading-relaxed text-rose-100"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <div className="space-y-1">
                <p className="font-semibold text-white">Image Upload Failed</p>
                <p className="text-rose-100/90">{uploadError}</p>
                <p className="text-rose-200/75">
                  Configured bucket: <span className="font-mono">{STORAGE_BUCKET}</span> · You can
                  also click <strong className="text-white">Add Image URL</strong> above to save
                  hosted image links immediately while Storage is being configured.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setUploadError(null)}
              aria-label="Dismiss upload error"
              className="cursor-pointer text-rose-300 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Add external URL form */}
      {extOpen && (
        <form
          onSubmit={handleAddExternal}
          className="rounded-2xl border border-[#38BDF8]/30 bg-[#0B132B] p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-white">Add External Image URL</h3>
            <button
              type="button"
              onClick={() => setExtOpen(false)}
              className="cursor-pointer text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              value={extTitle}
              onChange={(e) => setExtTitle(e.target.value)}
              placeholder="Image title *"
              className="rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
            />
            <select
              value={extCat}
              onChange={(e) => setExtCat(e.target.value as MediaCategory)}
              className="rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
            >
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              type="url"
              required
              value={extUrl}
              onChange={(e) => setExtUrl(e.target.value)}
              placeholder="https://example.com/image.webp *"
              className="sm:col-span-2 rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
            />
            <input
              type="text"
              value={extAlt}
              onChange={(e) => setExtAlt(e.target.value)}
              placeholder="Alt text (optional)"
              className="sm:col-span-2 rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setExtOpen(false)}
              className="cursor-pointer rounded-xl border border-white/15 px-4 py-2 text-xs text-slate-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingExt}
              className="danova-gradient-btn cursor-pointer rounded-xl px-5 py-2 text-xs font-semibold text-white disabled:opacity-50"
            >
              {savingExt ? 'Saving…' : 'Save Image Link'}
            </button>
          </div>
        </form>
      )}

      {/* Search & filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {[{ value: 'all' as const, label: 'All' }, ...CATEGORY_OPTIONS].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFilterCat(opt.value)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filterCat === opt.value
                  ? 'bg-[#38BDF8] text-slate-950 font-semibold'
                  : 'border border-white/10 bg-[#0B132B] text-slate-300 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search media…"
            className="w-full rounded-xl border border-white/12 bg-[#060A18] py-2 pr-3 pl-9 text-xs text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
          />
        </div>
      </div>

      {/* Media grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0B132B] py-16 text-center">
          <ImageIcon className="mx-auto h-8 w-8 text-slate-500" />
          <p className="mt-3 text-sm font-medium text-slate-300">No media items found</p>
          <p className="mt-1 text-xs text-slate-500">
            Upload an image or add an external URL above to start building your library.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((asset) => (
            <div
              key={asset.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B132B] transition-colors hover:border-[#38BDF8]/35"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#060A18]">
                <img
                  src={asset.url}
                  alt={asset.altText || asset.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-3.5 space-y-2.5">
                <div>
                  <p className="truncate text-sm font-medium text-white">{asset.title}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {formatFileSize(asset.fileSize)} · {formatTimestamp(asset.createdAt)}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] pt-2.5">
                  <button
                    type="button"
                    onClick={() => copyUrl(asset)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/12 px-2.5 py-1 text-[11px] text-slate-200 hover:border-[#38BDF8]/50 hover:text-white"
                  >
                    {copiedId === asset.id ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy URL
                      </>
                    )}
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(asset)}
                      aria-label={`Edit ${asset.title}`}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:border-[#38BDF8]/50 hover:text-white"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleting(asset)}
                      aria-label={`Delete ${asset.title}`}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:border-rose-500/50 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit metadata modal */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#030611]/75 p-4 backdrop-blur-sm"
        >
          <form
            onSubmit={handleSaveEdit}
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0B132B] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-white">Edit Media Details</h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <label className="block text-xs font-medium text-slate-300">
              Title
              <input
                type="text"
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
              />
            </label>
            <label className="block text-xs font-medium text-slate-300">
              Alt text
              <input
                type="text"
                value={editAlt}
                onChange={(e) => setEditAlt(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
              />
            </label>
            <label className="block text-xs font-medium text-slate-300">
              Category
              <select
                value={editCat}
                onChange={(e) => setEditCat(e.target.value as MediaCategory)}
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
            {editing.mimeType === 'external' && (
              <label className="block text-xs font-medium text-slate-300">
                Image URL
                <input
                  type="url"
                  required
                  value={editUrl}
                  onChange={(e) => setEditUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                />
              </label>
            )}
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer rounded-xl border border-white/15 px-4 py-2 text-xs text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="danova-gradient-btn cursor-pointer rounded-xl px-5 py-2 text-xs font-semibold text-white disabled:opacity-50"
              >
                {savingEdit ? 'Saving…' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleting)}
        title="Delete image?"
        description={`Remove "${deleting?.title ?? ''}" from the Media Library? Make sure no published project is still relying on this URL.`}
        confirmLabel="Delete Image"
        busy={busyDelete}
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}

export function MediaPickerModal({
  open,
  media,
  onSelect,
  onClose,
}: {
  open: boolean;
  media: MediaAssetRecord[];
  onSelect: (url: string) => void;
  onClose: () => void;
}) {
  const [search, setSearch] = useState('');
  if (!open) return null;

  const filtered = media.filter((m) =>
    !search.trim() ? true : m.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#030611]/80 p-4 backdrop-blur-sm"
    >
      <div className="flex max-h-[85vh] w-full max-w-3xl flex-col rounded-2xl border border-white/15 bg-[#0B132B] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
          <h3 className="font-display text-lg font-semibold text-white">Pick from Media Library</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close media picker"
            className="cursor-pointer text-slate-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="border-b border-white/[0.08] px-5 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search uploaded images…"
              className="w-full rounded-xl border border-white/12 bg-[#060A18] py-2 pr-3 pl-9 text-xs text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-xs text-slate-400">
              No saved media yet. Upload an image directly in the form or inside the Media Library tab.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-3">
              {filtered.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => {
                    onSelect(asset.url);
                    onClose();
                  }}
                  className="group cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#060A18] text-left transition-all hover:border-[#38BDF8]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={asset.url}
                      alt={asset.altText || asset.title}
                      className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <p className="truncate px-2.5 py-2 text-xs font-medium text-slate-200 group-hover:text-white">
                    {asset.title}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
