import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Eye,
  Image as ImageIcon,
  Loader2,
  MessageSquareQuote,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  deleteCmsTestimonial,
  getClientInitials,
  isValidRating,
  resolveTestimonialRegion,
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
  TestimonialRating,
  TestimonialRegion,
} from '../../types/cms';
import {
  StarRatingRow,
  TestimonialCardView,
  type NormalizedTestimonial,
} from '../TestimonialsSection';
import { MediaPickerModal } from './AdminMediaTab';
import { ConfirmModal, PublishBadge } from './AdminUi';

interface AdminTestimonialsTabProps {
  testimonials: CmsTestimonialRecord[];
  media: MediaAssetRecord[];
  openCreateNonce: number;
  notify: (kind: 'success' | 'error' | 'info', text: string) => void;
}

const REGION_OPTIONS: TestimonialRegion[] = [
  'United States',
  'United Kingdom',
  'Canada',
  'Nigeria',
  'Other',
];

const RATING_LABELS: Record<TestimonialRating, string> = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

const EMPTY_FORM: CmsTestimonialInput = {
  clientName: '',
  initials: '',
  role: '',
  company: '',
  country: '',
  region: 'United States',
  city: '',
  rating: null,
  isVerified: false,
  message: '',
  highlightPhrase: '',
  photoUrl: '',
  associatedProject: '',
  platformOrDeliverable: '',
  dateReceived: '',
  layoutVariant: 'standard',
  status: 'draft',
};

function toPreviewTestimonial(input: CmsTestimonialInput): NormalizedTestimonial {
  return {
    id: input.id || 'preview',
    clientName: input.clientName.trim() || 'Client Full Name',
    initials: getClientInitials(input.clientName || 'Client', input.initials),
    photoUrl: input.photoUrl.trim() || undefined,
    role: input.role.trim() || undefined,
    company: input.company.trim() || undefined,
    country: input.country.trim() || undefined,
    region: input.region,
    city: input.city.trim() || undefined,
    rating: input.rating,
    isVerified: input.isVerified,
    message:
      input.message.trim() ||
      'Preview how this genuine client testimonial will appear on the live Danova website.',
    highlightPhrase: input.highlightPhrase.trim() || undefined,
    associatedProject: input.associatedProject.trim() || undefined,
    platformOrDeliverable: input.platformOrDeliverable.trim() || undefined,
    dateReceived: input.dateReceived || undefined,
    layoutVariant: input.layoutVariant,
  };
}

