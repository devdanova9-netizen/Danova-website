export type ProjectCategory = 'shopify' | 'wordpress' | 'wix' | 'landing-pages' | 'saas';

export type ProjectSlug =
  | 'lunora-fashion'
  | 'chicvow'
  | 'lumora'
  | 'tua'
  | 'tirexyes'
  | 'pressmart'
  | 'aura-skincare'
  | 'shimmer'
  | 'ferhn'
  | 'mixtas'
  | 'timeless-craftsmanship'
  | 'warm-autumn-boutique'
  | 'amethe-store'
  | 'dolenga-wear'
  | 'gazu'
  | 'revone'
  | 'nevermind'
  | 'eona'
  | 'actura'
  | 'biztop'
  | 'intime'
  | 'alexi'
  | 'seonesia'
  | 'taxzu'
  | 'kindflow'
  | 'auteur'
  | 'rent-hu'
  | 'pouils'
  | 'lisa-johnson'
  | 'modern-home-decor'
  | 'aivora'
  | 'trinity-global-press'
  | 'gaio'
  | 'nexis'
  | 'chia-pet'
  | 'dorina'
  | 'burello-books'
  | 'becmer-books'
  | 'elderly-care'
  | 'readprese'
  | 'ebook'
  | 'clenergia'
  | 'lightreach'
  | 'pearlwise-dental'
  | 'apexsaas'
  | 'sas-flow'
  | 'finexa'
  | 'spectra'
  | 'moneyhub'
  | 'yors'
  | 'datasync'
  | 'active-saas'
  | 'coursesite'
  | 'nexora-tech'
  | 'landing-epargne'
  | 'landing-viral'
  | 'landing-mindstamp'
  | 'landing-aeline'
  | 'landing-verdura'
  | 'landing-loans'
  | 'landing-aelixa'
  | 'landing-authore'
  | 'landing-coonect'
  | 'landing-rayven';

export interface PlatformVerification {
  status: 'Verified' | 'Verified with note';
  recommendedStack: string;
  rationale: string;
  note?: string;
}

export interface PortfolioProject {
  index: number;
  slug: ProjectSlug;
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  industry: string;
  designDirection: string;
  typographyStyle: string;
  shortDescription: string;
  image: string;
  filename: string;
  palette: {
    bg: string;
    surface: string;
    ink: string;
    accent: string;
  };
  platformVerification: PlatformVerification;
  fileNote?: string;
  featuredCaseStudy?: boolean;
  screenshots?: string[];
  liveUrl?: string;
  platformUsed?: string;
  projectType?: string;
  completionDate?: string;
  featured?: boolean;
  isCmsProject?: boolean;
}

export interface CaseStudyDetail {
  slug: ProjectSlug;
  headline: string;
  brief: string;
  audience: string;
  structuralDecisions: string[];
  visualRationale: string;
  highlights: string[];
  designTakeaway: string;
}

export interface CategoryMeta {
  id: ProjectCategory;
  label: string;
  shortLabel: string;
  sectionId: string;
  sectionNumber: number;
  categoryKind: 'Design Niche' | 'Platform';
  count: number;
  description: string;
}
