/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { AdminPortal } from './components/admin/AdminPortal';
import { CaseStudyView } from './components/CaseStudyView';
import { CmsErrorBoundary } from './components/CmsErrorBoundary';
import { PortfolioCard } from './components/PortfolioCard';
import { ProjectImageViewer } from './components/ProjectImageViewer';
import {
  StudioSectionsBottom,
  type ContactPrefill,
} from './components/sections/StudioSectionsBottom';
import { StudioSectionsTop } from './components/sections/StudioSectionsTop';
import { CASE_STUDIES, CATEGORY_META } from './data/projects';
import { usePublicCmsData } from './hooks/usePublicCmsData';
import { useGlobalScrollReveal } from './hooks/useScrollReveal';
import { auth, isAuthorizedAdmin } from './lib/firebase';
import type { PortfolioProject, ProjectCategory } from './types';

type ActiveRoute =
  | { kind: 'home' }
  | { kind: 'admin' }
  | { kind: 'project'; slug: string }
  | { kind: 'case-study'; slug: string };

function isAdminPath(): boolean {
  const path = (window.location.pathname || '').replace(/\/+$/, '').toLowerCase();
  const hash = (window.location.hash || '').replace(/\/+$/, '').toLowerCase();
  return path === '/danova-control-panel' || hash === '#/danova-control-panel';
}

