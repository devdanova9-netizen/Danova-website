import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Edit3,
  ExternalLink,
  Eye,
  Image as ImageIcon,
  Loader2,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ALL_PROJECTS } from '../../data/projects';
import {
  deleteCmsProject,
  isSafeUrl,
  saveCmsProject,
  slugify,
  toggleCmsProjectField,
  uploadMediaFile,
  validateImageFile,
} from '../../lib/cmsService';
import type { PortfolioProject, ProjectCategory } from '../../types';
import {
  CATEGORY_LABELS,
  type CmsProjectInput,
  type CmsProjectRecord,
  type MediaAssetRecord,
  type PublishStatus,
} from '../../types/cms';
import { MediaPickerModal } from './AdminMediaTab';
import { ConfirmModal, PublishBadge } from './AdminUi';

interface AdminProjectsTabProps {
  cmsProjects: CmsProjectRecord[];
  media: MediaAssetRecord[];
  openCreateNonce: number;
  notify: (kind: 'success' | 'error' | 'info', text: string) => void;
}

const EMPTY_FORM: CmsProjectInput = {
  slug: '',
  name: '',
  category: 'saas',
  industry: '',
  designDirection: 'Modern Editorial',
  typographyStyle: 'Clean Sans-Serif',
  shortDescription: '',
  image: '',
  screenshots: [],
  liveUrl: '',
  platformUsed: '',
  projectType: 'Website Design',
  completionDate: '',
  featured: false,
  status: 'draft',
  isBuiltInOverride: false,
};

const PLATFORM_SUGGESTIONS = [
  'Wix',
  'WordPress',
  'Shopify',
  'Zoho',
  'GoDaddy',
  'Lovable AI',
  'Custom Design Concept',
];

type UnifiedItem = {
  key: string;
  source: 'cms' | 'builtin';
  slug: string;
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  industry: string;
  shortDescription: string;
  image: string;
  status: PublishStatus;
  featured: boolean;
  hasOverride: boolean;
  cmsRecord?: CmsProjectRecord;
  builtIn?: PortfolioProject;
};

