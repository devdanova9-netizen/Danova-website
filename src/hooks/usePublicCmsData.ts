import { useEffect, useMemo, useState } from 'react';
import { ALL_PROJECTS } from '../data/projects';
import {
  subscribePublishedProjects,
  subscribePublishedTestimonials,
  subscribeSiteContentSettings,
} from '../lib/cmsService';
import type { PortfolioProject, ProjectSlug } from '../types';
import type {
  CmsProjectRecord,
  CmsTestimonialRecord,
  SiteContentSettings,
} from '../types/cms';

export function cmsProjectToPortfolioProject(
  record: CmsProjectRecord,
  fallbackIndex: number
): PortfolioProject {
  const filename = record.image.split('/').pop()?.split('?')[0] || `${record.slug}.jpg`;
  return {
    index: fallbackIndex,
    slug: record.slug as ProjectSlug,
    name: record.name,
    category: record.category,
    categoryLabel: record.categoryLabel,
    industry: record.industry,
    designDirection: record.designDirection || 'Custom CMS Design',
    typographyStyle: record.typographyStyle || 'Modern Typography',
    shortDescription: record.shortDescription,
    image: record.image,
    filename,
    screenshots: record.screenshots || [],
    liveUrl: record.liveUrl || undefined,
    platformUsed: record.platformUsed || undefined,
    projectType: record.projectType || undefined,
    completionDate: record.completionDate || undefined,
    featured: record.featured,
    isCmsProject: true,
    palette: {
      bg: '#060A18',
      surface: '#0B132B',
      ink: '#FFFFFF',
      accent: '#38BDF8',
    },
    platformVerification: {
      status: 'Verified',
      recommendedStack: record.platformUsed || record.categoryLabel,
      rationale: record.projectType
        ? `${record.projectType}${record.completionDate ? ` · Completed ${record.completionDate}` : ''}`
        : 'Published via Danova Admin Portal.',
    },
    fileNote: record.projectType || undefined,
  };
}

export function mergePortfolioProjects(
  builtIn: PortfolioProject[],
  cmsPublished: CmsProjectRecord[]
): PortfolioProject[] {
  const overrides = new Map<string, CmsProjectRecord>();
  const additions: CmsProjectRecord[] = [];

  for (const record of cmsPublished) {
    if (record.status !== 'published') continue;
    const matchesBuiltIn = builtIn.some((p) => p.slug === record.slug);
    if (matchesBuiltIn || record.isBuiltInOverride) {
      overrides.set(record.slug, record);
    } else {
      additions.push(record);
    }
  }

  const mergedBuiltIn = builtIn.map((p) => {
    const ov = overrides.get(p.slug);
    if (!ov) return p;
    return {
      ...p,
      name: ov.name || p.name,
      category: ov.category || p.category,
      categoryLabel: ov.categoryLabel || p.categoryLabel,
      industry: ov.industry || p.industry,
      designDirection: ov.designDirection || p.designDirection,
      typographyStyle: ov.typographyStyle || p.typographyStyle,
      shortDescription: ov.shortDescription || p.shortDescription,
      image: ov.image || p.image,
      screenshots: ov.screenshots?.length ? ov.screenshots : p.screenshots,
      liveUrl: ov.liveUrl || p.liveUrl,
      platformUsed: ov.platformUsed || p.platformUsed,
      projectType: ov.projectType || p.projectType,
      completionDate: ov.completionDate || p.completionDate,
      featured: ov.featured,
      platformVerification: {
        ...p.platformVerification,
        recommendedStack: ov.platformUsed || p.platformVerification.recommendedStack,
      },
    };
  });

  const mappedAdditions = additions.map((rec, i) =>
    cmsProjectToPortfolioProject(rec, builtIn.length + i + 1)
  );

  return [...mappedAdditions, ...mergedBuiltIn];
}

export function usePublicCmsData() {
  const [cmsProjects, setCmsProjects] = useState<CmsProjectRecord[]>([]);
  const [cmsTestimonials, setCmsTestimonials] = useState<CmsTestimonialRecord[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteContentSettings | null>(null);
  const [cmsLoaded, setCmsLoaded] = useState(false);

  useEffect(() => {
    let settled = { projects: false, testimonials: false, settings: false };
    const markSettled = (key: keyof typeof settled) => {
      settled = { ...settled, [key]: true };
      if (settled.projects && settled.testimonials && settled.settings) {
        setCmsLoaded(true);
      }
    };

    const unsubProjects = subscribePublishedProjects(
      (items) => {
        setCmsProjects(items);
        markSettled('projects');
      },
      () => markSettled('projects')
    );

    const unsubTestimonials = subscribePublishedTestimonials(
      (items) => {
        setCmsTestimonials(items);
        markSettled('testimonials');
      },
      () => markSettled('testimonials')
    );

    const unsubSettings = subscribeSiteContentSettings(
      (settings) => {
        setSiteSettings(settings);
        markSettled('settings');
      },
      () => markSettled('settings')
    );

    return () => {
      unsubProjects();
      unsubTestimonials();
      unsubSettings();
    };
  }, []);

  const projects = useMemo(
    () => mergePortfolioProjects(ALL_PROJECTS, cmsProjects),
    [cmsProjects]
  );

  return {
    projects,
    publishedCmsProjects: cmsProjects,
    publishedCmsTestimonials: cmsTestimonials,
    siteSettings,
    cmsLoaded,
  };
}
