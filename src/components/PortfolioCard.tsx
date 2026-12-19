import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Globe, ImageOff } from 'lucide-react';
import { isSafeUrl } from '../lib/cmsService';
import type { PortfolioProject } from '../types';

interface PortfolioCardProps {
  project: PortfolioProject;
  onOpenProject: (slug: string) => void;
}

export function PortfolioCard({ project, onOpenProject }: PortfolioCardProps) {
  const [imageError, setImageError] = useState(false);
  const safeLiveUrl = project.liveUrl && isSafeUrl(project.liveUrl) ? project.liveUrl : '';

  return (
    <article className="danova-card group flex flex-col overflow-hidden rounded-2xl">
      <a
        href={`#/project/${project.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onOpenProject(project.slug);
        }}
        aria-label={`View full design for ${project.name}`}
        className="block border-b border-white/[0.08] bg-[#060A18] p-2.5"
      >
        <div className="mb-2 flex items-center justify-between gap-2 px-1 text-[10px]">
          <span className="font-mono text-slate-400">
            {project.isCmsProject ? project.projectType || 'Portfolio Project' : 'Portfolio Concept'}
          </span>
          <span className="truncate font-mono text-[#38BDF8]">{project.categoryLabel}</span>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B132B]">
          {imageError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-xs text-slate-500">
              <ImageOff className="h-5 w-5" />
              <span>Preview unavailable</span>
            </div>
          ) : (
            <img
              src={project.image}
              alt={`${project.name} — ${project.categoryLabel} portfolio design`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            />
          )}
        </div>
      </a>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <p className="text-xs text-slate-400">
            <span>{project.industry}</span>
            <span className="mx-1.5 text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-[#38BDF8]">{project.categoryLabel}</span>
          </p>
          <h3 className="font-display mt-2 text-lg font-semibold tracking-tight text-white">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
            {project.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
          <a
            href={`#/project/${project.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenProject(project.slug);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] whitespace-nowrap transition-colors hover:text-[#7DD3FC]"
          >
            View Full Design
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <div className="flex items-center gap-3">
            {safeLiveUrl && (
              <a
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300 whitespace-nowrap transition-colors hover:text-emerald-200"
              >
                Live Demo
                <Globe className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.image}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 whitespace-nowrap transition-colors hover:text-white"
            >
              Open Image
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