export function AdminProjectsTab({
  cmsProjects,
  media,
  openCreateNonce,
  notify,
}: AdminProjectsTabProps) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<ProjectCategory | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft' | 'cms-only'>('all');

  const [editorOpen, setEditorOpen] = useState(false);
  const [form, setForm] = useState<CmsProjectInput>(EMPTY_FORM);
  const [screenshotInput, setScreenshotInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingShot, setUploadingShot] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<'cover' | 'screenshot' | null>(null);

  const [previewItem, setPreviewItem] = useState<CmsProjectInput | null>(null);
  const [deleting, setDeleting] = useState<CmsProjectRecord | null>(null);
  const [busyDelete, setBusyDelete] = useState(false);

  const coverFileRef = useRef<HTMLInputElement | null>(null);
  const shotFileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (openCreateNonce > 0) {
      setForm({ ...EMPTY_FORM });
      setScreenshotInput('');
      setEditorOpen(true);
    }
  }, [openCreateNonce]);

  const unifiedList = useMemo<UnifiedItem[]>(() => {
    const overrideMap = new Map<string, CmsProjectRecord>();
    const additions: CmsProjectRecord[] = [];
    for (const rec of cmsProjects) {
      const isBuiltIn = ALL_PROJECTS.some((b) => b.slug === rec.slug);
      if (isBuiltIn || rec.isBuiltInOverride) {
        overrideMap.set(rec.slug, rec);
      } else {
        additions.push(rec);
      }
    }

    const mappedAdditions: UnifiedItem[] = additions.map((rec) => ({
      key: `cms-${rec.id}`,
      source: 'cms',
      slug: rec.slug,
      name: rec.name,
      category: rec.category,
      categoryLabel: rec.categoryLabel,
      industry: rec.industry,
      shortDescription: rec.shortDescription,
      image: rec.image,
      status: rec.status,
      featured: rec.featured,
      hasOverride: false,
      cmsRecord: rec,
    }));

    const mappedBuiltIn: UnifiedItem[] = ALL_PROJECTS.map((p) => {
      const ov = overrideMap.get(p.slug);
      return {
        key: `bi-${p.slug}`,
        source: 'builtin',
        slug: p.slug,
        name: ov?.name || p.name,
        category: ov?.category || p.category,
        categoryLabel: ov?.categoryLabel || p.categoryLabel,
        industry: ov?.industry || p.industry,
        shortDescription: ov?.shortDescription || p.shortDescription,
        image: ov?.image || p.image,
        status: ov?.status || 'published',
        featured: ov ? ov.featured : Boolean(p.featuredCaseStudy),
        hasOverride: Boolean(ov),
        cmsRecord: ov,
        builtIn: p,
      };
    });

    return [...mappedAdditions, ...mappedBuiltIn];
  }, [cmsProjects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return unifiedList.filter((item) => {
      if (catFilter !== 'all' && item.category !== catFilter) return false;
      if (statusFilter === 'published' && item.status !== 'published') return false;
      if (statusFilter === 'draft' && item.status !== 'draft') return false;
      if (statusFilter === 'cms-only' && item.source !== 'cms' && !item.hasOverride) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q)
      );
    });
  }, [catFilter, search, statusFilter, unifiedList]);

  const openNewProject = () => {
    setForm({ ...EMPTY_FORM });
    setScreenshotInput('');
    setEditorOpen(true);
  };

  const openEditItem = (item: UnifiedItem) => {
    if (item.cmsRecord) {
      const rec = item.cmsRecord;
      setForm({
        id: rec.id,
        slug: rec.slug,
        name: rec.name,
        category: rec.category,
        industry: rec.industry,
        designDirection: rec.designDirection || 'Modern Editorial',
        typographyStyle: rec.typographyStyle || 'Clean Sans-Serif',
        shortDescription: rec.shortDescription,
        image: rec.image,
        screenshots: [...(rec.screenshots || [])],
        liveUrl: rec.liveUrl || '',
        platformUsed: rec.platformUsed || '',
        projectType: rec.projectType || 'Website Design',
        completionDate: rec.completionDate || '',
        featured: rec.featured,
        status: rec.status,
        isBuiltInOverride: rec.isBuiltInOverride,
      });
    } else if (item.builtIn) {
      const p = item.builtIn;
      setForm({
        id: p.slug,
        slug: p.slug,
        name: p.name,
        category: p.category,
        industry: p.industry,
        designDirection: p.designDirection,
        typographyStyle: p.typographyStyle,
        shortDescription: p.shortDescription,
        image: p.image,
        screenshots: [],
        liveUrl: '',
        platformUsed: p.platformVerification.recommendedStack,
        projectType: 'Original Portfolio Concept',
        completionDate: '',
        featured: Boolean(p.featuredCaseStudy),
        status: 'published',
        isBuiltInOverride: true,
      });
    }
    setScreenshotInput('');
    setEditorOpen(true);
  };

  const handleCoverUpload = async (file: File | undefined) => {
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      notify('error', err);
      return;
    }
    setUploadingCover(true);
    try {
      const asset = await uploadMediaFile(file, 'project', form.name || file.name);
      setForm((prev) => ({ ...prev, image: asset.url }));
      notify('success', 'Cover image uploaded and saved to Media Library.');
    } catch (e) {
      notify(
        'error',
        e instanceof Error ? e.message : 'Upload failed. Check Firebase Storage setup.'
      );
    } finally {
      setUploadingCover(false);
      if (coverFileRef.current) coverFileRef.current.value = '';
    }
  };

  const handleScreenshotUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingShot(true);
    const urls: string[] = [];
    for (const file of Array.from(files)) {
      const err = validateImageFile(file);
      if (err) {
        notify('error', `${file.name}: ${err}`);
        continue;
      }
      try {
        const asset = await uploadMediaFile(file, 'screenshot', `${form.name || 'project'}-shot`);
        urls.push(asset.url);
      } catch (e) {
        notify('error', e instanceof Error ? e.message : 'Screenshot upload failed.');
      }
    }
    if (urls.length > 0) {
      setForm((prev) => ({
        ...prev,
        screenshots: [...prev.screenshots, ...urls].slice(0, 12),
      }));
      notify('success', `Added ${urls.length} screenshot${urls.length === 1 ? '' : 's'}.`);
    }
    setUploadingShot(false);
    if (shotFileRef.current) shotFileRef.current.value = '';
  };

  const handleAddScreenshotUrl = () => {
    const clean = screenshotInput.trim();
    if (!clean) return;
    if (!isSafeUrl(clean)) {
      notify('error', 'Screenshot URL must start with https://, http://, or /.');
      return;
    }
    setForm((prev) => ({
      ...prev,
      screenshots: [...prev.screenshots, clean].slice(0, 12),
    }));
    setScreenshotInput('');
  };

  const handleSave = async (e: React.FormEvent, overrideStatus?: PublishStatus) => {
    e.preventDefault();
    setSaving(true);
    try {
      const nextForm = overrideStatus ? { ...form, status: overrideStatus } : form;
      await saveCmsProject(nextForm);
      notify(
        'success',
        nextForm.status === 'published'
          ? `"${nextForm.name}" published to the public portfolio.`
          : `"${nextForm.name}" saved as a draft.`
      );
      setEditorOpen(false);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (item: UnifiedItem) => {
    if (!item.cmsRecord) {
      openEditItem(item);
      return;
    }
    const next: PublishStatus = item.status === 'published' ? 'draft' : 'published';
    try {
      await toggleCmsProjectField(item.cmsRecord.id, 'status', next);
      notify('success', `"${item.name}" is now ${next}.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not update status.');
    }
  };

  const handleToggleFeatured = async (item: UnifiedItem) => {
    if (!item.cmsRecord) {
      if (!item.builtIn) return;
      try {
        await saveCmsProject({
          id: item.builtIn.slug,
          slug: item.builtIn.slug,
          name: item.builtIn.name,
          category: item.builtIn.category,
          industry: item.builtIn.industry,
          designDirection: item.builtIn.designDirection,
          typographyStyle: item.builtIn.typographyStyle,
          shortDescription: item.builtIn.shortDescription,
          image: item.builtIn.image,
          screenshots: [],
          liveUrl: '',
          platformUsed: item.builtIn.platformVerification.recommendedStack,
          projectType: 'Original Portfolio Concept',
          completionDate: '',
          featured: !item.featured,
          status: 'published',
          isBuiltInOverride: true,
        });
        notify('success', `"${item.name}" featured status updated.`);
      } catch (err) {
        notify('error', err instanceof Error ? err.message : 'Could not update featured state.');
      }
      return;
    }
    try {
      await toggleCmsProjectField(item.cmsRecord.id, 'featured', !item.featured);
      notify('success', !item.featured ? `"${item.name}" marked as featured.` : `"${item.name}" unfeatured.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not update featured state.');
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setBusyDelete(true);
    try {
      await deleteCmsProject(deleting.id);
      notify(
        'success',
        deleting.isBuiltInOverride
          ? `Custom edits for "${deleting.name}" cleared (original built-in project restored).`
          : `"${deleting.name}" permanently deleted.`
      );
      setDeleting(null);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not delete project.');
    } finally {
      setBusyDelete(false);
    }
  };

  const addedCount = unifiedList.filter((i) => i.source === 'cms').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Portfolio Management</h2>
          <p className="mt-1 text-sm text-slate-400">
            All {ALL_PROJECTS.length} original concepts are preserved. Currently showing{' '}
            <span className="text-white font-medium">{addedCount}</span> new CMS project
            {addedCount === 1 ? '' : 's'}.
          </p>
        </div>
        <button
          type="button"
          onClick={openNewProject}
          className="danova-gradient-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          Add New Project
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'saas', 'landing-pages', 'wordpress', 'wix', 'shopify'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                catFilter === cat
                  ? 'bg-[#38BDF8] text-slate-950 font-semibold'
                  : 'border border-white/10 bg-[#0B132B] text-slate-300 hover:text-white'
              }`}
            >
              {cat === 'all' ? 'All Categories' : CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            aria-label="Filter by status"
            className="rounded-xl border border-white/12 bg-[#060A18] px-3 py-2 text-xs text-white focus:border-[#38BDF8]"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published Only</option>
            <option value="draft">Drafts Only</option>
            <option value="cms-only">CMS Added / Edited</option>
          </select>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects…"
              className="w-full rounded-xl border border-white/12 bg-[#060A18] py-2 pr-3 pl-9 text-xs text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
            />
          </div>
        </div>
      </div>

      {/* Table / Grid list */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B132B]">
        <div className="divide-y divide-white/[0.07]">
          {filtered.length === 0 ? (
            <p className="py-14 text-center text-xs text-slate-400">
              No projects match your current filter.
            </p>
          ) : (
            filtered.map((item) => (
              <div
                key={item.key}
                className="flex flex-col gap-3 px-4 py-3.5 transition-colors hover:bg-white/[0.025] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-12 w-16 shrink-0 rounded-lg border border-white/10 bg-[#060A18] object-cover object-top"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate font-display text-sm font-semibold text-white">
                        {item.name}
                      </p>
                      <PublishBadge status={item.status} />
                      {item.source === 'cms' && (
                        <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2 py-0.5 text-[10px] font-semibold text-[#38BDF8]">
                          New CMS
                        </span>
                      )}
                      {item.hasOverride && (
                        <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-300">
                          Customized
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-400">
                      {item.categoryLabel} · {item.industry}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(item)}
                    title={item.featured ? 'Unfeature project' : 'Feature project'}
                    className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                      item.featured
                        ? 'border-amber-400/40 bg-amber-400/10 text-amber-300'
                        : 'border-white/12 text-slate-400 hover:border-amber-400/40 hover:text-amber-200'
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${item.featured ? 'fill-amber-300' : ''}`} />
                  </button>
                  {item.cmsRecord && (
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(item)}
                      className="cursor-pointer rounded-lg border border-white/12 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 hover:border-[#38BDF8]/50 hover:text-white"
                    >
                      {item.status === 'published' ? 'Unpublish' : 'Publish'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openEditItem(item)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/12 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 hover:border-[#38BDF8]/50 hover:text-white"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  {item.cmsRecord && (
                    <button
                      type="button"
                      onClick={() => setDeleting(item.cmsRecord || null)}
                      title={
                        item.hasOverride
                          ? 'Revert to original built-in project'
                          : 'Delete CMS project'
                      }
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:border-rose-500/50 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add / Edit Modal */}
      {editorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[72] flex items-center justify-center overflow-y-auto bg-[#030611]/80 p-4 backdrop-blur-sm"
        >
          <form
            onSubmit={(e) => handleSave(e)}
            className="my-auto flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#080D20] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {form.id
                    ? form.isBuiltInOverride
                      ? 'Customize Portfolio Project'
                      : 'Edit Project'
                    : 'Add New Portfolio Project'}
                </h3>
                <p className="text-xs text-slate-400">
                  Published projects appear automatically in their category on the live website.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="cursor-pointer text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-slate-300">
                  Project title *
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        name: val,
                        slug: prev.id ? prev.slug : slugify(val),
                      }));
                    }}
                    placeholder="e.g. Meridian Property Group"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Project category *
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value as ProjectCategory }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                  >
                    <option value="saas">SaaS &amp; Technology</option>
                    <option value="landing-pages">Landing Pages</option>
                    <option value="wordpress">WordPress</option>
                    <option value="wix">Wix</option>
                    <option value="shopify">Shopify</option>
                  </select>
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Industry / Niche *
                  <input
                    type="text"
                    required
                    value={form.industry}
                    onChange={(e) => setForm((prev) => ({ ...prev, industry: e.target.value }))}
                    placeholder="e.g. Real Estate, SaaS, Restaurant"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Platform or tools used
                  <input
                    type="text"
                    list="danova-platforms-list"
                    value={form.platformUsed}
                    onChange={(e) => setForm((prev) => ({ ...prev, platformUsed: e.target.value }))}
                    placeholder="e.g. WordPress, Shopify, Wix, Zoho"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                  />
                  <datalist id="danova-platforms-list">
                    {PLATFORM_SUGGESTIONS.map((p) => (
                      <option key={p} value={p} />
                    ))}
                  </datalist>
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Project type
                  <input
                    type="text"
                    value={form.projectType}
                    onChange={(e) => setForm((prev) => ({ ...prev, projectType: e.target.value }))}
                    placeholder="e.g. Client Website, Redesign, Concept"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>

                <label className="block text-xs font-medium text-slate-300">
                  Completion date
                  <input
                    type="date"
                    value={form.completionDate}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, completionDate: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
              </div>

              <label className="block text-xs font-medium text-slate-300">
                Project description *
                <textarea
                  required
                  rows={3}
                  value={form.shortDescription}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, shortDescription: e.target.value }))
                  }
                  placeholder="Describe the project goals, design direction, and layout decisions."
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                />
              </label>

              {/* Cover image */}
              <div className="rounded-2xl border border-white/10 bg-[#0B132B] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-white">Cover / Thumbnail Image *</p>
                  <div className="flex flex-wrap gap-2">
                    <input
                      ref={coverFileRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={(e) => handleCoverUpload(e.target.files?.[0])}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingCover}
                      onClick={() => coverFileRef.current?.click()}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white hover:border-[#38BDF8]/50 disabled:opacity-50"
                    >
                      {uploadingCover ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5 text-[#38BDF8]" />
                      )}
                      Upload
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerTarget('cover')}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white hover:border-[#38BDF8]/50"
                    >
                      <ImageIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
                      Media Library
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  required
                  value={form.image}
                  onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                  placeholder="https://... or upload an image above"
                  className="w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-xs text-white focus:border-[#38BDF8]"
                />
                {form.image && isSafeUrl(form.image) && (
                  <img
                    src={form.image}
                    alt="Cover preview"
                    className="h-36 w-full rounded-xl border border-white/10 bg-[#060A18] object-cover object-top"
                  />
                )}
              </div>

              {/* Additional Screenshots */}
              <div className="rounded-2xl border border-white/10 bg-[#0B132B] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-white">
                    Additional Screenshots ({form.screenshots.length}/12)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <input
                      ref={shotFileRef}
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={(e) => handleScreenshotUpload(e.target.files)}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingShot}
                      onClick={() => shotFileRef.current?.click()}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white hover:border-[#38BDF8]/50 disabled:opacity-50"
                    >
                      {uploadingShot ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5 text-[#38BDF8]" />
                      )}
                      Upload
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerTarget('screenshot')}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white hover:border-[#38BDF8]/50"
                    >
                      <ImageIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
                      Pick
                    </button>
                  </div>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={screenshotInput}
                    onChange={(e) => setScreenshotInput(e.target.value)}
                    placeholder="Paste screenshot URL and click Add"
                    className="flex-1 rounded-xl border border-white/12 bg-[#060A18] px-3 py-2 text-xs text-white focus:border-[#38BDF8]"
                  />
                  <button
                    type="button"
                    onClick={handleAddScreenshotUrl}
                    className="cursor-pointer rounded-xl border border-white/15 px-3.5 py-2 text-xs font-medium text-white hover:border-[#38BDF8]/50"
                  >
                    Add
                  </button>
                </div>
                {form.screenshots.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {form.screenshots.map((url, idx) => (
                      <div key={`${url}-${idx}`} className="relative overflow-hidden rounded-lg border border-white/10">
                        <img src={url} alt={`Screenshot ${idx + 1}`} className="h-20 w-full object-cover" />
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              screenshots: prev.screenshots.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="Remove screenshot"
                          className="absolute top-1 right-1 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-black/75 text-white hover:bg-rose-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-slate-300">
                  Live preview URL (optional)
                  <input
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) => setForm((prev) => ({ ...prev, liveUrl: e.target.value }))}
                    placeholder="https://client-website.com"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
                <label className="block text-xs font-medium text-slate-300">
                  URL slug (auto-generated)
                  <input
                    type="text"
                    readOnly={Boolean(form.id)}
                    value={form.slug}
                    onChange={(e) => setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))}
                    placeholder="meridian-property-group"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 font-mono text-xs text-slate-300 read-only:opacity-70 focus:border-[#38BDF8]"
                  />
                </label>
                <label className="block text-xs font-medium text-slate-300">
                  Design direction
                  <input
                    type="text"
                    value={form.designDirection}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, designDirection: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
                <label className="block text-xs font-medium text-slate-300">
                  Typography style
                  <input
                    type="text"
                    value={form.typographyStyle}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, typographyStyle: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-sm text-white focus:border-[#38BDF8]"
                  />
                </label>
              </div>

              {/* Status & Featured controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0B132B] px-4 py-3.5">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-white">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                    className="h-4 w-4 rounded accent-[#38BDF8]"
                  />
                  Mark as Featured Project
                </label>

                <label className="flex items-center gap-2 text-xs font-medium text-slate-300">
                  Visibility:
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, status: e.target.value as PublishStatus }))
                    }
                    className="rounded-lg border border-white/15 bg-[#060A18] px-3 py-1.5 text-xs text-white"
                  >
                    <option value="draft">Draft (hidden from public)</option>
                    <option value="published">Published (live on site)</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-6 py-4">
              <button
                type="button"
                onClick={() => setPreviewItem(form)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-[#38BDF8]/50 hover:text-white"
              >
                <Eye className="h-4 w-4 text-[#38BDF8]" />
                Preview
              </button>
              <div className="flex flex-wrap items-center gap-2">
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
                  {saving ? 'Saving…' : 'Publish Project'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Preview before publishing */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#030611]/85 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#0B132B] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3">
              <span className="text-xs font-semibold text-[#38BDF8]">Public Portfolio Card Preview</span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="cursor-pointer text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#060A18] p-2">
                <div className="mb-2 flex items-center justify-between px-1 text-[10px]">
                  <span className="font-mono text-slate-400">
                    {previewItem.projectType || 'Portfolio Project'}
                  </span>
                  <span className="font-mono text-[#38BDF8]">
                    {CATEGORY_LABELS[previewItem.category]}
                  </span>
                </div>
                {previewItem.image ? (
                  <img
                    src={previewItem.image}
                    alt={previewItem.name}
                    className="aspect-[4/3] w-full rounded-lg object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-[#0B132B] text-xs text-slate-500">
                    No cover image selected
                  </div>
                )}
              </div>
              <div className="mt-4">
                <p className="text-xs text-slate-400">
                  {previewItem.industry || 'Industry'} ·{' '}
                  <span className="text-[#38BDF8]">{CATEGORY_LABELS[previewItem.category]}</span>
                </p>
                <h4 className="font-display mt-1.5 text-lg font-semibold text-white">
                  {previewItem.name || 'Project Title'}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {previewItem.shortDescription || 'Project description preview will appear here.'}
                </p>
                {previewItem.liveUrl && isSafeUrl(previewItem.liveUrl) && (
                  <a
                    href={previewItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#38BDF8]"
                  >
                    Live Demo <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <MediaPickerModal
        open={Boolean(pickerTarget)}
        media={media}
        onSelect={(url) => {
          if (pickerTarget === 'cover') {
            setForm((prev) => ({ ...prev, image: url }));
          } else if (pickerTarget === 'screenshot') {
            setForm((prev) => ({
              ...prev,
              screenshots: [...prev.screenshots, url].slice(0, 12),
            }));
          }
        }}
        onClose={() => setPickerTarget(null)}
      />

      <ConfirmModal
        open={Boolean(deleting)}
        title={deleting?.isBuiltInOverride ? 'Restore original project?' : 'Delete project?'}
        description={
          deleting?.isBuiltInOverride
            ? `Remove your custom CMS edits for "${deleting.name}" and restore the original built-in project entry?`
            : `Permanently delete "${deleting?.name ?? ''}" from the CMS? This cannot be undone.`
        }
        confirmLabel={deleting?.isBuiltInOverride ? 'Restore Original' : 'Delete Project'}
        busy={busyDelete}
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