function parseRoute(): ActiveRoute {
  if (isAdminPath()) return { kind: 'admin' };
  const raw = window.location.hash || '';
  const projectMatch = raw.match(/^#\/(?:project|demo)\/([a-z0-9-]+)$/);
  if (projectMatch) return { kind: 'project', slug: projectMatch[1] };

  const csMatch = raw.match(/^#\/case-study\/([a-z0-9-]+)$/);
  if (csMatch) return { kind: 'case-study', slug: csMatch[1] };

  return { kind: 'home' };
}

function categoryToFormLabel(cat: ProjectCategory): string {
  switch (cat) {
    case 'shopify':
      return 'Shopify Store';
    case 'wordpress':
      return 'WordPress Website';
    case 'wix':
      return 'Wix Website';
    case 'landing-pages':
      return 'Landing Page';
    case 'saas':
      return 'SaaS & Technology';
  }
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(parseRoute);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [prefill, setPrefill] = useState<ContactPrefill | null>(null);
  const [savedScrollY, setSavedScrollY] = useState(0);
  const [isAdminUser, setIsAdminUser] = useState(false);

  const { projects: allProjects, publishedCmsTestimonials, siteSettings } = usePublicCmsData();

  useGlobalScrollReveal();

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setIsAdminUser(isAuthorizedAdmin(currentUser));
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    const onRouteChange = () => setRoute(parseRoute());
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  useEffect(() => {
    if (route.kind === 'admin') {
      document.title = 'Danova Control Panel';
    } else if (route.kind === 'project') {
      const p = allProjects.find((item) => item.slug === route.slug);
      document.title = p ? `${p.name} — Portfolio Design | Danova` : 'Project Not Found | Danova';
    } else if (route.kind === 'case-study') {
      const p = allProjects.find((item) => item.slug === route.slug);
      document.title = p ? `${p.name} — Case Study | Danova` : 'Case Study | Danova';
    } else {
      document.title = 'Danova — Website Design Studio by Amoo Daniel Damilare';
    }
  }, [allProjects, route]);

  const openProject = useCallback(
    (slug: string) => {
      if (route.kind === 'home') setSavedScrollY(window.scrollY);
      window.location.hash = `#/project/${slug}`;
      setRoute({ kind: 'project', slug });
    },
    [route.kind]
  );

  const openCaseStudy = useCallback(
    (slug: string) => {
      if (route.kind === 'home') setSavedScrollY(window.scrollY);
      window.location.hash = `#/case-study/${slug}`;
      setRoute({ kind: 'case-study', slug });
    },
    [route.kind]
  );

  const openAdmin = useCallback(() => {
    if (!isAuthorizedAdmin(auth.currentUser)) return;
    window.history.pushState(null, '', '/danova-control-panel');
    setRoute({ kind: 'admin' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const exitAdminToSite = useCallback(() => {
    window.history.replaceState(null, '', '/');
    setRoute({ kind: 'home' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const returnHome = useCallback(
    (targetAnchor?: string) => {
      if (targetAnchor) {
        window.location.hash = targetAnchor;
        setRoute({ kind: 'home' });
        window.setTimeout(() => {
          document.querySelector(targetAnchor)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        setRoute({ kind: 'home' });
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: savedScrollY || 0, behavior: 'auto' });
        });
      }
    },
    [savedScrollY]
  );

  const requestSimilar = useCallback(
    (project: PortfolioProject) => {
      setPrefill({
        categoryLabel: categoryToFormLabel(project.category),
        note: `Hello Daniel, I viewed the "${project.name}" (${project.categoryLabel}) portfolio design and would like to discuss a website with a similar standard for my business.`,
        nonce: Date.now(),
      });
      returnHome('#contact');
    },
    [returnHome]
  );

  const enquireCategory = useCallback((cat: ProjectCategory) => {
    setPrefill({
      categoryLabel: categoryToFormLabel(cat),
      note: '',
      nonce: Date.now(),
    });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const enquirePlatform = useCallback((label: string) => {
    setPrefill({
      categoryLabel: label,
      note: `Hello Daniel, I would like to discuss building a ${label} for my business.`,
      nonce: Date.now(),
    });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const jumpToCategory = useCallback((cat: ProjectCategory) => {
    setActiveCategory(cat);
    setSearchQuery('');
    const meta = CATEGORY_META.find((c) => c.id === cat);
    if (meta) {
      window.setTimeout(() => {
        document.getElementById(meta.sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    }
  }, []);

  const filteredByCategory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const map: Record<ProjectCategory, PortfolioProject[]> = {
      shopify: [],
      wordpress: [],
      wix: [],
      'landing-pages': [],
      saas: [],
    };
    for (const project of allProjects) {
      if (activeCategory !== 'all' && project.category !== activeCategory) continue;
      if (q) {
        const hay = `${project.name} ${project.industry} ${project.designDirection} ${project.shortDescription} ${project.categoryLabel} ${project.platformVerification.recommendedStack}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      map[project.category].push(project);
    }
    return map;
  }, [activeCategory, allProjects, searchQuery]);

  const totalMatching = Object.values(filteredByCategory).reduce(
    (sum, list) => sum + list.length,
    0
  );

  if (route.kind === 'admin') {
    return (
      <CmsErrorBoundary>
        <AdminPortal onExitToSite={exitAdminToSite} />
      </CmsErrorBoundary>
    );
  }

  if (route.kind === 'project') {
    const idx = allProjects.findIndex((p) => p.slug === route.slug);
    if (idx === -1) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#060A18] px-6 text-center text-white">
          <h1 className="font-display text-3xl font-bold">Project not found</h1>
          <p className="mt-2 text-sm text-slate-400">
            The requested link does not match any Danova portfolio projects.
          </p>
          <button
            type="button"
            onClick={() => returnHome('#portfolio')}
            className="danova-gradient-btn mt-6 cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold text-white"
          >
            Return to Portfolio
          </button>
        </div>
      );
    }
    const project = allProjects[idx];
    const prevProject = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
    const nextProject = allProjects[(idx + 1) % allProjects.length];

    return (
      <ProjectImageViewer
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
        totalCount={allProjects.length}
        onBack={() => returnHome()}
        onOpenProject={openProject}
        onOpenCaseStudy={openCaseStudy}
        onRequestSimilar={requestSimilar}
      />
    );
  }

  if (route.kind === 'case-study') {
    const project = allProjects.find((p) => p.slug === route.slug);
    const study = CASE_STUDIES.find((c) => c.slug === route.slug);
    if (!project || !study) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#060A18] px-6 text-center text-white">
          <h1 className="font-display text-3xl font-bold">Case study not found</h1>
          <button
            type="button"
            onClick={() => returnHome('#case-studies')}
            className="danova-gradient-btn mt-6 cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold text-white"
          >
            Return to Case Studies
          </button>
        </div>
      );
    }
    return (
      <CaseStudyView
        project={project}
        study={study}
        onBack={() => returnHome()}
        onOpenProject={openProject}
        onRequestSimilar={requestSimilar}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#060A18] text-[#EEF2FF]">
      <StudioSectionsTop
        projects={allProjects}
        siteSettings={siteSettings}
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        totalMatching={totalMatching}
        showAdminShortcut={isAdminUser}
        onOpenAdmin={isAdminUser ? openAdmin : undefined}
        onSelectCategory={setActiveCategory}
        onSearchChange={setSearchQuery}
        onJumpToCategory={jumpToCategory}
        onEnquireCategory={enquireCategory}
        onEnquirePlatform={enquirePlatform}
        onOpenProject={openProject}
      />

      {totalMatching === 0 && (
        <div className="border-b border-white/[0.07] bg-[#060A18] px-6 py-12 text-center">
          <p className="text-sm text-slate-300">
            No portfolio projects match “{searchQuery}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="mt-4 cursor-pointer rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white hover:border-[#38BDF8]/50"
          >
            Show all {allProjects.length} projects
          </button>
        </div>
      )}

      <main>
        {CATEGORY_META.map((cat, idx) => {
          const items = filteredByCategory[cat.id];
          const isCollapsed = activeCategory !== 'all' && activeCategory !== cat.id;
          const altBg = idx % 2 === 0 ? 'bg-[#080D20]' : 'bg-[#060A18]';
          const gridClass =
            cat.id === 'shopify' || cat.id === 'saas' || items.length === 3
              ? 'mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3'
              : 'mt-10 grid gap-6 md:grid-cols-2';

          return (
            <section
              key={cat.id}
              id={cat.sectionId}
              data-section={cat.sectionNumber}
              className={`border-b border-white/[0.07] ${altBg}`}
            >
              <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between danova-reveal">
                  <div className="max-w-2xl">
                    <p className="text-xs font-medium text-[#38BDF8]">
                      Category 0{idx + 1} · {cat.categoryKind}
                    </p>
                    <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {cat.label}
                    </h2>
                    {!isCollapsed && (
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {cat.description}
                      </p>
                    )}
                  </div>

                  {isCollapsed ? (
                    <button
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className="cursor-pointer self-start rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 whitespace-nowrap hover:border-[#38BDF8]/50 hover:text-white md:self-auto"
                    >
                      Show {cat.shortLabel} projects
                    </button>
                  ) : (
                    <p className="font-mono text-xs tabular-nums text-slate-400 whitespace-nowrap">
                      {items.length} shown
                    </p>
                  )}
                </div>

                {!isCollapsed && items.length > 0 && (
                  <div className={gridClass}>
                    {items.map((project, cardIdx) => (
                      <div
                        key={project.slug}
                        className="danova-reveal"
                        style={{ transitionDelay: `${(cardIdx % 3) * 70}ms` }}
                      >
                        <PortfolioCard
                          project={project}
                          onOpenProject={openProject}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {!isCollapsed && items.length === 0 && searchQuery.trim() !== '' && (
                  <p className="mt-6 text-xs text-slate-500">
                    No {cat.shortLabel} projects match the current search.
                  </p>
                )}
              </div>
            </section>
          );
        })}

        <StudioSectionsBottom
          projects={allProjects}
          cmsTestimonials={publishedCmsTestimonials}
          siteSettings={siteSettings}
          onOpenProject={openProject}
          onOpenCaseStudy={openCaseStudy}
          prefill={prefill}
        />
      </main>
    </div>
  );
}
