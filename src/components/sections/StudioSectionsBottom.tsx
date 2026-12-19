import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronDown,
  Copy,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { DANOVA_LINKS } from '../../constants/assets';
import { ALL_PROJECTS, CASE_STUDIES, CATEGORY_META } from '../../data/projects';
import {
  DESIGN_PROCESS,
  QUALITY_STANDARDS,
  STUDIO_FAQS,
  TOOLS_APPROACH,
  WHY_DANOVA,
} from '../../data/studioContent';
import { isSafeUrl, submitPublicEnquiry } from '../../lib/cmsService';
import type { PortfolioProject } from '../../types';
import type { CmsTestimonialRecord, SiteContentSettings } from '../../types/cms';
import { DanovaLogo } from '../DanovaLogo';
import { TestimonialsSection } from '../TestimonialsSection';

export interface ContactPrefill {
  categoryLabel: string;
  note: string;
  nonce: number;
}

interface StudioSectionsBottomProps {
  projects?: PortfolioProject[];
  cmsTestimonials?: CmsTestimonialRecord[];
  siteSettings?: SiteContentSettings | null;
  onOpenProject: (slug: string) => void;
  onOpenCaseStudy: (slug: string) => void;
  prefill: ContactPrefill | null;
}

export function StudioSectionsBottom({
  projects = ALL_PROJECTS,
  cmsTestimonials = [],
  siteSettings,
  onOpenProject,
  onOpenCaseStudy,
  prefill,
}: StudioSectionsBottomProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [platform, setPlatform] = useState('WordPress Website');
  const [timeline, setTimeline] = useState('Flexible / Exploring');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [enquirySaved, setEnquirySaved] = useState(false);

  const primaryEmail = siteSettings?.contactPrimaryEmail || DANOVA_LINKS.emailPrimary;
  const secondaryEmail = siteSettings?.contactSecondaryEmail || DANOVA_LINKS.emailSecondary;
  const whatsappUrl =
    siteSettings?.contactWhatsappUrl && isSafeUrl(siteSettings.contactWhatsappUrl)
      ? siteSettings.contactWhatsappUrl
      : DANOVA_LINKS.whatsapp;

  useEffect(() => {
    if (!prefill) return;
    setPlatform(prefill.categoryLabel);
    setMessage((prev) => (prev.trim() ? prev : prefill.note));
    setPreparedBrief(null);
    setEnquirySaved(false);
  }, [prefill]);

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => undefined);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 2000);
  };

  const handlePrepareEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedCompany = company.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setFormError('Please fill in your name, email address, and a short project summary.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setSubmitting(true);
    const brief = [
      `Project Enquiry for Danova`,
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      ...(trimmedCompany ? [`Company: ${trimmedCompany}`] : []),
      `Project Type: ${platform}`,
      `Timeline: ${timeline}`,
      ``,
      `Details:`,
      trimmedMsg,
    ].join('\n');

    try {
      await submitPublicEnquiry({
        fullName: trimmedName,
        email: trimmedEmail,
        company: trimmedCompany,
        serviceRequested: platform,
        timeline,
        message: trimmedMsg,
      });
      setEnquirySaved(true);
      setPreparedBrief(brief);
    } catch (err) {
      setEnquirySaved(false);
      setFormError(
        err instanceof Error
          ? err.message
          : 'Could not save your enquiry right now. Please try again or reach out directly via email or WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = preparedBrief
    ? `mailto:${primaryEmail},${secondaryEmail}?subject=${encodeURIComponent(
        `Website Project Enquiry — ${platform} (${fullName.trim()})`
      )}&body=${encodeURIComponent(preparedBrief)}`
    : '#contact';

  const whatsappHref = preparedBrief
    ? `${DANOVA_LINKS.whatsappBase}?text=${encodeURIComponent(preparedBrief)}`
    : whatsappUrl;

  return (
    <>
      {/* SECTION 15: Featured project case studies */}
      <section
        id="case-studies"
        data-section="15"
        className="border-b border-white/[0.07]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-2xl danova-reveal">
            <p className="text-sm font-medium text-[#38BDF8]">Featured Case Studies</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Inside Four Selected <span className="danova-gradient-text">Website Designs</span>
            </h2>
            <p className="mt-3 text-base text-slate-300">
              In-depth breakdowns spanning WordPress, Wix, and the landing pages niche — documenting
              platform notes, structural decisions, typography, color tokens, and key design highlights.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {CASE_STUDIES.map((study, idx) => {
              const project = projects.find((p) => p.slug === study.slug);
              if (!project) return null;
              return (
                <article
                  key={study.slug}
                  className="danova-card danova-reveal grid items-stretch gap-6 overflow-hidden rounded-2xl p-5 lg:grid-cols-12 lg:p-6"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <a
                    href={`#/project/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenProject(project.slug);
                    }}
                    aria-label={`View full design for ${project.name}`}
                    className="group aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#0B132B] lg:col-span-5 lg:aspect-auto lg:min-h-[260px]"
                  >
                    <img
                      src={project.image}
                      alt={`${project.name} — ${project.categoryLabel} portfolio design`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </a>
                  <div className="flex flex-col justify-between gap-5 lg:col-span-7">
                    <div>
                      <p className="text-xs text-slate-400">
                        Case Study 0{idx + 1} · {project.categoryLabel} · {project.industry} ·{' '}
                        {project.platformVerification.status}
                      </p>
                      <h3 className="font-display mt-2 text-2xl font-semibold text-white">
                        {project.name} — {study.headline}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">{study.brief}</p>
                      <p className="mt-3 text-xs text-slate-400">
                        Typography: {project.typographyStyle} · Direction: {project.designDirection}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-4">
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project.slug)}
                        className="danova-gradient-btn cursor-pointer rounded-full px-5 py-2 text-xs font-semibold text-white whitespace-nowrap"
                      >
                        Read Case Study
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenProject(project.slug)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#38BDF8]/50 hover:text-white"
                      >
                        View Full Design
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 15B: First Client Case Study & Redesign Blueprint */}
      <section
        id="client-case-study-strategy"
        className="border-b border-white/[0.07] bg-[#060A18]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="danova-card danova-reveal rounded-3xl p-8 lg:p-12">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#38BDF8]">Strategic Commitment</p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                First Client Case Study &amp; <span className="danova-gradient-text">Redesign Blueprint</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Honesty is the foundation of a trusted design studio. While Danova’s current portfolio of 64 projects consists of original self-initiated concept designs created to demonstrate website design expertise, we have established a rigorous real-world case study framework ready to document our first commissioned business project.
              </p>
            </div>

            <div className="mt-10 grid gap-6 border-t border-white/[0.08] pt-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'A. Business Introduction',
                  desc: 'Documenting the actual business name, industry, online presence, and specific project scope for a real client.',
                },
                {
                  title: 'B. Before the Redesign',
                  desc: 'Analysing authentic legacy site screenshots, usability bottlenecks, and communication friction points.',
                },
                {
                  title: 'C. After the Redesign',
                  desc: 'Showcasing the completed website redesign with improved visual hierarchy, navigation, and clear calls to action.',
                },
                {
                  title: 'D. Design Strategy',
                  desc: 'Detailing identified problems, strategic architectural decisions, and the rationale behind every layout change.',
                },
                {
                  title: 'E. Business Impact',
                  desc: 'Publishing genuine business results (increased enquiries, bookings, or usability improvements) verified by the client.',
                },
                {
                  title: 'F. Project Metadata',
                  desc: 'Recording duration, platform used (Wix, WordPress, Shopify, Zoho, GoDaddy, or Lovable AI), responsibilities, and live site link.',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-[#0B132B] p-6">
                  <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-white/[0.08] pt-8">
              <p className="text-xs text-slate-300">
                Are you a business owner or SaaS founder ready to collaborate on your first real-world website redesign?
              </p>
              <a
                href="#contact"
                className="danova-gradient-btn inline-flex items-center justify-center rounded-full px-6 py-3 text-xs font-semibold text-white whitespace-nowrap"
              >
                Discuss a Real Project →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 16: Website design process */}
      <section
        id="process"
        data-section="16"
        className="border-b border-white/[0.07] bg-[#080D20]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-2xl danova-reveal">
            <p className="text-sm font-medium text-[#38BDF8]">Design Process</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Six clear steps from brief to launch.
            </h2>
          </div>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DESIGN_PROCESS.map((item, idx) => (
              <li
                key={item.step}
                className="danova-card danova-reveal flex flex-col justify-between gap-4 rounded-2xl p-6"
                style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
              >
                <div>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#38BDF8]">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.detail}</p>
                </div>
                <p className="border-t border-white/[0.08] pt-3 text-xs text-slate-400">
                  Deliverable: {item.output}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 17: Why choose Danova */}
      <section
        id="why-danova"
        data-section="17"
        className="border-b border-white/[0.07]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 danova-reveal">
              <p className="text-sm font-medium text-[#38BDF8]">Why Choose Danova</p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Straightforward craft without agency bloat.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Practical reasons businesses choose to work directly with Danova for their website
                design.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              {WHY_DANOVA.map((item, idx) => (
                <div
                  key={item.title}
                  className="border-t border-white/12 pt-5 danova-reveal"
                  style={{ transitionDelay: `${(idx % 2) * 90}ms` }}
                >
                  <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 18: Design quality and performance standards */}
      <section
        id="standards"
        data-section="18"
        className="border-b border-white/[0.07] bg-[#080D20]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-2xl danova-reveal">
            <p className="text-sm font-medium text-[#38BDF8]">Quality &amp; Standards</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Design quality and accessibility standards.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Every page is reviewed against concrete readability, responsiveness, and structure
              checks — rather than invented benchmark percentages.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {QUALITY_STANDARDS.map((std, i) => (
              <div
                key={std.title}
                className="danova-card danova-reveal rounded-2xl p-6"
                style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              >
                <p className="font-mono text-xs tabular-nums text-[#A78BFA]">0{i + 1}.</p>
                <h3 className="font-display mt-3 text-lg font-semibold text-white">{std.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{std.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 19: Tools and working approach */}
      <section
        id="tools"
        data-section="19"
        className="border-b border-white/[0.07]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-2xl danova-reveal">
            <p className="text-sm font-medium text-[#38BDF8]">Tools &amp; Approach</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How projects are organized and crafted.
            </h2>
          </div>
          <div className="mt-10 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
            {TOOLS_APPROACH.map((tool, i) => (
              <div
                key={tool.title}
                className="grid gap-3 py-5 md:grid-cols-12 md:items-baseline danova-reveal"
              >
                <span className="font-mono text-xs tabular-nums text-slate-500 md:col-span-1">
                  0{i + 1}.
                </span>
                <h3 className="font-display text-base font-semibold text-white md:col-span-4">
                  {tool.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300 md:col-span-7">
                  {tool.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 20: Testimonials & Client Feedback */}
      <TestimonialsSection
        cmsTestimonials={cmsTestimonials}
        headingOverride={siteSettings?.testimonialsHeading}
        subheadingOverride={siteSettings?.testimonialsSubheading}
      />

      {/* SECTION 21: Frequently asked questions */}
      <section
        id="faq"
        data-section="21"
        className="border-b border-white/[0.07]"
      >
        <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
          <div className="danova-reveal">
            <p className="text-sm font-medium text-[#38BDF8]">Frequently Asked Questions</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Clear answers before you reach out.
            </h2>
          </div>
          <div className="mt-10 divide-y divide-white/[0.08] border-t border-b border-white/[0.08] danova-reveal danova-delay-1">
            {STUDIO_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-medium text-white transition-colors hover:text-[#38BDF8]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#38BDF8]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-slate-300">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 22: Contact and project enquiry */}
      <section
        id="contact"
        data-section="22"
        className="border-b border-white/[0.07] bg-[#080D20]"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5 danova-reveal">
            <p className="text-sm font-medium text-[#38BDF8]">Contact &amp; Project Enquiry</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let’s talk about your{' '}
              <span className="danova-gradient-text">next website</span>.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Reach out directly to Amoo Daniel Damilare via email, WhatsApp, or any profile below,
              or prepare a structured project brief using the enquiry form.
            </p>

            <div className="mt-8 space-y-3">
              {[
                { key: 'email1', label: 'Primary Email', value: primaryEmail },
                { key: 'email2', label: 'Studio Email', value: secondaryEmail },
              ].map((item) => (
                <div
                  key={item.key}
                  className="danova-card flex items-center justify-between gap-3 rounded-xl px-4 py-3"
                >
                  <a
                    href={`mailto:${item.value}`}
                    className="min-w-0 flex-1 text-left transition-colors hover:text-[#38BDF8]"
                  >
                    <p className="text-[11px] text-slate-400">{item.label}</p>
                    <p className="truncate text-sm font-medium text-white">{item.value}</p>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(item.key, item.value)}
                    aria-label={`Copy ${item.value}`}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/12 px-2.5 py-1.5 text-xs text-slate-300 hover:border-[#38BDF8]/50 hover:text-white"
                  >
                    {copiedKey === item.key ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="danova-gradient-btn inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-white whitespace-nowrap shadow-md shadow-sky-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={DANOVA_LINKS.paperza}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0B132B] px-4 py-3 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-[#38BDF8]/50"
              >
                <Briefcase className="h-4 w-4 text-[#38BDF8]" />
                Hire on Paperza
              </a>
              <a
                href={DANOVA_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0B132B] px-4 py-3 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-[#38BDF8]/50"
              >
                <Linkedin className="h-4 w-4 text-[#38BDF8]" />
                LinkedIn
              </a>
              <a
                href={DANOVA_LINKS.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0B132B] px-4 py-3 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-[#38BDF8]/50"
              >
                <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" />
                Behance
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 danova-reveal danova-delay-1">
            <div className="danova-card rounded-2xl p-6 sm:p-8">
              {preparedBrief ? (
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-semibold text-white">
                    {enquirySaved
                      ? 'Your enquiry has been received!'
                      : 'Your enquiry brief is ready to send'}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Thank you for reaching out to Danova. Your message has been safely saved for
                    Amoo Daniel Damilare to review. You can also follow up instantly via email or
                    WhatsApp below:
                  </p>

                  <pre className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-[#060A18] p-4 font-mono text-xs leading-relaxed text-slate-200 whitespace-pre-wrap">
                    {preparedBrief}
                  </pre>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="danova-gradient-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open in Email App
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap hover:border-[#38BDF8]/50"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText('brief', preparedBrief)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-slate-200 whitespace-nowrap hover:border-[#38BDF8]/50"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedKey === 'brief' ? 'Copied Brief' : 'Copy Brief'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPreparedBrief(null);
                        setEnquirySaved(false);
                        setFullName('');
                        setEmail('');
                        setCompany('');
                        setMessage('');
                      }}
                      className="cursor-pointer px-3 py-2.5 text-xs text-slate-400 hover:text-white"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handlePrepareEnquiry} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Send a project enquiry
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Submit your project brief directly to Danova — Daniel will review and reply via
                      email.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-medium text-slate-300">
                      Full name *
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                      />
                    </label>
                    <label className="block text-xs font-medium text-slate-300">
                      Email address *
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                      />
                    </label>
                    <label className="block text-xs font-medium text-slate-300 sm:col-span-2">
                      Company or brand name (optional)
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your company or startup"
                        className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                      />
                    </label>
                    <label className="block text-xs font-medium text-slate-300">
                      Platform or niche
                      <select
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                      >
                        <optgroup label="Platforms">
                          <option value="Wix Website">Wix Website</option>
                          <option value="WordPress Website">WordPress Website</option>
                          <option value="Shopify Store">Shopify Store</option>
                          <option value="Zoho Website">Zoho Website</option>
                          <option value="GoDaddy Website">GoDaddy Website</option>
                          <option value="Lovable AI Website">Lovable AI Website</option>
                        </optgroup>
                        <optgroup label="Core Niches & Services">
                          <option value="SaaS & Technology">SaaS Website</option>
                          <option value="Real Estate Website">Real Estate Website</option>
                          <option value="Restaurant Website">Restaurant Website</option>
                          <option value="Other Business Website">Other Business Website</option>
                          <option value="Landing Page">Landing Page</option>
                          <option value="Website Redesign">Website Redesign</option>
                        </optgroup>
                      </select>
                    </label>
                    <label className="block text-xs font-medium text-slate-300">
                      Preferred timeline
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                      >
                        <option value="Flexible / Exploring">Flexible / Exploring</option>
                        <option value="Within 1 month">Within 1 month</option>
                        <option value="1–2 months">1–2 months</option>
                        <option value="Upcoming quarter">Upcoming quarter</option>
                      </select>
                    </label>
                  </div>

                  <label className="block text-xs font-medium text-slate-300">
                    Project summary *
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your business, key pages needed, and any portfolio design you liked."
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                    />
                  </label>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-amber-300">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="danova-gradient-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending Enquiry…
                      </>
                    ) : (
                      'Send Project Enquiry'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Polished Footer */}
      <footer className="bg-[#050814]">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <DanovaLogo />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Website design studio founded by Amoo Daniel Damilare, designing SaaS websites, real
                estate websites, restaurant websites, and other business websites.
              </p>
              <p className="mt-3 text-xs text-slate-500">
                All {projects.length} portfolio entries are displayed using the exact original
                uploaded design images across design niches (SaaS &amp; Technology, Landing Pages)
                and website platforms (WordPress, Wix, Shopify), alongside builds on Zoho, GoDaddy,
                and Lovable AI.
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-display text-sm font-semibold text-white">Studio</h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-400">
                <li><a href="#about" className="hover:text-white">About Danova</a></li>
                <li><a href="#founder" className="hover:text-white">Founder Profile</a></li>
                <li><a href="#cv" className="hover:text-white">Professional CV</a></li>
                <li><a href="#services" className="hover:text-white">Services</a></li>
                <li><a href="#case-studies" className="hover:text-white">Case Studies</a></li>
                <li><a href="#process" className="hover:text-white">Process</a></li>
                <li><a href="#faq" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-display text-sm font-semibold text-white">Portfolio</h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-400">
                {CATEGORY_META.map((cat) => (
                  <li key={cat.id}>
                    <a href={`#${cat.sectionId}`} className="hover:text-white">
                      {cat.shortLabel} ({projects.filter((p) => p.category === cat.id).length})
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-semibold text-white">Connect</h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-400">
                <li>
                  <a href={`mailto:${primaryEmail}`} className="hover:text-white">
                    {primaryEmail}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${secondaryEmail}`} className="hover:text-white">
                    {secondaryEmail}
                  </a>
                </li>
                <li>
                  <a href={DANOVA_LINKS.paperza} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    Hire on Paperza
                  </a>
                </li>
                <li>
                  <a href={DANOVA_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={DANOVA_LINKS.behance} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    Behance
                  </a>
                </li>
                <li>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>© 2026 Danova. Founded by Amoo Daniel Damilare, Website Designer.</p>
            <a href="#navigation" className="text-slate-400 hover:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
