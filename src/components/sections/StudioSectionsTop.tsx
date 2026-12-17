import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Download,
  ExternalLink,
  Globe,
  Layers,
  Layout,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Palette,
  RefreshCw,
  Search,
  SearchCheck,
  Smartphone,
  X,
} from 'lucide-react';
import {
  DANOVA_LINKS,
  FOUNDER_CV,
  FOUNDER_CV_FILENAME,
  FOUNDER_PHOTO,
} from '../../constants/assets';
import { ALL_PROJECTS, CATEGORY_META } from '../../data/projects';
import { STUDIO_PLATFORMS, STUDIO_SERVICES, STUDIO_VALUES } from '../../data/studioContent';
import type { ProjectCategory } from '../../types';
import { CvPreviewCard } from '../CvPreviewCard';
import { DanovaLogo } from '../DanovaLogo';

interface StudioSectionsTopProps {
  activeCategory: ProjectCategory | 'all';
  searchQuery: string;
  totalMatching: number;
  onSelectCategory: (cat: ProjectCategory | 'all') => void;
  onSearchChange: (q: string) => void;
  onJumpToCategory: (cat: ProjectCategory) => void;
  onEnquireCategory: (cat: ProjectCategory) => void;
  onOpenProject: (slug: string) => void;
}

const SERVICE_ICONS = [Globe, Layout, Layers, RefreshCw, Smartphone, SearchCheck, Palette];

