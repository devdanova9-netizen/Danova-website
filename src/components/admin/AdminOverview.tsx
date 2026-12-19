import {
  ArrowRight,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  MessageSquareQuote,
  Plus,
  Sparkles,
} from 'lucide-react';
import { ALL_PROJECTS } from '../../data/projects';
import type {
  CmsProjectRecord,
  CmsTestimonialRecord,
  ContactEnquiryRecord,
  MediaAssetRecord,
} from '../../types/cms';
import { EnquiryBadge, PublishBadge, formatTimestamp } from './AdminUi';

export type AdminSectionId =
  | 'overview'
  | 'projects'
  | 'testimonials'
  | 'messages'
  | 'enquiries'
  | 'media'
  | 'content'
  | 'security';

interface AdminOverviewProps {
  projects: CmsProjectRecord[];
  testimonials: CmsTestimonialRecord[];
  enquiries: ContactEnquiryRecord[];
  media: MediaAssetRecord[];
  onNavigate: (tab: AdminSectionId) => void;
  onCreateProject: () => void;
  onCreateTestimonial: () => void;
}

export function AdminOverview({
  projects,
  testimonials,
  enquiries,
  media,
  onNavigate,
  onCreateProject,
  onCreateTestimonial,
}: AdminOverviewProps) {
  const newAdditions = projects.filter(
    (p) => !p.isBuiltInOverride && !ALL_PROJECTS.some((b) => b.slug === p.slug)
  );
  const publishedCmsCount = newAdditions.filter((p) => p.status === 'published').length;
  const draftProjectsCount = projects.filter((p) => p.status === 'draft').length;
  const publishedTestimonials = testimonials.filter((t) => t.status === 'published').length;
  const unreadEnquiries = enquiries.filter((e) => e.status === 'new').length;

  const stats = [
    {
      label: 'Total Portfolio Projects',
      value: ALL_PROJECTS.length + publishedCmsCount,
      hint: `${ALL_PROJECTS.length} original + ${publishedCmsCount} new published`,
      icon: FolderKanban,
      accent: 'text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/25',
      tab: 'projects' as AdminSectionId,
    },
    {
      label: 'Published Reviews',
      value: publishedTestimonials,
      hint: `${testimonials.length - publishedTestimonials} draft waiting`,
      icon: MessageSquareQuote,
      accent: 'text-indigo-300 bg-indigo-500/10 border-indigo-400/25',
      tab: 'testimonials' as AdminSectionId,
    },
    {
      label: 'Unread Enquiries',
      value: unreadEnquiries,
      hint: `${enquiries.length} total messages received`,
      icon: Inbox,
      accent:
        unreadEnquiries > 0
          ? 'text-amber-300 bg-amber-400/10 border-amber-400/30'
          : 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
      tab: 'enquiries' as AdminSectionId,
    },
    {
      label: 'Draft Projects',
      value: draftProjectsCount,
      hint: `${media.length} assets in media library`,
      icon: ImageIcon,
      accent: 'text-slate-200 bg-white/[0.06] border-white/15',
      tab: 'media' as AdminSectionId,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8]">
            <Sparkles className="h-3.5 w-3.5" />
            Danova Control Panel
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-white sm:text-3xl">
            Studio Overview
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Manage portfolio projects, genuine client testimonials, incoming enquiries, and site copy.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onCreateProject}
            className="danova-gradient-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" />
            Add Project
          </button>
          <button
            type="button"
            onClick={onCreateTestimonial}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-[#0B132B] px-4 py-2.5 text-xs font-semibold text-slate-100 hover:border-[#38BDF8]/50 hover:text-white"
          >
            <Plus className="h-4 w-4 text-[#38BDF8]" />
            Add Testimonial
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => onNavigate(s.tab)}
              className="group cursor-pointer rounded-2xl border border-white/10 bg-[#0B132B] p-5 text-left transition-all hover:border-[#38BDF8]/40 hover:bg-[#0D1633]"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${s.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-[#38BDF8]" />
              </div>
              <p className="font-display mt-4 text-3xl font-bold tabular-nums text-white">
                {s.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-200">{s.label}</p>
              <p className="mt-0.5 text-[11px] text-slate-400">{s.hint}</p>
            </button>
          );
        })}
      </div>

      {/* Unread alert banner */}
      {unreadEnquiries > 0 && (
        <div className="flex flex-col gap-3 rounded-2xl border border-[#38BDF8]/35 bg-gradient-to-r from-[#0B1A3A] to-[#0B132B] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">
              You have {unreadEnquiries} unread project{' '}
              {unreadEnquiries === 1 ? 'enquiry' : 'enquiries'} waiting for review.
            </p>
            <p className="mt-0.5 text-xs text-slate-300">
              Open Contact Enquiries to view details, reply via email, or update progress status.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('enquiries')}
            className="shrink-0 cursor-pointer rounded-xl bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-[#7DD3FC]"
          >
            Review Enquiries
          </button>
        </div>
      )}

      {/* Recent activity grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Enquiries */}
        <section className="rounded-2xl border border-white/10 bg-[#0B132B] p-5">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
            <h3 className="font-display text-base font-semibold text-white">Recent Enquiries</h3>
            <button
              type="button"
              onClick={() => onNavigate('enquiries')}
              className="cursor-pointer text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC]"
            >
              View all →
            </button>
          </div>
          {enquiries.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-400">
              No enquiries submitted yet. Submissions from the public contact form will appear here automatically.
            </p>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {enquiries.slice(0, 5).map((enq) => (
                <li key={enq.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">{enq.fullName}</p>
                    <p className="truncate text-xs text-slate-400">
                      {enq.serviceRequested} · {formatTimestamp(enq.createdAt)}
                    </p>
                  </div>
                  <EnquiryBadge status={enq.status} />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent CMS Projects */}
        <section className="rounded-2xl border border-white/10 bg-[#0B132B] p-5">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
            <h3 className="font-display text-base font-semibold text-white">
              Recent CMS Project Updates
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="cursor-pointer text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC]"
            >
              Manage →
            </button>
          </div>
          {projects.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-400">
              All {ALL_PROJECTS.length} original portfolio concepts are intact. Add a new project or customize an existing one at any time.
            </p>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {projects.slice(0, 5).map((proj) => (
                <li key={proj.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={proj.image}
                      alt=""
                      className="h-9 w-12 shrink-0 rounded-md border border-white/10 object-cover object-top"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">{proj.name}</p>
                      <p className="truncate text-xs text-slate-400">
                        {proj.categoryLabel} · {formatTimestamp(proj.updatedAt)}
                      </p>
                    </div>
                  </div>
                  <PublishBadge status={proj.status} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
