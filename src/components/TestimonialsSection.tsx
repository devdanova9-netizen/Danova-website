import { useMemo, useState } from 'react';
import { CheckCircle2, Globe, MessageSquareQuote, Sparkles, Star } from 'lucide-react';
import { TESTIMONIAL_ITEMS, type TestimonialItem } from '../data/testimonials';
import {
  getClientInitials,
  isValidRating,
  resolveTestimonialRegion,
} from '../lib/cmsService';
import type { CmsTestimonialRecord, TestimonialRegion } from '../types/cms';

type CountryFilter = 'All' | 'United States' | 'United Kingdom' | 'Canada' | 'Nigeria';

export interface NormalizedTestimonial {
  id: string;
  clientName: string;
  initials: string;
  photoUrl?: string;
  role?: string;
  company?: string;
  country?: string;
  region: TestimonialRegion;
  city?: string;
  rating?: number | null;
  isVerified: boolean;
  message: string;
  highlightPhrase?: string;
  associatedProject?: string;
  platformOrDeliverable?: string;
  dateReceived?: string;
  layoutVariant: 'featured' | 'standard';
}

interface TestimonialsSectionProps {
  cmsTestimonials?: CmsTestimonialRecord[];
  headingOverride?: string;
  subheadingOverride?: string;
}

