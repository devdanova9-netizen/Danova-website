import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronLeft, ExternalLink, Info } from 'lucide-react';
import type { CaseStudyDetail, PortfolioProject } from '../types';

interface CaseStudyViewProps {
  project: PortfolioProject;
  study: CaseStudyDetail;
  onBack: () => void;
  onOpenProject: (slug: string) => void;
  onRequestSimilar: (project: PortfolioProject) => void;
}

export function CaseStudyView({
  project,
  study,
  onBack,
  onOpenProject,
  onRequestSimilar,
}: CaseStudyViewProps) {
  const hasNote = project.platformVerification.status === 'Verified with note';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug]);

  return (
    <div className="min-h-screen bg-[#060A18] text-[#EEF2FF]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060A18]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-slate-300 whitespace-nowrap transition-colors hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Danova
          </button>
          <button
            type="button"
            onClick={() => onOpenProject(project.slug)}
            className="danova-gradient-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white whitespace-nowrap"
          >
            View Full Design
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-14 lg:py-20">
        <p className="text-sm text-slate-400">
          Case Study · {project.categoryLabel} · {project.industry}
        </p>
        <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          {project.name}: {study.headline}
        </h1>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/12 bg-[#0B132B] p-3">
          <div className="max-h-[580px] overflow-y-auto rounded-xl border border-white/10 bg-[#060A18]">
            <img
              src={project.image}
              alt={`${project.name} — ${project.categoryLabel} portfolio design`}
              referrerPolicy="no-referrer"
              decoding="async"
              className="block h-auto w-full"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 py-1 text-xs text-slate-400">
            <span className="font-mono text-[11px] text-slate-400 break-all">
              {project.filename} · Scroll to preview
            </span>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={project.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
              >
                Open Image
                <ExternalLink className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => onOpenProject(project.slug)}
                className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#38BDF8] hover:underline"
              >
                Open Full Image Viewer
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-12 md:grid-cols-12">
          <div className="space-y-8 md:col-span-8">
            <section>
              <h2 className="font-display text-2xl font-semibold text-white">Project overview</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">{study.brief}</p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-white">Target audience</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">{study.audience}</p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-white">
                Platform compatibility &amp; notes
              </h2>
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold">
                {hasNote ? (
                  <>
                    <Info className="h-4 w-4 text-amber-300" />
                    <span className="text-amber-300">{project.platformVerification.status}</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[#38BDF8]" />
                    <span className="text-[#38BDF8]">{project.platformVerification.status}</span>
                  </>
                )}
              </div>
              <p className="mt-2 text-sm font-medium text-white">
                Recommended stack: {project.platformVerification.recommendedStack}
              </p>
              <p className="mt-2 text-base leading-relaxed text-slate-300">
                {project.platformVerification.rationale}
              </p>
              {project.platformVerification.note && (
                <p className="mt-3 rounded-xl border border-amber-300/20 bg-amber-400/[0.06] p-4 text-sm leading-relaxed text-amber-100/90">
                  {project.platformVerification.note}
                </p>
              )}
              {project.fileNote && (
                <p className="mt-3 rounded-xl border border-white/12 bg-[#0B132B] p-4 text-sm leading-relaxed text-slate-300">
                  {project.fileNote}
                </p>
              )}
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-white">
                Structural &amp; layout decisions
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                {study.structuralDecisions.map((item, i) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#38BDF8]">0{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-white">
                Color &amp; visual rationale
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {study.visualRationale}
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-white">Design highlights</h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                {study.highlights.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#0B132B] p-6">
              <p className="text-xs font-medium text-[#38BDF8]">Key takeaway</p>
              <p className="mt-2 text-base leading-relaxed text-white">{study.designTakeaway}</p>
            </section>
          </div>

          <aside className="space-y-6 md:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-[#0B132B] p-6">
              <h3 className="font-display text-base font-semibold text-white">Design details</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="border-b border-white/[0.08] pb-2.5">
                  <dt className="text-xs text-slate-400">
                    {project.category === 'saas' || project.category === 'landing-pages'
                      ? 'Niche'
                      : 'Platform'}
                  </dt>
                  <dd className="mt-0.5 text-white">{project.categoryLabel}</dd>
                </div>
                <div className="border-b border-white/[0.08] pb-2.5">
                  <dt className="text-xs text-slate-400">Platform check</dt>
                  <dd className="mt-0.5 text-white">{project.platformVerification.status}</dd>
                </div>
                <div className="border-b border-white/[0.08] pb-2.5">
                  <dt className="text-xs text-slate-400">Industry</dt>
                  <dd className="mt-0.5 text-white">{project.industry}</dd>
                </div>
                <div className="border-b border-white/[0.08] pb-2.5">
                  <dt className="text-xs text-slate-400">Visual direction</dt>
                  <dd className="mt-0.5 text-white">{project.designDirection}</dd>
                </div>
                <div className="border-b border-white/[0.08] pb-2.5">
                  <dt className="text-xs text-slate-400">Typography</dt>
                  <dd className="mt-0.5 text-white">{project.typographyStyle}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-400">Image file</dt>
                  <dd className="mt-0.5 font-mono text-xs text-slate-300 break-all">
                    {project.filename}
                  </dd>
                </div>
              </dl>
            </div>

            <div
              data-demo={project.slug}
              className="rounded-2xl border border-white/10 bg-[#0B132B] p-6"
            >
              <h3 className="font-display text-base font-semibold text-white">Color tokens</h3>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                {[
                  { label: 'Canvas', hex: project.palette.bg, cls: 'bg-[var(--d-bg)]' },
                  { label: 'Surface', hex: project.palette.surface, cls: 'bg-[var(--d-surface)]' },
                  { label: 'Ink', hex: project.palette.ink, cls: 'bg-[var(--d-ink)]' },
                  { label: 'Accent', hex: project.palette.accent, cls: 'bg-[var(--d-accent)]' },
                ].map((sw) => (
                  <div key={sw.label} className="overflow-hidden rounded-lg border border-white/12">
                    <div className={`h-12 w-full ${sw.cls}`} />
                    <div className="bg-[#060A18] px-2.5 py-2">
                      <p className="font-medium text-white">{sw.label}</p>
                      <p className="font-mono text-[11px] text-slate-400">{sw.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRequestSimilar(project)}
              className="danova-gradient-btn w-full cursor-pointer rounded-xl px-5 py-3 text-sm font-semibold text-white"
            >
              Enquire About a Similar Site
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
}
