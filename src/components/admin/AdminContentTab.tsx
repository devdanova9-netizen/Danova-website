import { useEffect, useState } from 'react';
import { Loader2, Save, Sparkles } from 'lucide-react';
import { DANOVA_LINKS } from '../../constants/assets';
import { ALL_PROJECTS } from '../../data/projects';
import { STUDIO_SERVICES } from '../../data/studioContent';
import {
  fetchSiteContentSettings,
  saveSiteContentSettings,
} from '../../lib/cmsService';
import type { CmsProjectRecord, SiteContentSettings } from '../../types/cms';

interface AdminContentTabProps {
  cmsProjects: CmsProjectRecord[];
  notify: (kind: 'success' | 'error' | 'info', text: string) => void;
}

const DEFAULT_FEATURED = ['clenergia', 'apexsaas', 'landing-epargne', 'landing-viral'];

export function AdminContentTab({ cmsProjects, notify }: AdminContentTabProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [heroSubtitle, setHeroSubtitle] = useState('');
  const [brandIntroHeading, setBrandIntroHeading] = useState('');
  const [brandIntroBody, setBrandIntroBody] = useState('');
  const [aboutHeading, setAboutHeading] = useState('');
  const [aboutBody1, setAboutBody1] = useState('');
  const [aboutBody2, setAboutBody2] = useState('');
  const [servicesIntro, setServicesIntro] = useState('');
  const [portfolioIntro, setPortfolioIntro] = useState('');
  const [testimonialsHeading, setTestimonialsHeading] = useState('');
  const [testimonialsSubheading, setTestimonialsSubheading] = useState('');
  const [contactPrimaryEmail, setContactPrimaryEmail] = useState<string>(DANOVA_LINKS.emailPrimary);
  const [contactSecondaryEmail, setContactSecondaryEmail] = useState<string>(
    DANOVA_LINKS.emailSecondary
  );
  const [contactWhatsappUrl, setContactWhatsappUrl] = useState<string>(DANOVA_LINKS.whatsapp);
  const [featuredSlugs, setFeaturedSlugs] = useState<string[]>(DEFAULT_FEATURED);
  const [serviceDescriptions, setServiceDescriptions] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    fetchSiteContentSettings()
      .then((data: SiteContentSettings | null) => {
        if (!active) return;
        if (data) {
          setHeroSubtitle(data.heroSubtitle || '');
          setBrandIntroHeading(data.brandIntroHeading || '');
          setBrandIntroBody(data.brandIntroBody || '');
          setAboutHeading(data.aboutHeading || '');
          setAboutBody1(data.aboutBody1 || '');
          setAboutBody2(data.aboutBody2 || '');
          setServicesIntro(data.servicesIntro || '');
          setPortfolioIntro(data.portfolioIntro || '');
          setTestimonialsHeading(data.testimonialsHeading || '');
          setTestimonialsSubheading(data.testimonialsSubheading || '');
          setContactPrimaryEmail(data.contactPrimaryEmail || DANOVA_LINKS.emailPrimary);
          setContactSecondaryEmail(data.contactSecondaryEmail || DANOVA_LINKS.emailSecondary);
          setContactWhatsappUrl(data.contactWhatsappUrl || DANOVA_LINKS.whatsapp);
          if (data.featuredProjectSlugs?.length) {
            setFeaturedSlugs(data.featuredProjectSlugs);
          }
          if (data.serviceDescriptions) {
            setServiceDescriptions(data.serviceDescriptions);
          }
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const allSlugOptions = [
    ...cmsProjects
      .filter((p) => p.status === 'published' && !ALL_PROJECTS.some((b) => b.slug === p.slug))
      .map((p) => ({ slug: p.slug, name: `${p.name} (New CMS)` })),
    ...ALL_PROJECTS.map((p) => ({ slug: p.slug, name: p.name })),
  ];

  const toggleFeaturedSlug = (slug: string) => {
    setFeaturedSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 8) {
        notify('info', 'You can select up to 8 featured projects.');
        return prev;
      }
      return [...prev, slug];
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteContentSettings({
        heroSubtitle,
        brandIntroHeading,
        brandIntroBody,
        aboutHeading,
        aboutBody1,
        aboutBody2,
        servicesIntro,
        portfolioIntro,
        testimonialsHeading,
        testimonialsSubheading,
        contactPrimaryEmail,
        contactSecondaryEmail,
        contactWhatsappUrl,
        featuredProjectSlugs: featuredSlugs,
        serviceDescriptions,
      });
      notify('success', 'Website content saved and live on the public site.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not save website content.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-400">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#38BDF8]" />
        Loading website content…
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Website Content Management</h2>
          <p className="mt-1 text-sm text-slate-400">
            Update copy, contact links, and featured projects across Danova. Leave any field blank to keep the default built-in text.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="danova-gradient-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save All Changes
        </button>
      </div>

      {/* Hero & Brand Intro */}
      <section className="rounded-2xl border border-white/10 bg-[#0B132B] p-6 space-y-4">
        <h3 className="font-display text-base font-semibold text-white">Hero &amp; Brand Introduction</h3>
        <label className="block text-xs font-medium text-slate-300">
          Hero description paragraph
          <textarea
            rows={3}
            value={heroSubtitle}
            onChange={(e) => setHeroSubtitle(e.target.value)}
            placeholder="Leave blank to keep the default hero description."
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
          />
        </label>
        <label className="block text-xs font-medium text-slate-300">
          Brand intro heading
          <input
            type="text"
            value={brandIntroHeading}
            onChange={(e) => setBrandIntroHeading(e.target.value)}
            placeholder="Leave blank to keep default heading."
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
          />
        </label>
        <label className="block text-xs font-medium text-slate-300">
          Brand intro supporting text
          <textarea
            rows={2}
            value={brandIntroBody}
            onChange={(e) => setBrandIntroBody(e.target.value)}
            placeholder="Leave blank to keep default paragraph."
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
          />
        </label>
      </section>

      {/* About & Portfolio copy */}
      <section className="rounded-2xl border border-white/10 bg-[#0B132B] p-6 space-y-4">
        <h3 className="font-display text-base font-semibold text-white">About &amp; Section Introductions</h3>
        <label className="block text-xs font-medium text-slate-300">
          About Danova heading
          <input
            type="text"
            value={aboutHeading}
            onChange={(e) => setAboutHeading(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-medium text-slate-300">
            About paragraph 1
            <textarea
              rows={3}
              value={aboutBody1}
              onChange={(e) => setAboutBody1(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
            />
          </label>
          <label className="block text-xs font-medium text-slate-300">
            About paragraph 2
            <textarea
              rows={3}
              value={aboutBody2}
              onChange={(e) => setAboutBody2(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-medium text-slate-300">
            Services intro
            <textarea
              rows={2}
              value={servicesIntro}
              onChange={(e) => setServicesIntro(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
            />
          </label>
          <label className="block text-xs font-medium text-slate-300">
            Portfolio intro
            <textarea
              rows={2}
              value={portfolioIntro}
              onChange={(e) => setPortfolioIntro(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-medium text-slate-300">
            Testimonials heading
            <input
              type="text"
              value={testimonialsHeading}
              onChange={(e) => setTestimonialsHeading(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
            />
          </label>
          <label className="block text-xs font-medium text-slate-300">
            Testimonials subheading
            <input
              type="text"
              value={testimonialsSubheading}
              onChange={(e) => setTestimonialsSubheading(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
            />
          </label>
        </div>
      </section>

      {/* Contact Information */}
      <section className="rounded-2xl border border-white/10 bg-[#0B132B] p-6 space-y-4">
        <h3 className="font-display text-base font-semibold text-white">Contact Information</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-xs font-medium text-slate-300">
            Primary Email
            <input
              type="email"
              value={contactPrimaryEmail}
              onChange={(e) => setContactPrimaryEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
            />
          </label>
          <label className="block text-xs font-medium text-slate-300">
            Secondary / Studio Email
            <input
              type="email"
              value={contactSecondaryEmail}
              onChange={(e) => setContactSecondaryEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
            />
          </label>
          <label className="block text-xs font-medium text-slate-300">
            WhatsApp URL
            <input
              type="url"
              value={contactWhatsappUrl}
              onChange={(e) => setContactWhatsappUrl(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
            />
          </label>
        </div>
      </section>

      {/* Service Descriptions */}
      <section className="rounded-2xl border border-white/10 bg-[#0B132B] p-6 space-y-4">
        <h3 className="font-display text-base font-semibold text-white">
          Service Card Descriptions
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {STUDIO_SERVICES.map((svc) => (
            <label key={svc.title} className="block text-xs font-medium text-slate-300">
              {svc.title}
              <textarea
                rows={2}
                value={serviceDescriptions[svc.title] ?? ''}
                onChange={(e) =>
                  setServiceDescriptions((prev) => ({ ...prev, [svc.title]: e.target.value }))
                }
                placeholder={svc.summary}
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
              />
            </label>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="rounded-2xl border border-white/10 bg-[#0B132B] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#38BDF8]" />
              Featured Spotlight Projects ({featuredSlugs.length}/8)
            </h3>
            <p className="mt-0.5 text-xs text-slate-400">
              The first 4 selected projects appear in the Curated Spotlight strip above the portfolio filter.
            </p>
          </div>
        </div>
        <div className="flex max-h-60 flex-wrap gap-2 overflow-y-auto rounded-xl border border-white/10 bg-[#060A18] p-3">
          {allSlugOptions.map((item) => {
            const active = featuredSlugs.includes(item.slug);
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => toggleFeaturedSlug(item.slug)}
                className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#7DD3FC]'
                    : 'border-white/10 bg-[#0B132B] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="danova-gradient-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-6 py-3 text-sm font-semibold text-white disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Website Content
        </button>
      </div>
    </form>
  );
}