export function StarRatingRow({
  rating,
  size = 'sm',
  showNumeric = true,
  className = '',
}: {
  rating: number;
  size?: 'sm' | 'md';
  showNumeric?: boolean;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(5, rating));
  const iconClass = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';

  return (
    <div
      className={`inline-flex items-center gap-2 ${className}`}
      aria-label={`Rated ${clamped.toFixed(1)} out of 5 stars`}
    >
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((starNum) => {
          const fillRatio = Math.max(0, Math.min(1, clamped - (starNum - 1)));
          if (fillRatio >= 0.99) {
            return (
              <Star
                key={starNum}
                className={`${iconClass} shrink-0 fill-amber-400 text-amber-400`}
              />
            );
          }
          if (fillRatio <= 0.01) {
            return (
              <Star
                key={starNum}
                className={`${iconClass} shrink-0 fill-transparent text-slate-600`}
              />
            );
          }
          return (
            <span key={starNum} className={`relative inline-flex ${iconClass} shrink-0`}>
              <Star className={`${iconClass} fill-transparent text-slate-600`} />
              <span
                className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${Math.round(fillRatio * 100)}%` }}
              >
                <Star className={`${iconClass} fill-amber-400 text-amber-400`} />
              </span>
            </span>
          );
        })}
      </div>
      {showNumeric && (
        <span className="font-display text-xs font-bold tabular-nums text-white">
          {clamped.toFixed(1)}
        </span>
      )}
    </div>
  );
}

export function normalizeBuiltInTestimonial(item: TestimonialItem): NormalizedTestimonial {
  return {
    id: item.id,
    clientName: item.clientName,
    initials: item.monogram || getClientInitials(item.clientName),
    role: item.role,
    company: item.companyOrFocus,
    country: item.country,
    region: resolveTestimonialRegion(item.country, item.country),
    city: item.city,
    rating: isValidRating(item.rating) ? item.rating : null,
    isVerified: Boolean(item.isVerified),
    message: item.feedback,
    highlightPhrase: item.highlightPhrase,
    platformOrDeliverable: item.platformOrDeliverable,
    layoutVariant: item.layoutVariant,
  };
}

export function normalizeCmsTestimonial(item: CmsTestimonialRecord): NormalizedTestimonial {
  return {
    id: item.id,
    clientName: item.clientName,
    initials: getClientInitials(item.clientName, item.initials),
    photoUrl: item.photoUrl || undefined,
    role: item.role || undefined,
    company: item.company || undefined,
    country: item.country || undefined,
    region: resolveTestimonialRegion(item.region, item.country),
    city: item.city || undefined,
    rating: isValidRating(item.rating) ? item.rating : null,
    isVerified: Boolean(item.isVerified),
    message: item.message,
    highlightPhrase: item.highlightPhrase || undefined,
    associatedProject: item.associatedProject || undefined,
    platformOrDeliverable: item.platformOrDeliverable || undefined,
    dateReceived: item.dateReceived || undefined,
    layoutVariant: item.layoutVariant === 'featured' ? 'featured' : 'standard',
  };
}

export function TestimonialCardView({
  item,
  className = '',
}: {
  item: NormalizedTestimonial;
  className?: string;
}) {
  const isFeatured = item.layoutVariant === 'featured';
  const hasRating = typeof item.rating === 'number' && item.rating >= 1 && item.rating <= 5;
  const roleCompany = [item.role, item.company].filter(Boolean).join(' · ');
  const projectOrService =
    item.associatedProject && item.platformOrDeliverable
      ? item.associatedProject.toLowerCase() === item.platformOrDeliverable.toLowerCase()
        ? item.associatedProject
        : `${item.associatedProject} · ${item.platformOrDeliverable}`
      : item.associatedProject || item.platformOrDeliverable || '';

  return (
    <article
      className={`danova-card flex flex-col justify-between rounded-2xl p-6 transition-all relative overflow-hidden ${
        isFeatured
          ? 'border-sky-500/35 bg-gradient-to-br from-[#0B132B] to-[#0A1633] shadow-lg shadow-sky-950/20'
          : 'border-white/10 bg-[#0B132B]'
      } ${className}`}
    >
      <div>
        {/* TOP SECTION: star rating, numerical rating, verified badge (only when verified), country */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-white/[0.08] pb-3.5">
          <div className="flex items-center gap-2 min-w-0">
            {hasRating ? (
              <StarRatingRow rating={item.rating as number} size="sm" showNumeric />
            ) : (
              <span className="font-display text-xs font-medium text-slate-400">
                Client Feedback
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {item.isVerified && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-400 whitespace-nowrap">
                <CheckCircle2 className="h-3 w-3 shrink-0" />
                Verified Client
              </span>
            )}
            {item.country && (
              <span className="font-mono text-[11px] text-slate-400 whitespace-nowrap">
                {item.country}
              </span>
            )}
          </div>
        </div>

        {/* MIDDLE SECTION: quote icon, full testimonial, optional key highlight */}
        <div className="mt-4 relative">
          <MessageSquareQuote className="mb-2 h-6 w-6 text-sky-400/25" />
          <p className="break-words text-sm leading-relaxed text-slate-200 italic">
            “{item.message}”
          </p>
          {item.highlightPhrase && (
            <div className="mt-3.5 rounded-lg border border-sky-400/15 bg-sky-500/[0.04] p-2.5 text-xs leading-relaxed text-slate-300">
              <span className="font-semibold text-[#38BDF8]">Key Highlight: </span>
              <span>“{item.highlightPhrase}”</span>
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM SECTION: avatar/initials, full name, role & company, city/location, related project/service */}
      <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.08] pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex min-w-0 items-center gap-3">
          {item.photoUrl ? (
            <img
              src={item.photoUrl}
              alt={item.clientName}
              referrerPolicy="no-referrer"
              className="h-10 w-10 shrink-0 rounded-full border border-[#38BDF8]/40 object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/40 bg-gradient-to-br from-[#38BDF8]/20 to-[#818CF8]/30 font-display text-xs font-bold text-white shadow-sm">
              {item.initials}
            </div>
          )}
          <div className="min-w-0">
            <h4 className="truncate font-display text-sm font-semibold text-white">
              {item.clientName}
            </h4>
            {roleCompany && <p className="truncate text-xs text-slate-400">{roleCompany}</p>}
          </div>
        </div>

        {(item.city || projectOrService) && (
          <div className="shrink-0 pl-[52px] sm:max-w-[46%] sm:pl-0 sm:text-right">
            {item.city && (
              <p className="font-mono text-[11px] text-slate-400 break-words">{item.city}</p>
            )}
            {projectOrService && (
              <p className="text-[10px] font-medium text-[#38BDF8] break-words">
                {projectOrService}
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function TestimonialsSection({
  cmsTestimonials = [],
  headingOverride,
  subheadingOverride,
}: TestimonialsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CountryFilter>('All');

  // Combine published CMS reviews first with all preserved built-in reviews, deduplicated by ID.
  const allPublishedTestimonials = useMemo<NormalizedTestimonial[]>(() => {
    const seenIds = new Set<string>();
    const combined: NormalizedTestimonial[] = [];

    for (const record of cmsTestimonials) {
      if (record.status !== 'published') continue;
      if (seenIds.has(record.id)) continue;
      seenIds.add(record.id);
      combined.push(normalizeCmsTestimonial(record));
    }

    for (const item of TESTIMONIAL_ITEMS) {
      if (seenIds.has(item.id)) continue;
      seenIds.add(item.id);
      combined.push(normalizeBuiltInTestimonial(item));
    }

    return combined;
  }, [cmsTestimonials]);

  const ratingStats = useMemo(() => {
    const rated = allPublishedTestimonials.filter(
      (t): t is NormalizedTestimonial & { rating: number } =>
        typeof t.rating === 'number' && t.rating >= 1 && t.rating <= 5
    );
    const totalCount = allPublishedTestimonials.length;
    if (rated.length === 0) {
      return { average: 0, ratedCount: 0, totalCount, positivePct: 0 };
    }
    const sum = rated.reduce((acc, item) => acc + item.rating, 0);
    const average = sum / rated.length;
    const positiveCount = rated.filter((item) => item.rating >= 4).length;
    const positivePct = Math.round((positiveCount / rated.length) * 100);
    return { average, ratedCount: rated.length, totalCount, positivePct };
  }, [allPublishedTestimonials]);

  const filteredTestimonials = useMemo(() => {
    if (activeFilter === 'All') return allPublishedTestimonials;
    return allPublishedTestimonials.filter((t) => t.region === activeFilter);
  }, [activeFilter, allPublishedTestimonials]);

  const filterOptions: { label: string; value: CountryFilter; count: number }[] = useMemo(
    () => [
      { label: 'All Regions', value: 'All', count: allPublishedTestimonials.length },
      {
        label: 'United States',
        value: 'United States',
        count: allPublishedTestimonials.filter((t) => t.region === 'United States').length,
      },
      {
        label: 'United Kingdom',
        value: 'United Kingdom',
        count: allPublishedTestimonials.filter((t) => t.region === 'United Kingdom').length,
      },
      {
        label: 'Canada',
        value: 'Canada',
        count: allPublishedTestimonials.filter((t) => t.region === 'Canada').length,
      },
      {
        label: 'Nigeria',
        value: 'Nigeria',
        count: allPublishedTestimonials.filter((t) => t.region === 'Nigeria').length,
      },
    ],
    [allPublishedTestimonials]
  );

  return (
    <section
      id="testimonials"
      data-section="20"
      className="relative overflow-hidden border-b border-white/[0.07] bg-[#080D20]"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        {/* Header */}
        <div className="danova-reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-xs font-medium text-[#38BDF8]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Verified Client Reviews · Global Reach</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {headingOverride ? (
                headingOverride
              ) : (
                <>
                  Trusted by Founders &amp;{' '}
                  <span className="danova-gradient-text">Businesses Worldwide</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {subheadingOverride ||
                'What founders, operators, and creative directors say about partnering with Danova across the United States, United Kingdom, Canada, and Nigeria.'}
            </p>
          </div>

          {/* Dynamic Rating Summary Card */}
          <div className="max-w-sm shrink-0 rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#0B132B] to-[#0A1633] p-4 text-xs shadow-lg">
            <div className="flex items-center gap-2">
              {ratingStats.ratedCount > 0 ? (
                <>
                  <StarRatingRow rating={ratingStats.average} size="md" showNumeric={false} />
                  <span className="font-display text-sm font-bold tabular-nums text-white">
                    {ratingStats.average.toFixed(1)} / 5.0
                  </span>
                </>
              ) : (
                <span className="font-display text-sm font-bold text-white">Client Reviews</span>
              )}
            </div>
            <p className="mt-1.5 font-medium text-slate-200">
              {ratingStats.ratedCount > 0
                ? `${ratingStats.positivePct}% Positive Rating (4–5★)`
                : 'Published Client Feedback'}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Based on {ratingStats.totalCount} published review
              {ratingStats.totalCount === 1 ? '' : 's'}
              {ratingStats.ratedCount !== ratingStats.totalCount
                ? ` (${ratingStats.ratedCount} rated)`
                : ''}{' '}
              across Wix, WordPress, Shopify, Zoho, GoDaddy &amp; Lovable AI
            </p>
          </div>
        </div>

        {/* Region Filter Tabs */}
        <div className="danova-reveal danova-delay-1 mt-10 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-5">
          <span className="mr-2 flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Globe className="h-3.5 w-3.5 text-[#38BDF8]" />
            Filter by Region:
          </span>
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setActiveFilter(opt.value)}
              className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                activeFilter === opt.value
                  ? 'bg-[#38BDF8] font-semibold text-slate-950 shadow-sm shadow-[#38BDF8]/20'
                  : 'border border-white/10 bg-[#0B132B] text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              {opt.label} ({opt.count})
            </button>
          ))}
        </div>

        {/* Unified Testimonials Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredTestimonials.map((item, idx) => (
            <TestimonialCardView
              key={item.id}
              item={item}
              className={`danova-reveal ${idx % 2 === 1 ? 'danova-delay-1' : ''}`}
            />
          ))}
        </div>

        {/* Call to action footer */}
        <div className="danova-card danova-reveal mt-12 flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#060A18] p-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div>
            <span className="mb-1 block text-sm font-medium text-slate-200">
              Have a website project in mind?
            </span>
            Let’s craft a digital experience that communicates your value, elevates your brand, and turns visitors into clients.
          </div>
          <a
            href="#contact"
            className="danova-gradient-btn inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-6 py-3 text-xs font-semibold text-white shadow-md shadow-sky-500/20"
          >
            Start Your Project →
          </a>
        </div>
      </div>
    </section>
  );
}
