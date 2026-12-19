import { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Globe,
  ImageOff,
  Info,
  X,
} from 'lucide-react';
import { ALL_PROJECTS } from '../data/projects';
import { isSafeUrl } from '../lib/cmsService';
import type { PortfolioProject } from '../types';

type ViewMode = 'fit-width' | 'wide' | 'fit-screen' | 'actual';

interface ProjectImageViewerProps {
  project: PortfolioProject;
  prevProject: PortfolioProject;
  nextProject: PortfolioProject;
  totalCount?: number;
  onBack: () => void;
  onOpenProject: (slug: string) => void;
  onOpenCaseStudy: (slug: string) => void;
  onRequestSimilar: (project: PortfolioProject) => void;
}

const VIEW_MODES: { id: ViewMode; label: string; shortLabel: string }[] = [
  { id: 'fit-width', label: 'Fit Width', shortLabel: 'Fit' },
  { id: 'wide', label: 'Wide', shortLabel: 'Wide' },
  { id: 'fit-screen', label: 'Fit Screen', shortLabel: 'Screen' },
  { id: 'actual', label: 'Original Size', shortLabel: '100%' },
];

export function ProjectImageViewer({
  project,
  prevProject,
  nextProject,
  totalCount: totalCountProp,
  onBack,
  onOpenProject,
  onOpenCaseStudy,
  onRequestSimilar,
}: ProjectImageViewerProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('fit-width');
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);
  const [showTop, setShowTop] = useState(false);

  const totalCount = totalCountProp ?? ALL_PROJECTS.length;
  const safeLiveUrl = project.liveUrl && isSafeUrl(project.liveUrl) ? project.liveUrl : '';
  const extraScreenshots = (project.screenshots || []).filter((u) => isSafeUrl(u));
  const hasPlatformNote = project.platformVerification.status === 'Verified with note';
  const indexLabel = String(project.index).padStart(2, '0');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setImageError(false);
    setDimensions(null);
    setViewMode('fit-width');
  }, [project.slug]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'Escape') {
        if (detailsOpen) {
          setDetailsOpen(false);
        } else {
          onBack();
        }
      } else if (e.key === 'ArrowLeft') {
        onOpenProject(prevProject.slug);
      } else if (e.key === 'ArrowRight') {
        onOpenProject(nextProject.slug);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailsOpen, nextProject.slug, onBack, onOpenProject, prevProject.slug]);

  const stageWrapperClass =
    viewMode === 'actual'
      ? 'overflow-x-auto px-3 py-6 sm:px-6 lg:py-8'
      : 'px-3 py-6 sm:px-6 lg:px-10 lg:py-8';

  const frameClass =
    viewMode === 'fit-width'
      ? 'mx-auto w-full max-w-5xl'
      : viewMode === 'wide'
        ? 'mx-auto w-full max-w-[1440px]'
        : viewMode === 'fit-screen'
          ? 'mx-auto flex w-fit max-w-full justify-center'
          : 'mx-auto w-fit';

  const imageClass =
    viewMode === 'fit-screen'
      ? 'block h-auto max-h-[calc(100vh-8.5rem)] w-auto max-w-full'
      : viewMode === 'actual'
        ? 'block h-auto w-auto max-w-none'
        : 'block h-auto w-full';

  return (
    <div className="min-h-screen bg-[#060A18] text-[#EEF2FF]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060A18]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-white/12 px-2.5 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#38BDF8]/50 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Danova</span>
              <span className="sm:hidden">Back</span>
            </button>
            <div className="min-w-0 border-l border-white/10 pl-3">
              <h1 className="font-display truncate text-sm font-semibold text-white sm:text-base">
                {project.name}
              </h1>
              <p className="truncate font-mono text-[11px] text-slate-400">
                Portfolio Concept · {project.categoryLabel}
                <span className="hidden md:inline"> · {project.industry}</span>
              </p>
            </div>
          </div>

          <div
            role="group"
            aria-label="Image view size"
            className="hidden shrink-0 items-center gap-0.5 rounded-lg border border-white/10 bg-[#0B132B] p-1 xl:inline-flex"
          >
            {VIEW_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                aria-pressed={viewMode === mode.id}
                onClick={() => setViewMode(mode.id)}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  viewMode === mode.id
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div className="inline-flex items-center overflow-hidden rounded-lg border border-white/12">
              <button
                type="button"
                onClick={() => onOpenProject(prevProject.slug)}
                aria-label={`Previous project: ${prevProject.name}`}
                title={`Previous: ${prevProject.name}`}
                className="flex h-8 w-8 cursor-pointer items-center justify-center text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenProject(nextProject.slug)}
                aria-label={`Next project: ${nextProject.name}`}
                title={`Next: ${nextProject.name}`}
                className="flex h-8 w-8 cursor-pointer items-center justify-center border-l border-white/12 text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              aria-expanded={detailsOpen}
              onClick={() => setDetailsOpen((open) => !open)}
              className={`hidden h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap transition-colors sm:inline-flex ${
                detailsOpen
                  ? 'border-[#38BDF8]/60 bg-[#38BDF8]/15 text-white'
                  : 'border-white/12 text-slate-200 hover:border-[#38BDF8]/50 hover:text-white'
              }`}
            >
              <Info className="h-3.5 w-3.5" />
              Details
            </button>

            <a
              href={project.image}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-8 shrink-0 items-center gap-1.5 rounded-lg border border-white/12 px-3 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#38BDF8]/50 hover:text-white md:inline-flex"
            >
              Open Image
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <a
              href={project.image}
              download={project.filename}
              aria-label={`Download ${project.filename}`}
              title={`Download ${project.filename}`}
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-white lg:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => onRequestSimilar(project)}
              className="danova-gradient-btn inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg px-3 text-xs font-semibold text-white whitespace-nowrap"
            >
              <span className="hidden sm:inline">Request Similar</span>
              <span className="sm:hidden">Enquire</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-[#080D20]/95 px-4 py-2 sm:px-6 xl:hidden">
          <div
            role="group"
            aria-label="Image view size"
            className="inline-flex items-center gap-0.5 rounded-lg border border-white/10 bg-[#060A18] p-0.5"
          >
            {VIEW_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                aria-pressed={viewMode === mode.id}
                onClick={() => setViewMode(mode.id)}
                className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                  viewMode === mode.id
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {mode.shortLabel}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-expanded={detailsOpen}
              onClick={() => setDetailsOpen((open) => !open)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap sm:hidden ${
                detailsOpen
                  ? 'border-[#38BDF8]/60 bg-[#38BDF8]/15 text-white'
                  : 'border-white/12 text-slate-200'
              }`}
            >
              <Info className="h-3 w-3" />
              Details
            </button>
            <a
              href={project.image}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-white/12 px-2.5 py-1 text-[11px] font-medium text-slate-200 whitespace-nowrap hover:border-[#38BDF8]/50 hover:text-white md:hidden"
            >
              Open Image
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={project.image}
              download={project.filename}
              className="inline-flex items-center gap-1 rounded-md border border-white/12 px-2.5 py-1 text-[11px] font-medium text-slate-200 whitespace-nowrap hover:border-[#38BDF8]/50 hover:text-white lg:hidden"
            >
              <Download className="h-3 w-3" />
              Download
            </a>
          </div>
        </div>
      </header>

      <main className={stageWrapperClass}>
        {imageError ? (
          <div className="mx-auto flex max-w-xl flex-col items-center justify-center rounded-2xl border border-white/12 bg-[#0B132B] px-6 py-20 text-center">
            <ImageOff className="h-8 w-8 text-slate-400" />
            <h2 className="font-display mt-4 text-lg font-semibold text-white">
              Unable to display this image
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Try opening the original file directly in a new tab or downloading it below.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={project.image}
                target="_blank"
                rel="noopener noreferrer"
                className="danova-gradient-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white"
              >
                Open Image Directly
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={project.image}
                download={project.filename}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-slate-200 hover:border-[#38BDF8]/50"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </div>
          </div>
        ) : (
          <figure className={frameClass}>
            <div className="border border-white/10 bg-[#0B132B] shadow-2xl">
              <img
                key={project.image}
                src={project.image}
                alt={`${project.name} — ${project.categoryLabel} portfolio design`}
                referrerPolicy="no-referrer"
                decoding="async"
                onError={() => setImageError(true)}
                onLoad={(e) => {
                  const img = e.currentTarget;
                  if (img.naturalWidth && img.naturalHeight) {
                    setDimensions({ width: img.naturalWidth, height: img.naturalHeight });
                  }
                }}
                className={imageClass}
              />
            </div>
            <figcaption className="sr-only">
              Original unmodified {project.categoryLabel} design for {project.name} ({project.filename}).
            </figcaption>
          </figure>
        )}

        {extraScreenshots.length > 0 && (
          <section className="mx-auto mt-10 max-w-5xl border-t border-white/10 pt-8">
            <h2 className="font-display text-lg font-semibold text-white">
              Additional Project Screenshots
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {extraScreenshots.map((shotUrl, i) => (
                <a
                  key={`${shotUrl}-${i}`}
                  href={shotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="overflow-hidden rounded-xl border border-white/10 bg-[#0B132B] transition-colors hover:border-[#38BDF8]/50"
                >
                  <img
                    src={shotUrl}
                    alt={`${project.name} screenshot ${i + 1}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-auto w-full object-cover"
                  />
                </a>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-white/10 bg-[#080D20]">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono text-slate-300 break-all">{project.filename}</span>
              {dimensions && (
                <span className="font-mono tabular-nums text-slate-500">
                  {dimensions.width} × {dimensions.height} px
                </span>
              )}
              <span className="text-slate-500">Original unmodified image</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={project.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#38BDF8] hover:text-[#7DD3FC]"
              >
                Open original image
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={project.image}
                download={project.filename}
                className="inline-flex items-center gap-1 font-medium text-slate-300 hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </div>
          </div>

          <div className="grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-3 sm:items-center">
            <button
              type="button"
              onClick={() => onOpenProject(prevProject.slug)}
              className="danova-card flex cursor-pointer items-center gap-2 rounded-xl px-4 py-3 text-left"
            >
              <ChevronLeft className="h-4 w-4 shrink-0 text-[#38BDF8]" />
              <div className="min-w-0">
                <p className="text-[11px] text-slate-400">Previous</p>
                <p className="truncate text-sm font-medium text-white">{prevProject.name}</p>
              </div>
            </button>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => onRequestSimilar(project)}
                className="danova-gradient-btn inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap sm:w-auto"
              >
                Request a Similar Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenProject(nextProject.slug)}
              className="danova-card flex cursor-pointer items-center justify-end gap-2 rounded-xl px-4 py-3 text-right"
            >
              <div className="min-w-0">
                <p className="text-[11px] text-slate-400">Next</p>
                <p className="truncate text-sm font-medium text-white">{nextProject.name}</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#38BDF8]" />
            </button>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed right-5 bottom-5 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0B132B]/95 text-slate-100 shadow-lg backdrop-blur-md transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {detailsOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setDetailsOpen(false)}
            className="fixed inset-0 top-16 z-40 bg-[#030611]/65 backdrop-blur-[2px]"
          />
          <aside
            aria-label={`${project.name} project details`}
            className="fixed top-16 right-0 bottom-0 z-50 w-full max-w-md overflow-y-auto border-l border-white/12 bg-[#080D20] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <p className="font-mono text-xs tabular-nums text-[#38BDF8]">
                  #{indexLabel} / {totalCount} · {project.categoryLabel}
                </p>
                <h2 className="font-display mt-1 text-xl font-bold text-white">{project.name}</h2>
                <p className="mt-0.5 text-xs text-slate-400">{project.industry}</p>
              </div>
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                aria-label="Close details panel"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:border-[#38BDF8]/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-6 text-sm">
              <p className="leading-relaxed text-slate-300">{project.shortDescription}</p>

              {project.fileNote && (
                <div className="rounded-xl border border-white/12 bg-[#0B132B] p-4">
                  <p className="text-xs font-semibold text-slate-200">File note</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{project.fileNote}</p>
                </div>
              )}

              <dl className="space-y-3 border-t border-white/[0.08] pt-5 text-xs">
                <div>
                  <dt className="text-slate-400">Visual direction</dt>
                  <dd className="mt-0.5 text-sm text-white">{project.designDirection}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Typography style</dt>
                  <dd className="mt-0.5 text-sm text-white">{project.typographyStyle}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Image file</dt>
                  <dd className="mt-0.5 font-mono text-slate-200 break-all">{project.filename}</dd>
                </div>
                {dimensions && (
                  <div>
                    <dt className="text-slate-400">Resolution</dt>
                    <dd className="mt-0.5 font-mono tabular-nums text-slate-200">
                      {dimensions.width} × {dimensions.height} px
                    </dd>
                  </div>
                )}
              </dl>

              <div data-demo={project.slug} className="border-t border-white/[0.08] pt-5">
                <h3 className="font-display text-sm font-semibold text-white">Key colors</h3>
                <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
                  {[
                    { label: 'Canvas', hex: project.palette.bg, cls: 'bg-[var(--d-bg)]' },
                    { label: 'Surface', hex: project.palette.surface, cls: 'bg-[var(--d-surface)]' },
                    { label: 'Ink', hex: project.palette.ink, cls: 'bg-[var(--d-ink)]' },
                    { label: 'Accent', hex: project.palette.accent, cls: 'bg-[var(--d-accent)]' },
                  ].map((sw) => (
                    <div
                      key={sw.label}
                      className="overflow-hidden rounded-lg border border-white/12"
                    >
                      <div className={`h-9 w-full ${sw.cls}`} />
                      <div className="bg-[#060A18] px-2.5 py-1.5">
                        <p className="font-medium text-white">{sw.label}</p>
                        <p className="font-mono text-[10px] text-slate-400">{sw.hex}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <h3 className="font-display text-sm font-semibold text-white">Platform notes</h3>
                <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold">
                  {hasPlatformNote ? (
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
                <p className="mt-2 text-xs font-medium text-white">
                  {project.platformVerification.recommendedStack}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {project.platformVerification.rationale}
                </p>
                {project.platformVerification.note && (
                  <p className="mt-3 rounded-lg border border-amber-300/20 bg-amber-400/[0.06] p-3 text-xs leading-relaxed text-amber-100/90">
                    {project.platformVerification.note}
                  </p>
                )}
              </div>

              <div className="space-y-2.5 border-t border-white/[0.08] pt-5">
                {safeLiveUrl && (
                  <a
                    href={safeLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-2.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Visit Live Demo
                  </a>
                )}
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={project.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#0B132B] px-3 py-2.5 text-xs font-medium text-white hover:border-[#38BDF8]/50"
                  >
                    Open Image
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={project.image}
                    download={project.filename}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#0B132B] px-3 py-2.5 text-xs font-medium text-white hover:border-[#38BDF8]/50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                </div>

                {project.featuredCaseStudy && (
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project.slug)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-medium text-slate-200 hover:border-[#38BDF8]/50 hover:text-white"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Read Case Study
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onRequestSimilar(project)}
                  className="danova-gradient-btn w-full cursor-pointer rounded-xl px-4 py-3 text-xs font-semibold text-white"
                >
                  Enquire About a Similar Site
                </button>
              </div>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}
