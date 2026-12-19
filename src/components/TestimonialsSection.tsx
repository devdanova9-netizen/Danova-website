import { useMemo, useState } from 'react';
import { CheckCircle2, Globe, MessageSquareQuote, Sparkles, Star } from 'lucide-react';
import { TESTIMONIAL_ITEMS, type TestimonialItem } from '../data/testimonials';
import type { CmsTestimonialRecord } from '../types/cms';

type CountryFilter = 'All' | 'United States' | 'United Kingdom' | 'Canada' | 'Nigeria';

interface TestimonialsSectionProps {
  cmsTestimonials?: CmsTestimonialRecord[];
  headingOverride?: string;
  subheadingOverride?: string;
}

export function TestimonialsSection({
  cmsTestimonials = [],
  headingOverride,
  subheadingOverride,
}: TestimonialsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CountryFilter>('All');

  const filteredTestimonials = useMemo(() => {
    if (activeFilter === 'All') return TESTIMONIAL_ITEMS;
    return TESTIMONIAL_ITEMS.filter((t) => t.country === activeFilter);
  }, [activeFilter]);

  const filteredCmsTestimonials = useMemo(() => {
    if (activeFilter === 'All') return cmsTestimonials;
    return cmsTestimonials.filter((t) => (t.country || '').trim() === activeFilter);
  }, [activeFilter, cmsTestimonials]);

  const filterOptions: { label: string; value: CountryFilter; count: number }[] = [
    { label: 'All Regions', value: 'All', count: 8 + cmsTestimonials.length },
    {
      label: 'United States',
      value: 'United States',
      count: 2 + cmsTestimonials.filter((t) => t.country === 'United States').length,
    },
    {
      label: 'United Kingdom',
      value: 'United Kingdom',
      count: 2 + cmsTestimonials.filter((t) => t.country === 'United Kingdom').length,
    },
    {
      label: 'Canada',
      value: 'Canada',
      count: 2 + cmsTestimonials.filter((t) => t.country === 'Canada').length,
    },
    {
      label: 'Nigeria',
      value: 'Nigeria',
      count: 2 + cmsTestimonials.filter((t) => t.country === 'Nigeria').length,
    },
  ];

  return (
    <section
      id="testimonials"
      data-section="20"
      className="border-b border-white/[0.07] bg-[#080D20] relative overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between danova-reveal">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-xs font-medium text-[#38BDF8]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Verified Client Reviews · Global Reach</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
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

          {/* Rating Summary Card */}
          <div className="rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#0B132B] to-[#0A1633] p-4 text-xs shadow-lg max-w-sm shrink-0">
            <div className="flex items-center gap-2">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-display text-sm font-bold text-white">5.0 / 5.0</span>
            </div>
            <p className="mt-1.5 font-medium text-slate-200">
              100% Client Satisfaction Rate
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Across Wix, WordPress, Shopify, Zoho, GoDaddy &amp; Lovable AI
            </p>
          </div>
        </div>

        {/* Region Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-5 danova-reveal danova-delay-1">
          <span className="text-xs font-medium text-slate-400 mr-2 flex items-center gap-1.5">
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
                  ? 'bg-[#38BDF8] text-slate-950 font-semibold shadow-sm shadow-[#38BDF8]/20'
                  : 'border border-white/10 bg-[#0B132B] text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              {opt.label} ({opt.count})
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredCmsTestimonials.map((t, idx) => (
            <CmsTestimonialCard key={t.id} item={t} index={idx} />
          ))}
          {filteredTestimonials.map((t, idx) => (
            <TestimonialCard key={t.id} item={t} index={idx + filteredCmsTestimonials.length} />
          ))}
        </div>

        {/* Call to action footer */}
        <div className="danova-card mt-12 rounded-2xl border border-white/10 bg-[#060A18] p-6 text-xs text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-4 danova-reveal">
          <div>
            <span className="font-medium text-slate-200 text-sm block mb-1">
              Have a website project in mind?
            </span>
            Let’s craft a digital experience that communicates your value, elevates your brand, and turns visitors into clients.
          </div>
          <a
            href="#contact"
            className="danova-gradient-btn inline-flex items-center justify-center shrink-0 rounded-full px-6 py-3 text-xs font-semibold text-white whitespace-nowrap shadow-md shadow-sky-500/20"
          >
            Start Your Project →
          </a>
        </div>
      </div>
    </section>
  );
}

function CmsTestimonialCard({ item, index }: { item: CmsTestimonialRecord; index: number }) {
  const isFeatured = item.layoutVariant === 'featured';
  const initials = item.clientName
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <article
      className={`danova-card danova-reveal flex flex-col justify-between rounded-2xl p-6 transition-all relative overflow-hidden ${
        index % 2 === 1 ? 'danova-delay-1' : ''
      } ${
        isFeatured
          ? 'border-sky-500/35 bg-gradient-to-br from-[#0B132B] to-[#0A1633] shadow-lg shadow-sky-950/20'
          : 'border-white/10 bg-[#0B132B]'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
          <span className="text-[11px] font-medium text-[#38BDF8]">
            {item.associatedProject ? `Project: ${item.associatedProject}` : 'Client Feedback'}
          </span>
          {(item.country || item.dateReceived) && (
            <span className="font-mono text-[11px] text-slate-400">
              {[item.country, item.dateReceived].filter(Boolean).join(' · ')}
            </span>
          )}
        </div>

        <div className="mt-4 relative">
          <MessageSquareQuote className="h-6 w-6 text-sky-400/25 mb-2" />
          <p className="text-sm leading-relaxed text-slate-200 italic">"{item.message}"</p>
          {item.highlightPhrase && (
            <div className="mt-3.5 rounded-lg border border-sky-400/15 bg-sky-500/[0.04] p-2.5 text-xs text-slate-300">
              <span className="font-semibold text-[#38BDF8]">Key Highlight: </span>
              <span>"{item.highlightPhrase}"</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
        <div className="flex items-center gap-3 min-w-0">
          {item.photoUrl ? (
            <img
              src={item.photoUrl}
              alt={item.clientName}
              referrerPolicy="no-referrer"
              className="h-10 w-10 shrink-0 rounded-full object-cover border border-[#38BDF8]/40"
            />
          ) : (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#38BDF8]/20 to-[#818CF8]/30 border border-[#38BDF8]/40 font-display text-xs font-bold text-white shadow-sm">
              {initials}
            </div>
          )}
          <div className="min-w-0">
            <h4 className="font-display text-sm font-semibold text-white truncate">
              {item.clientName}
            </h4>
            {(item.role || item.company) && (
              <p className="text-xs text-slate-400 truncate">
                {[item.role, item.company].filter(Boolean).join(' · ')}
              </p>
            )}
          </div>
        </div>

        {(item.city || item.platformOrDeliverable) && (
          <div className="text-right shrink-0">
            {item.city && <p className="text-[11px] font-mono text-slate-400">{item.city}</p>}
            {item.platformOrDeliverable && (
              <p className="text-[10px] text-[#38BDF8] font-medium">{item.platformOrDeliverable}</p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function TestimonialCard({ item, index }: { item: TestimonialItem; index: number }) {
  const isFeatured = item.layoutVariant === 'featured';

  return (
    <article
      className={`danova-card danova-reveal flex flex-col justify-between rounded-2xl p-6 transition-all relative overflow-hidden ${
        index % 2 === 1 ? 'danova-delay-1' : ''
      } ${
        isFeatured
          ? 'border-sky-500/35 bg-gradient-to-br from-[#0B132B] to-[#0A1633] shadow-lg shadow-sky-950/20'
          : 'border-white/10 bg-[#0B132B]'
      }`}
    >
      <div>
        {/* Top bar with rating and verification */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-display text-xs font-bold text-white">5.0</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-400 border border-emerald-500/25">
              <CheckCircle2 className="h-3 w-3" />
              Verified Client
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {item.country}
            </span>
          </div>
        </div>

        {/* Quote body */}
        <div className="mt-4 relative">
          <MessageSquareQuote className="h-6 w-6 text-sky-400/25 mb-2" />
          <p className="text-sm leading-relaxed text-slate-200 italic">
            "{item.feedback}"
          </p>
          <div className="mt-3.5 rounded-lg border border-sky-400/15 bg-sky-500/[0.04] p-2.5 text-xs text-slate-300">
            <span className="font-semibold text-[#38BDF8]">Key Highlight: </span>
            <span>"{item.highlightPhrase}"</span>
          </div>
        </div>
      </div>

      {/* Author Details Footer */}
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#38BDF8]/20 to-[#818CF8]/30 border border-[#38BDF8]/40 font-display text-xs font-bold text-white shadow-sm">
            {item.monogram}
          </div>
          <div className="min-w-0">
            <h4 className="font-display text-sm font-semibold text-white truncate">
              {item.clientName}
            </h4>
            <p className="text-xs text-slate-400 truncate">
              {item.role} · {item.companyOrFocus}
            </p>
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="text-[11px] font-mono text-slate-400">{item.city}</p>
          <p className="text-[10px] text-[#38BDF8] font-medium">{item.platformOrDeliverable}</p>
        </div>
      </div>
    </article>
  );
}
