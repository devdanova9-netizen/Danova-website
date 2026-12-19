import type { Timestamp } from 'firebase/firestore';
import type { ProjectCategory } from '../types';

export type PublishStatus = 'draft' | 'published';
export type EnquiryStatus = 'new' | 'read' | 'contacted' | 'completed' | 'archived';
export type MediaCategory = 'project' | 'screenshot' | 'testimonial' | 'general';

export interface CmsProjectRecord {
  id: string;
  slug: string;
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  industry: string;
  designDirection?: string;
  typographyStyle?: string;
  shortDescription: string;
  image: string;
  screenshots: string[];
  liveUrl?: string;
  platformUsed?: string;
  projectType?: string;
  completionDate?: string;
  featured: boolean;
  status: PublishStatus;
  isBuiltInOverride: boolean;
  createdBy: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface CmsProjectInput {
  id?: string;
  slug: string;
  name: string;
  category: ProjectCategory;
  industry: string;
  designDirection: string;
  typographyStyle: string;
  shortDescription: string;
  image: string;
  screenshots: string[];
  liveUrl: string;
  platformUsed: string;
  projectType: string;
  completionDate: string;
  featured: boolean;
  status: PublishStatus;
  isBuiltInOverride: boolean;
}

export type TestimonialRegion =
  | 'United States'
  | 'United Kingdom'
  | 'Canada'
  | 'Nigeria'
  | 'Other';

export type TestimonialRating = 1 | 2 | 3 | 4 | 5;

export interface CmsTestimonialRecord {
  id: string;
  clientName: string;
  initials?: string;
  role?: string;
  company?: string;
  country?: string;
  region?: TestimonialRegion;
  city?: string;
  rating?: TestimonialRating;
  isVerified?: boolean;
  message: string;
  highlightPhrase?: string;
  photoUrl?: string;
  associatedProject?: string;
  platformOrDeliverable?: string;
  dateReceived?: string;
  layoutVariant: 'featured' | 'standard';
  status: PublishStatus;
  createdBy: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface CmsTestimonialInput {
  id?: string;
  clientName: string;
  initials: string;
  role: string;
  company: string;
  country: string;
  region: TestimonialRegion;
  city: string;
  rating: TestimonialRating | null;
  isVerified: boolean;
  message: string;
  highlightPhrase: string;
  photoUrl: string;
  associatedProject: string;
  platformOrDeliverable: string;
  dateReceived: string;
  layoutVariant: 'featured' | 'standard';
  status: PublishStatus;
}

export interface ContactEnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  company?: string;
  serviceRequested: string;
  timeline?: string;
  message: string;
  status: EnquiryStatus;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface MediaAssetRecord {
  id: string;
  title: string;
  altText?: string;
  url: string;
  storagePath?: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif' | 'external';
  fileSize: number;
  category: MediaCategory;
  createdBy: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface SiteContentSettings {
  heroSubtitle?: string;
  brandIntroHeading?: string;
  brandIntroBody?: string;
  aboutHeading?: string;
  aboutBody1?: string;
  aboutBody2?: string;
  servicesIntro?: string;
  portfolioIntro?: string;
  testimonialsHeading?: string;
  testimonialsSubheading?: string;
  contactPrimaryEmail?: string;
  contactSecondaryEmail?: string;
  contactWhatsappUrl?: string;
  featuredProjectSlugs?: string[];
  serviceDescriptions?: Record<string, string>;
  updatedBy?: string;
  updatedAt?: Timestamp | null;
}

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  saas: 'SaaS & Tech',
  'landing-pages': 'Landing Pages',
  wordpress: 'WordPress',
  wix: 'Wix',
  shopify: 'Shopify',
};