export function AdminTestimonialsTab({
  testimonials,
  media,
  openCreateNonce,
  notify,
}: AdminTestimonialsTabProps) {
  const [editorOpen, setEditorOpen] = useState(false);
  const [form, setForm] = useState<CmsTestimonialInput>(EMPTY_FORM);
  const [regionManuallySet, setRegionManuallySet] = useState(false);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);

  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<CmsTestimonialInput | null>(null);
  const [deleting, setDeleting] = useState<CmsTestimonialRecord | null>(null);
  const [busyDelete, setBusyDelete] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState<'All' | TestimonialRegion>('All');
  const [ratingFilter, setRatingFilter] = useState<'All' | 'unrated' | `${TestimonialRating}`>('All');

  const photoFileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (openCreateNonce > 0) {
      setForm({ ...EMPTY_FORM });
      setRegionManuallySet(false);
      setHoverRating(0);
      setFormError(null);
      setEditorOpen(true);
    }
  }, [openCreateNonce]);

  const openCreate = () => {
    setForm({ ...EMPTY_FORM });
    setRegionManuallySet(false);
    setHoverRating(0);
    setFormError(null);
    setEditorOpen(true);
  };

  const openEdit = (rec: CmsTestimonialRecord) => {
    const resolvedRegion = resolveTestimonialRegion(rec.region, rec.country);
    setForm({
      id: rec.id,
      clientName: rec.clientName,
      initials: rec.initials || '',
      role: rec.role || '',
      company: rec.company || '',
      country: rec.country || '',
      region: resolvedRegion,
      city: rec.city || '',
      rating: isValidRating(rec.rating) ? rec.rating : null,
      isVerified: Boolean(rec.isVerified),
      message: rec.message,
      highlightPhrase: rec.highlightPhrase || '',
      photoUrl: rec.photoUrl || '',
      associatedProject: rec.associatedProject || '',
      platformOrDeliverable: rec.platformOrDeliverable || '',
      dateReceived: rec.dateReceived || '',
      layoutVariant: rec.layoutVariant || 'standard',
      status: rec.status,
    });
    setRegionManuallySet(true);
    setHoverRating(0);
    setFormError(null);
    setEditorOpen(true);
  };

  const stats = useMemo(() => {
    const published = testimonials.filter((t) => t.status === 'published');
    const drafts = testimonials.filter((t) => t.status === 'draft');
    const rated = testimonials.filter((t) => isValidRating(t.rating));
    const avg =
      rated.length > 0
        ? rated.reduce((sum, t) => sum + (t.rating as number), 0) / rated.length
        : null;
    return {
      total: testimonials.length,
      published: published.length,
      drafts: drafts.length,
      avg,
      ratedCount: rated.length,
    };
  }, [testimonials]);

  const filteredTestimonials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return testimonials.filter((t) => {
      if (q) {
        const hay = `${t.clientName} ${t.role || ''} ${t.company || ''} ${t.country || ''} ${
          t.associatedProject || ''
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (countryFilter !== 'All') {
        const resolved = resolveTestimonialRegion(t.region, t.country);
        if (resolved !== countryFilter) return false;
      }
      if (ratingFilter !== 'All') {
        if (ratingFilter === 'unrated') {
          if (isValidRating(t.rating)) return false;
        } else {
          if (t.rating !== Number(ratingFilter)) return false;
        }
      }
      return true;
    });
  }, [testimonials, searchQuery, countryFilter, ratingFilter]);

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

  const handleCountryChange = (value: string) => {
    setForm((prev) => {
      const next: CmsTestimonialInput = { ...prev, country: value };
      if (!regionManuallySet && value.trim().length >= 2) {
        const inferred = resolveTestimonialRegion(undefined, value);
        if (inferred !== 'Other' || value.trim().length >= 4) {
          next.region = inferred;
        }
      }
      return next;
    });
  };

  const handleSave = async (e: React.FormEvent, overrideStatus?: PublishStatus) => {
    e.preventDefault();
    if (savingRef.current) return;

    const next: CmsTestimonialInput = overrideStatus ? { ...form, status: overrideStatus } : form;
    const cleanName = next.clientName.trim();
    const cleanMessage = next.message.trim();
    const cleanCountry = next.country.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter the client full name (at least 2 characters).');
      return;
    }
    if (cleanMessage.length < 10) {
      setFormError('Please enter the full client testimonial (at least 10 characters).');
      return;
    }
    if (next.status === 'published') {
      if (!cleanCountry) {
        setFormError('Please enter the client country before publishing.');
        return;
      }
      if (!isValidRating(next.rating)) {
        setFormError('Please select a genuine star rating (1 to 5 stars) before publishing.');
        return;
      }
    }

    // Prevent accidental duplicate submission when adding a new review.
    if (!next.id) {
      const normName = cleanName.toLowerCase();
      const normMsgPrefix = cleanMessage.toLowerCase().slice(0, 80);
      const duplicate = testimonials.find(
        (existing) =>
          existing.clientName.trim().toLowerCase() === normName &&
          existing.message.trim().toLowerCase().slice(0, 80) === normMsgPrefix
      );
      if (duplicate) {
        setFormError(
          `A matching review from "${duplicate.clientName}" already exists. Edit the existing record instead of creating a duplicate.`
        );
        return;
      }
    }

    setFormError(null);
    savingRef.current = true;
    setSaving(true);
    try {
      await saveCmsTestimonial(next);
      notify(
        'success',
        next.id
          ? `Updated testimonial from "${cleanName}".`
          : next.status === 'published'
            ? `Testimonial from "${cleanName}" published (${next.rating?.toFixed(1)}★).`
            : `Testimonial from "${cleanName}" saved as draft.`
      );
      setEditorOpen(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not save testimonial.';
      setFormError(msg);
      notify('error', msg);
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  const handleToggle = async (rec: CmsTestimonialRecord) => {
    const next: PublishStatus = rec.status === 'published' ? 'draft' : 'published';
    if (next === 'published' && (!isValidRating(rec.rating) || !(rec.country || '').trim())) {
      notify(
        'info',
        'Please open Edit to confirm the client country and genuine 1–5 star rating before publishing.'
      );
      openEdit(rec);
      return;
    }
    try {
      await toggleCmsTestimonialStatus(rec.id, next);
      notify(
        'success',
        next === 'published'
          ? `Published review from "${rec.clientName}".`
          : `Moved review from "${rec.clientName}" to drafts.`
      );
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

  const activeStarDisplay = hoverRating || form.rating || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Testimonials Management</h2>
          <p className="mt-1 text-sm text-slate-400">
            Add, rate, verify, preview, and publish genuine client reviews. Published reviews appear automatically on the website using the unified Danova card design.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="danova-gradient-btn inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          Add Testimonial
        </button>
      </div>

      {/* Live CMS Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#0B132B] p-4">
          <p className="text-[11px] font-medium text-slate-400">CMS Reviews</p>
          <p className="mt-1 font-display text-2xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="rounded-2xl border border-emerald-500/20 bg-[#0B132B] p-4">
          <p className="text-[11px] font-medium text-slate-400">Published</p>
          <p className="mt-1 font-display text-2xl font-bold text-emerald-400">{stats.published}</p>
        </div>
        <div className="rounded-2xl border border-amber-400/20 bg-[#0B132B] p-4">
          <p className="text-[11px] font-medium text-slate-400">Drafts</p>
          <p className="mt-1 font-display text-2xl font-bold text-amber-300">{stats.drafts}</p>
        </div>
        <div className="rounded-2xl border border-sky-400/20 bg-[#0B132B] p-4">
          <p className="text-[11px] font-medium text-slate-400">CMS Avg Rating</p>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums text-white">
            {stats.avg !== null ? `${stats.avg.toFixed(1)}★` : '—'}
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0B132B] p-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by client name, role, company, or project…"
            className="w-full rounded-xl border border-white/12 bg-[#060A18] py-2 pr-3 pl-10 text-xs text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Filter testimonials by region"
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value as 'All' | TestimonialRegion)}
            className="rounded-xl border border-white/12 bg-[#060A18] px-3 py-2 text-xs text-white focus:border-[#38BDF8]"
          >
            <option value="All">All Regions</option>
            {REGION_OPTIONS.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter testimonials by star rating"
            value={ratingFilter}
            onChange={(e) =>
              setRatingFilter(e.target.value as 'All' | 'unrated' | `${TestimonialRating}`)
            }
            className="rounded-xl border border-white/12 bg-[#060A18] px-3 py-2 text-xs text-white focus:border-[#38BDF8]"
          >
            <option value="All">All Ratings</option>
            <option value="5">5 Stars (5.0)</option>
            <option value="4">4 Stars (4.0)</option>
            <option value="3">3 Stars (3.0)</option>
            <option value="2">2 Stars (2.0)</option>
            <option value="1">1 Star (1.0)</option>
            <option value="unrated">Unrated</option>
          </select>
        </div>
      </div>

      {/* Reviews Grid */}
      {testimonials.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0B132B] py-16 text-center">
          <MessageSquareQuote className="mx-auto h-8 w-8 text-slate-500" />
          <p className="mt-3 text-sm font-medium text-slate-300">No CMS testimonials yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Click “Add Testimonial” to submit a genuine client review with its real star rating and verification status.
          </p>
        </div>
      ) : filteredTestimonials.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0B132B] py-12 text-center">
          <p className="text-sm font-medium text-slate-300">No matching testimonials</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCountryFilter('All');
              setRatingFilter('All');
            }}
            className="mt-3 cursor-pointer text-xs font-semibold text-[#38BDF8] hover:underline"
          >
            Clear search &amp; filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredTestimonials.map((t) => {
            const resolvedRegion = resolveTestimonialRegion(t.region, t.country);
            return (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B132B] p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <PublishBadge status={t.status} />
                      {t.isVerified && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {isValidRating(t.rating) ? (
                        <StarRatingRow rating={t.rating} size="sm" showNumeric />
                      ) : (
                        <span className="text-[11px] text-slate-500">Unrated</span>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 break-words text-sm leading-relaxed text-slate-200 italic">
                    “{t.message}”
                  </p>
                  {t.highlightPhrase && (
                    <p className="mt-2 text-xs text-[#38BDF8]">Highlight: “{t.highlightPhrase}”</p>
                  )}
                  <p className="mt-2 font-mono text-[11px] text-slate-400">
                    {[t.country, t.city, resolvedRegion !== t.country ? resolvedRegion : '', t.dateReceived]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <div className="flex min-w-0 items-center gap-2.5">
                    {t.photoUrl ? (
                      <img
                        src={t.photoUrl}
                        alt={t.clientName}
                        referrerPolicy="no-referrer"
                        className="h-9 w-9 shrink-0 rounded-full border border-white/15 object-cover"
                      />
                    ) : (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-xs font-bold text-[#38BDF8]">
                        {getClientInitials(t.clientName, t.initials)}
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
                      onClick={() =>
                        setPreviewItem({
                          id: t.id,
                          clientName: t.clientName,
                          initials: t.initials || '',
                          role: t.role || '',
                          company: t.company || '',
                          country: t.country || '',
                          region: resolvedRegion,
                          city: t.city || '',
                          rating: isValidRating(t.rating) ? t.rating : null,
                          isVerified: Boolean(t.isVerified),
                          message: t.message,
                          highlightPhrase: t.highlightPhrase || '',
                          photoUrl: t.photoUrl || '',
                          associatedProject: t.associatedProject || '',
                          platformOrDeliverable: t.platformOrDeliverable || '',
                          dateReceived: t.dateReceived || '',
                          layoutVariant: t.layoutVariant || 'standard',
                          status: t.status,
                        })
                      }
                      aria-label={`Preview ${t.clientName}`}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:border-[#38BDF8]/50 hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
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
            );
          })}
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
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {form.id ? 'Edit Testimonial' : 'Add Genuine Client Testimonial'}
                </h3>
                <p className="text-[11px] text-slate-400">
                  {form.id
                    ? 'Updates the existing review card in place without creating duplicates.'
                    : 'Select the actual rating and only verify genuine client feedback.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close testimonial form"
                className="cursor-pointer text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/35 bg-rose-950/40 px-4 py-3 text-xs text-rose-100"
                >
                  {formError}
                </div>
              )}

              {/* Interactive 5-Star Rating Selector */}
              <div className="rounded-2xl border border-sky-400/20 bg-[#0B132B] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Star Rating <span className="text-rose-400">*</span>
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Choose the genuine rating received (1.0 – 5.0). Required before publishing.
                    </p>
                  </div>
                  <div className="font-display text-sm font-bold tabular-nums text-white">
                    {form.rating ? (
                      <span>
                        {form.rating.toFixed(1)} / 5.0{' '}
                        <span className="text-xs font-normal text-amber-300">
                          · {RATING_LABELS[form.rating]}
                        </span>
                      </span>
                    ) : (
                      <span className="text-xs font-normal text-amber-300">Select rating</span>
                    )}
                  </div>
                </div>

                <div
                  className="mt-3 flex flex-wrap items-center gap-2"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {([1, 2, 3, 4, 5] as TestimonialRating[]).map((value) => {
                    const filled = value <= activeStarDisplay;
                    const selected = form.rating === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onMouseEnter={() => setHoverRating(value)}
                        onClick={() => {
                          setForm((p) => ({ ...p, rating: value }));
                          setFormError(null);
                        }}
                        aria-label={`Set rating to ${value.toFixed(1)} out of 5 stars`}
                        aria-pressed={selected}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                          selected
                            ? 'border-amber-400/60 bg-amber-400/15 text-amber-200 shadow-sm'
                            : filled
                              ? 'border-amber-400/35 bg-amber-400/10 text-amber-200'
                              : 'border-white/10 bg-[#060A18] text-slate-400 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <Star
                          className={`h-4 w-4 ${
                            filled ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-slate-600'
                          }`}
                        />
                        <span className="tabular-nums">{value.toFixed(1)}</span>
                      </button>
                    );
                  })}
                  {form.rating !== null && (
                    <button
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, rating: null }))}
                      className="ml-auto cursor-pointer text-[11px] text-slate-400 hover:text-white"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Client Details */}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-slate-300">
                  Client Full Name <span className="text-rose-400">*</span>
                  <input
                    type="text"
                    required
                    value={form.clientName}
                    onChange={(e) => setForm((p) => ({ ...p, clientName: e.target.value }))}
                    placeholder="e.g. Jordan Patel"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                  />
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Client Initials (optional)
                  <input
                    type="text"
                    maxLength={4}
                    value={form.initials}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        initials: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''),
                      }))
                    }
                    placeholder={`Auto: ${getClientInitials(form.clientName)}`}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm uppercase text-white placeholder:normal-case placeholder:text-slate-500 focus:border-[#38BDF8]"
                  />
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Client Country <span className="text-rose-400">*</span>
                  <input
                    type="text"
                    value={form.country}
                    onChange={(e) => handleCountryChange(e.target.value)}
                    placeholder="e.g. United Kingdom"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                  />
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Client City or Location (optional)
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                    placeholder="e.g. London"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                  />
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Client Region
                  <select
                    value={form.region}
                    onChange={(e) => {
                      setRegionManuallySet(true);
                      setForm((p) => ({ ...p, region: e.target.value as TestimonialRegion }));
                    }}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  >
                    {REGION_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Client Professional Role (optional)
                  <input
                    type="text"
                    value={form.role}
                    onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                    placeholder="e.g. Founder & CEO"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                  />
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Company or Business Name (optional)
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                    placeholder="e.g. Northstar Analytics"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                  />
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Review Date (optional)
                  <input
                    type="date"
                    value={form.dateReceived}
                    onChange={(e) => setForm((p) => ({ ...p, dateReceived: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Related Project (optional)
                  <input
                    type="text"
                    value={form.associatedProject}
                    onChange={(e) => setForm((p) => ({ ...p, associatedProject: e.target.value }))}
                    placeholder="e.g. SaaS Website Redesign"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                  />
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Platform or Service (optional)
                  <input
                    type="text"
                    value={form.platformOrDeliverable}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, platformOrDeliverable: e.target.value }))
                    }
                    placeholder="e.g. Shopify Store / WordPress"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                  />
                </label>
              </div>

              <label className="block text-xs font-medium text-slate-300">
                Full Client Testimonial <span className="text-rose-400">*</span>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Enter the client's genuine feedback verbatim."
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                />
              </label>

              <label className="block text-xs font-medium text-slate-300">
                Key Highlight (optional)
                <input
                  type="text"
                  value={form.highlightPhrase}
                  onChange={(e) => setForm((p) => ({ ...p, highlightPhrase: e.target.value }))}
                  placeholder="A concise takeaway quote highlighted inside the card"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                />
              </label>

              {/* Client profile image */}
              <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#0B132B] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-white">
                    Client Profile Image or Logo (optional)
                  </p>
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
                  placeholder="https://... (leave blank to display initials badge)"
                  className="w-full rounded-xl border border-white/12 bg-[#060A18] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                />
              </div>

              {/* Verification Status */}
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4">
                <input
                  type="checkbox"
                  checked={form.isVerified}
                  onChange={(e) => setForm((p) => ({ ...p, isVerified: e.target.checked }))}
                  className="mt-0.5 h-4 w-4 rounded border-white/25 bg-[#060A18] accent-emerald-500"
                />
                <div className="text-xs leading-relaxed">
                  <span className="font-semibold text-white">Verified Client Review</span>
                  <p className="text-slate-400">
                    Only check this box if you have genuinely verified this client and received
                    permission to publish their review. Unchecked reviews will not display the
                    Verified Client badge.
                  </p>
                </div>
              </label>

              {/* Card Style & Publication Status */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-xs text-slate-300">
                  Card accent:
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
                  Publication status:
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, status: e.target.value as PublishStatus }))
                    }
                    className="rounded-lg border border-white/15 bg-[#060A18] px-3 py-1.5 text-xs text-white"
                  >
                    <option value="draft">Draft (hidden from public)</option>
                    <option value="published">Published (live on website)</option>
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
                Preview Card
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
                  {saving ? 'Saving…' : form.id ? 'Update & Publish' : 'Publish Review'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Exact Public Card Preview Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#030611]/85 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-semibold text-[#38BDF8]">
                Live Public Card Preview ({previewItem.status === 'published' ? 'Published' : 'Draft'})
              </span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close preview"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-[#0B132B] px-2.5 py-1 text-xs text-slate-300 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                Close
              </button>
            </div>
            <TestimonialCardView item={toPreviewTestimonial(previewItem)} />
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