export function StudioSectionsTop({
  activeCategory,
  searchQuery,
  totalMatching,
  onSelectCategory,
  onSearchChange,
  onJumpToCategory,
  onEnquireCategory,
  onOpenProject,
}: StudioSectionsTopProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Process', href: '#process' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      {/* SECTION 1: Navigation and branding */}
      <header
        id="navigation"
        data-section="1"
        className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#060A18]/90 backdrop-blur-md"
      >
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-8 px-6">
          <a href="#hero" aria-label="Danova home" className="shrink-0">
            <DanovaLogo />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:text-[#38BDF8]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="danova-gradient-btn hidden rounded-full px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 sm:inline-flex"
            >
              Start a Project
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-slate-200 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/[0.08] bg-[#060A18] px-6 py-5 md:hidden">
            <nav aria-label="Mobile" className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-sm font-medium text-slate-200 hover:text-[#38BDF8]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="danova-gradient-btn mt-2 inline-flex justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-white"
              >
                Start a Project
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* SECTION 2: Hero section with introduction, founder image and CTA */}
      <section
        id="hero"
        data-section="2"
        className="danova-hero-aura relative overflow-hidden border-b border-white/[0.07]"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#38BDF8]">
              Danova · Website Design Studio
            </p>
            <h1 className="font-display mt-4 text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              I’m{' '}
              <span className="danova-gradient-text">Amoo Daniel Damilare</span>
            </h1>
            <p className="font-display mt-3 text-xl font-semibold text-slate-200 sm:text-2xl">
              Website Designer &amp; Founder of Danova
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
              Danova designs clear, responsive websites, boutique stores, landing pages, and digital
              experiences for businesses. Every layout preserves its own visual identity — explore
              54 completed portfolio designs across Shopify, WordPress, Wix, landing pages, and SaaS right here.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#portfolio"
                className="danova-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap"
              >
                Explore 54 Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 whitespace-nowrap transition-colors hover:text-[#38BDF8]"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {[
                { href: `mailto:${DANOVA_LINKS.emailPrimary}`, label: 'Email Daniel Amoo', Icon: Mail, external: false },
                { href: DANOVA_LINKS.whatsapp, label: 'Contact on WhatsApp', Icon: MessageCircle, external: true },
                { href: DANOVA_LINKS.linkedin, label: 'LinkedIn profile', Icon: Linkedin, external: true },
                { href: DANOVA_LINKS.paperza, label: 'Hire on Paperza', Icon: Briefcase, external: true },
                { href: DANOVA_LINKS.behance, label: 'Behance portfolio', Icon: ArrowUpRight, external: true },
              ].map(({ href, label, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  title={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-200 transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <a
                href={DANOVA_LINKS.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 text-xs font-medium text-slate-400 transition-colors hover:text-white"
              >
                Behance · Paperza · LinkedIn
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="danova-portrait-ring rounded-full p-1.5">
              <div className="h-72 w-72 overflow-hidden rounded-full bg-[#0B132B] sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px]">
                <img
                  src={FOUNDER_PHOTO}
                  alt="Amoo Daniel Damilare, Website Designer and founder of Danova"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Danova brand introduction */}
      <section
        id="brand-intro"
        data-section="3"
        className="border-b border-white/[0.07] bg-[#080D20]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-[#38BDF8]">Brand Introduction</p>
              <h2 className="font-display mt-3 text-3xl font-bold leading-snug tracking-tight text-white sm:text-4xl">
                Websites built with{' '}
                <span className="danova-gradient-text">intentional structure</span>, tailored visual
                identity, and zero recycled template look.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-300 lg:col-span-4">
              A website is often the first place a prospective customer decides whether to trust
              your business. Danova focuses on clear hierarchy, calm typography, and responsive
              execution across every screen.
            </p>
          </div>

          <dl className="mt-12 grid gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: String(ALL_PROJECTS.length), label: 'Original portfolio designs you can inspect in full resolution' },
              { value: '5', label: 'Portfolio categories: SaaS (13), Landing Pages (13), WordPress (10), Wix (10) & Shopify (18)' },
              { value: '1-on-1', label: 'Direct collaboration with founder Amoo Daniel Damilare' },
              { value: '100%', label: 'Unmodified original designs paired with platform notes' },
            ].map((item) => (
              <div key={item.label}>
                <dt className="font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">
                  {item.value}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SECTION 4: About Danova */}
      <section id="about" data-section="4" className="border-b border-white/[0.07]">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#38BDF8]">About Danova</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A focused website design studio built for growing brands.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-slate-300 lg:col-span-7">
            <p>
              Danova exists to help independent businesses, service practices, studios, publishers,
              and growing brands present their work online with clarity and polish. Instead of
              forcing every company into the same layout shell, each project begins with the
              business itself: who visits, what questions they ask, and what action matters most.
            </p>
            <p>
              Whether designing a structured corporate or editorial WordPress website, a visual-led
              Wix Studio site with bookings or CMS filtering, or a focused conversion landing page,
              Danova brings consistent craft, readable typography, and honest communication from
              first conversation to final handover.
            </p>
            <div className="grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
              {[
                { title: 'WordPress Sites', desc: 'Credible company, publishing, charity, and listing web systems.' },
                { title: 'Wix & Wix Studio', desc: 'Visual-led studios, coaching, hospitality, and boutique stores.' },
                { title: 'Landing Pages', desc: 'Single-goal lead-capture pages built for clear action.' },
              ].map((block) => (
                <div key={block.title}>
                  <h3 className="font-display text-sm font-semibold text-white">{block.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{block.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Founder profile */}
      <section
        id="founder"
        data-section="5"
        className="border-b border-white/[0.07] bg-[#080D20]"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#38BDF8]/25 bg-[#0B132B] p-2">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                <img
                  src={FOUNDER_PHOTO}
                  alt="Portrait of Amoo Daniel Damilare, Founder of Danova"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#38BDF8]">Founder Profile</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Turning clear ideas into{' '}
              <span className="danova-gradient-text">refined websites</span>.
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-300">
              Amoo Daniel Damilare · Website Designer · Founder of Danova
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              As the Website Designer behind Danova, I focus on translating a business’s offer into
              a clean, coherent, and responsive digital presence. My work centers on visual
              hierarchy, thoughtful typography, balanced color systems, and intuitive page flow so
              visitors never have to guess where to click or what a brand stands for.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              I prefer showing real design work over making inflated claims. Every project in the
              54-design showcase below is presented as its original uploaded design image alongside
              clear notes on the platform stack best suited to build and maintain it.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="danova-card rounded-xl p-4">
                <p className="text-xs text-slate-400">Role</p>
                <p className="font-display mt-1 text-sm font-semibold text-white">Website Designer</p>
              </div>
              <div className="danova-card rounded-xl p-4">
                <p className="text-xs text-slate-400">Studio</p>
                <p className="font-display mt-1 text-sm font-semibold text-white">Danova</p>
              </div>
              <div className="danova-card rounded-xl p-4">
                <p className="text-xs text-slate-400">Working Style</p>
                <p className="font-display mt-1 text-sm font-semibold text-white">Direct &amp; Detail-Led</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={DANOVA_LINKS.paperza}
                target="_blank"
                rel="noopener noreferrer"
                className="danova-gradient-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap"
              >
                Hire on Paperza
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={DANOVA_LINKS.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#38BDF8]/50 hover:text-white"
              >
                Behance
              </a>
              <a
                href={DANOVA_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#38BDF8]/50 hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={DANOVA_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#38BDF8]/50 hover:text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: My Professional CV */}
      <section
        id="cv"
        data-section="6"
        className="danova-cv-aura relative overflow-hidden border-b border-white/[0.07]"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#38BDF8]">
              Curriculum Vitae · PDF Document
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              My Professional <span className="danova-gradient-text">CV</span>
            </h2>
            <p className="font-display mt-3 text-lg font-medium text-slate-200 sm:text-xl">
              Discover My Experience, Skills &amp; Professional Journey.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              Review Amoo Daniel Damilare’s complete resume covering freelance website design at
              Danova, technical and professional skills, education, and areas of interest. Download
              a copy for your records or inspect the full PDF directly in a new tab.
            </p>

            <dl className="mt-8 divide-y divide-white/[0.08] border-t border-b border-white/[0.08] text-sm">
              <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-xs text-slate-400">Document</dt>
                <dd className="font-medium text-white tabular-nums">
                  PDF · 2 Pages · December 2026
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-xs text-slate-400">Core focus</dt>
                <dd className="font-medium text-white">
                  Website Design · WordPress · Wix · Landing Pages
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-xs text-slate-400">Location</dt>
                <dd className="font-medium text-white">Nigeria</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={FOUNDER_CV}
                download={FOUNDER_CV_FILENAME}
                className="danova-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                Download My CV
              </a>
              <a
                href={FOUNDER_CV}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-100 whitespace-nowrap transition-colors hover:border-[#38BDF8]/60 hover:text-white"
              >
                <ExternalLink className="h-4 w-4" />
                View CV
              </a>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Official PDF copy · toggle Page 1 and Page 2 on the preview or click to open full size.
            </p>
          </div>

          <div className="lg:col-span-6">
            <CvPreviewCard />
          </div>
        </div>
      </section>

      {/* SECTION 7: Mission, vision and values */}
      <section
        id="mission-vision-values"
        data-section="7"
        className="border-b border-white/[0.07] bg-[#080D20]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <p className="text-sm font-medium text-[#38BDF8]">Mission, Vision &amp; Values</p>
          <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The principles behind every layout we deliver.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="danova-card rounded-2xl p-7">
              <p className="text-xs font-medium text-[#38BDF8]">Mission</p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-white">
                Make businesses unmistakable and easy to trust online.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Design clear, well-structured, responsive websites tailored to each client’s exact
                industry and audience — giving visitors a smooth path to read, browse, and reach
                out.
              </p>
            </div>
            <div className="danova-card rounded-2xl p-7">
              <p className="text-xs font-medium text-[#A78BFA]">Vision</p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-white">
                Raise the standard for thoughtful independent website design.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Build Danova into a globally respected design studio recognized for restraint,
                originality, transparent communication, and work that holds up long after launch.
              </p>
            </div>
          </div>

          <div className="mt-12 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
            {STUDIO_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="grid gap-3 py-5 md:grid-cols-12 md:items-baseline"
              >
                <span className="font-mono text-xs tabular-nums text-[#38BDF8] md:col-span-1">
                  0{idx + 1}.
                </span>
                <h3 className="font-display text-lg font-semibold text-white md:col-span-4">
                  {val.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300 md:col-span-7">{val.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Services */}
      <section
        id="services"
        data-section="8"
        className="border-b border-white/[0.07]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#38BDF8]">Services</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What Danova <span className="danova-gradient-text">Designs</span>
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Focused website design services covering WordPress and Elementor, Wix and Wix Studio,
              conversion-focused landing pages, and responsive website redesigns.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {STUDIO_SERVICES.map((svc, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              const targetMeta = CATEGORY_META.find((c) => c.id === svc.targetCategory);
              return (
                <div
                  key={svc.title}
                  className="danova-card flex flex-col justify-between gap-6 rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="danova-icon-ring flex h-11 w-11 items-center justify-center rounded-full text-[#38BDF8]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-slate-500">
                        {svc.number}
                      </span>
                    </div>
                    <h3 className="font-display mt-5 text-xl font-semibold text-white">
                      {svc.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{svc.summary}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-white/[0.08] pt-4 text-xs text-slate-400">
                      {svc.deliverables.map((d) => (
                        <li key={d}>· {d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => onJumpToCategory(svc.targetCategory)}
                      className="cursor-pointer text-xs font-semibold text-[#38BDF8] hover:underline"
                    >
                      See {targetMeta?.count ?? ''} {targetMeta?.shortLabel ?? ''} projects
                    </button>
                    <button
                      type="button"
                      onClick={() => onEnquireCategory(svc.targetCategory)}
                      className="cursor-pointer text-xs font-medium text-slate-300 hover:text-white"
                    >
                      Enquire →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9: Platforms and expertise */}
      <section
        id="platforms"
        data-section="9"
        className="border-b border-white/[0.07] bg-[#080D20]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#38BDF8]">Platforms &amp; Focus Areas</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Platforms &amp; Design <span className="danova-gradient-text">Expertise</span>
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Select any platform focus below to jump straight to its portfolio designs.
              We describe real scope and platform fit instead of arbitrary percentage bars.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {STUDIO_PLATFORMS.map((plat) => (
              <button
                key={plat.name}
                type="button"
                onClick={() => onJumpToCategory(plat.category)}
                className="danova-card group flex cursor-pointer items-start gap-4 rounded-2xl p-5 text-left"
              >
                <div className="danova-icon-ring font-mono flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-semibold text-white">
                  {plat.code}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-white group-hover:text-[#38BDF8]">
                      {plat.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38BDF8]" />
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-300">{plat.bestFor}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{plat.focus}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: Portfolio introduction and category navigation */}
      <section
        id="portfolio"
        data-section="10"
        className="border-b border-white/[0.07]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#38BDF8]">
                Selected Showcase · {ALL_PROJECTS.length} Original Portfolio Designs
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Website Design <span className="danova-gradient-text">Portfolio</span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Five categories — eighteen Shopify stores, ten WordPress websites, ten Wix websites, three
                landing pages, and thirteen SaaS &amp; Technology designs. Every card displays the original design image
                unmodified. Select any project to view the full-resolution image with width
                controls and platform notes, or use Open Image to inspect the file directly.
              </p>
            </div>
            <p className="font-mono text-xs tabular-nums text-slate-400">
              Showing {totalMatching} of {ALL_PROJECTS.length} projects
            </p>
          </div>

          {/* Featured Projects Showcase (4 Curated Concepts) */}
          <div className="mt-12 mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs font-semibold text-[#38BDF8] uppercase tracking-wider">Curated Spotlight</p>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">Featured Design Concepts</h3>
              </div>
              <span className="text-xs text-slate-400">SaaS &amp; Landing Pages Priority</span>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {['clenergia', 'apexsaas', 'landing-epargne', 'landing-viral'].map((slug) => {
                const p = ALL_PROJECTS.find((item) => item.slug === slug);
                if (!p) return null;
                return (
                  <div
                    key={p.slug}
                    onClick={() => onOpenProject(p.slug)}
                    className="danova-card group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl p-4 transition-all hover:border-[#38BDF8]/50"
                  >
                    <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#0B132B]">
                      <img
                        src={p.image}
                        alt={p.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-4 flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block rounded-full bg-[#38BDF8]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#38BDF8]">
                            {p.categoryLabel}
                          </span>
                          <span className="text-[10px] text-slate-400">Concept</span>
                        </div>
                        <h4 className="font-display mt-2 text-base font-semibold text-white group-hover:text-[#38BDF8]">
                          {p.name}
                        </h4>
                        <p className="mt-1 text-xs text-slate-400 line-clamp-2">{p.shortDescription}</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 text-xs font-semibold text-white">
                        <span>View Design</span>
                        <ArrowUpRight className="h-4 w-4 text-[#38BDF8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#060A18] p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => onSelectCategory('all')}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeCategory === 'all'
                    ? 'danova-gradient-btn text-white'
                    : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                All ({ALL_PROJECTS.length})
              </button>
              {CATEGORY_META.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    activeCategory === cat.id
                      ? 'danova-gradient-btn text-white'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {cat.shortLabel} ({cat.count})
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search name, industry, platform..."
                aria-label="Search 54 portfolio projects"
                className="w-full rounded-xl border border-white/12 bg-[#060A18] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-4 text-xs text-slate-400">
            <span className="font-medium text-slate-300">Jump to section:</span>
            {CATEGORY_META.map((cat) => (
              <a
                key={cat.sectionId}
                href={`#${cat.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  onJumpToCategory(cat.id);
                }}
                className="transition-colors hover:text-[#38BDF8]"
              >
                {cat.label} ({cat.count})
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
