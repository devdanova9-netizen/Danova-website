import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from 'firebase/storage';
import {
  CATEGORY_LABELS,
  type CmsProjectInput,
  type CmsProjectRecord,
  type CmsTestimonialInput,
  type CmsTestimonialRecord,
  type ContactEnquiryRecord,
  type EnquiryStatus,
  type MediaAssetRecord,
  type MediaCategory,
  type SiteContentSettings,
} from '../types/cms';
import {
  auth,
  db,
  handleFirestoreError,
  isAuthorizedAdmin,
  OperationType,
  storage,
} from './firebase';

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ID_REGEX = /^[a-zA-Z0-9_-]+$/;

export function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
}

export function generateSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  const raw = `${prefix}-${Date.now()}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
  return raw.slice(0, 100);
}

function clamp(value: string | undefined, max: number): string {
  return (value ?? '').trim().slice(0, max);
}

function ensureAdminUid(): string {
  const user = auth.currentUser;
  if (!user || !isAuthorizedAdmin(user)) {
    throw new Error('Unauthorized: only the verified Danova administrator can perform this action.');
  }
  return user.uid;
}

export function parseReadableError(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error);
  if (raw.startsWith('{') && raw.includes('"operationType"')) {
    try {
      const parsed = JSON.parse(raw) as { error?: string; operationType?: string; path?: string };
      return parsed.error || `Database ${parsed.operationType || 'operation'} failed on ${parsed.path || 'Firestore'}.`;
    } catch {
      return raw;
    }
  }
  return raw;
}

// ───────────────────── PUBLIC READ QUERIES ─────────────────────

export async function fetchPublishedProjects(): Promise<CmsProjectRecord[]> {
  const path = 'cms_projects';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(150)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      ...(d.data() as Omit<CmsProjectRecord, 'id'>),
      id: d.id,
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublishedTestimonials(): Promise<CmsTestimonialRecord[]> {
  const path = 'cms_testimonials';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      ...(d.data() as Omit<CmsTestimonialRecord, 'id'>),
      id: d.id,
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchSiteContentSettings(): Promise<SiteContentSettings | null> {
  const path = 'site_content/settings';
  try {
    const snap = await getDoc(doc(db, 'site_content', 'settings'));
    if (!snap.exists()) return null;
    return snap.data() as SiteContentSettings;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

// ───────────────────── PUBLIC LIVE SUBSCRIPTIONS ─────────────────────

export function subscribePublishedProjects(
  onData: (items: CmsProjectRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'cms_projects';
  const q = query(
    collection(db, path),
    where('status', '==', 'published'),
    limit(150)
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          ...(d.data() as Omit<CmsProjectRecord, 'id'>),
          id: d.id,
        }))
      );
    },
    (error) => {
      console.error('Public CMS projects listener error:', error);
      onError?.(error instanceof Error ? error : new Error(String(error)));
    }
  );
}

export function subscribePublishedTestimonials(
  onData: (items: CmsTestimonialRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'cms_testimonials';
  const q = query(
    collection(db, path),
    where('status', '==', 'published'),
    limit(100)
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          ...(d.data() as Omit<CmsTestimonialRecord, 'id'>),
          id: d.id,
        }))
      );
    },
    (error) => {
      console.error('Public CMS testimonials listener error:', error);
      onError?.(error instanceof Error ? error : new Error(String(error)));
    }
  );
}

export function subscribeSiteContentSettings(
  onData: (settings: SiteContentSettings | null) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'site_content', 'settings'),
    (snap) => {
      onData(snap.exists() ? (snap.data() as SiteContentSettings) : null);
    },
    (error) => {
      console.error('Public site settings listener error:', error);
      onError?.(error instanceof Error ? error : new Error(String(error)));
    }
  );
}

// ───────────────────── PUBLIC CONTACT ENQUIRY ─────────────────────

export interface SubmitEnquiryInput {
  fullName: string;
  email: string;
  company?: string;
  serviceRequested: string;
  timeline?: string;
  message: string;
}

export async function submitPublicEnquiry(input: SubmitEnquiryInput): Promise<string> {
  const fullName = clamp(input.fullName, 120);
  const email = clamp(input.email, 180);
  const company = clamp(input.company, 140);
  const serviceRequested = clamp(input.serviceRequested, 120);
  const timeline = clamp(input.timeline, 80);
  const message = clamp(input.message, 4000);

  if (fullName.length < 2) throw new Error('Please enter your full name.');
  if (!EMAIL_REGEX.test(email)) throw new Error('Please enter a valid email address.');
  if (serviceRequested.length < 2) throw new Error('Please choose a platform or niche.');
  if (message.length < 5) throw new Error('Please include a short project summary.');

  const id = generateSafeId('enq');
  const path = `enquiries/${id}`;
  try {
    await setDoc(doc(db, 'enquiries', id), {
      fullName,
      email,
      company,
      serviceRequested,
      timeline,
      message,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// ───────────────────── ADMIN LIVE SUBSCRIPTIONS ─────────────────────

export function subscribeAdminProjects(
  onData: (items: CmsProjectRecord[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = 'cms_projects';
  const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          ...(d.data() as Omit<CmsProjectRecord, 'id'>),
          id: d.id,
        }))
      );
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeAdminTestimonials(
  onData: (items: CmsTestimonialRecord[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = 'cms_testimonials';
  const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(150));
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          ...(d.data() as Omit<CmsTestimonialRecord, 'id'>),
          id: d.id,
        }))
      );
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeAdminEnquiries(
  onData: (items: ContactEnquiryRecord[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = 'enquiries';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          ...(d.data() as Omit<ContactEnquiryRecord, 'id'>),
          id: d.id,
        }))
      );
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeAdminMedia(
  onData: (items: MediaAssetRecord[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = 'media_assets';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          ...(d.data() as Omit<MediaAssetRecord, 'id'>),
          id: d.id,
        }))
      );
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

// ───────────────────── ADMIN CRUD: PROJECTS ─────────────────────

export async function saveCmsProject(input: CmsProjectInput): Promise<string> {
  const uid = ensureAdminUid();
  const slug = slugify(input.slug || input.name);
  if (slug.length < 2) throw new Error('Project title/slug must be at least 2 characters.');

  const name = clamp(input.name, 140);
  if (name.length < 2) throw new Error('Project title is required.');

  const industry = clamp(input.industry, 100) || 'Business Website';
  if (industry.length < 2) throw new Error('Industry / niche must be at least 2 characters.');
  const shortDescription = clamp(input.shortDescription, 1500);
  if (shortDescription.length < 5) throw new Error('Please enter a short project description (at least 5 characters).');

  const image = clamp(input.image, 2000);
  if (!image || !isSafeUrl(image)) {
    throw new Error('Please provide a valid cover image URL (https://, http://, or uploaded file).');
  }

  const liveUrl = clamp(input.liveUrl, 1000);
  if (liveUrl && !isSafeUrl(liveUrl)) {
    throw new Error('Live preview URL must start with https:// or http://.');
  }

  const screenshots = (input.screenshots || [])
    .map((u) => clamp(u, 2000))
    .filter((u) => u.length > 0)
    .slice(0, 12);

  for (const shot of screenshots) {
    if (!isSafeUrl(shot)) {
      throw new Error('Every screenshot URL must start with https://, http://, or /.');
    }
  }

  const docId = input.id && ID_REGEX.test(input.id) ? input.id : slug;
  const docRef = doc(db, 'cms_projects', docId);
  const path = `cms_projects/${docId}`;

  const payloadBase = {
    slug,
    name,
    category: input.category,
    categoryLabel: CATEGORY_LABELS[input.category],
    industry,
    designDirection: clamp(input.designDirection, 160),
    typographyStyle: clamp(input.typographyStyle, 160),
    shortDescription,
    image,
    screenshots,
    liveUrl,
    platformUsed: clamp(input.platformUsed, 160),
    projectType: clamp(input.projectType, 100),
    completionDate: clamp(input.completionDate, 40),
    featured: Boolean(input.featured),
    status: input.status,
    isBuiltInOverride: Boolean(input.isBuiltInOverride),
    updatedAt: serverTimestamp(),
  };

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      await updateDoc(docRef, payloadBase);
    } else {
      await setDoc(docRef, {
        ...payloadBase,
        createdBy: uid,
        createdAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function toggleCmsProjectField(
  id: string,
  field: 'status' | 'featured',
  value: 'draft' | 'published' | boolean
): Promise<void> {
  ensureAdminUid();
  if (!ID_REGEX.test(id)) throw new Error('Invalid project ID.');
  const path = `cms_projects/${id}`;
  try {
    await updateDoc(doc(db, 'cms_projects', id), {
      [field]: value,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCmsProject(id: string): Promise<void> {
  ensureAdminUid();
  if (!ID_REGEX.test(id)) throw new Error('Invalid project ID.');
  const path = `cms_projects/${id}`;
  try {
    await deleteDoc(doc(db, 'cms_projects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ───────────────────── ADMIN CRUD: TESTIMONIALS ─────────────────────

export async function saveCmsTestimonial(input: CmsTestimonialInput): Promise<string> {
  const uid = ensureAdminUid();
  const clientName = clamp(input.clientName, 120);
  const message = clamp(input.message, 2000);
  if (clientName.length < 2) throw new Error('Client name is required.');
  if (message.length < 10) throw new Error('Testimonial message must be at least 10 characters.');

  const photoUrl = clamp(input.photoUrl, 2000);
  if (photoUrl && !isSafeUrl(photoUrl)) {
    throw new Error('Client photo/logo URL must start with https://, http://, or /.');
  }

  const docId = input.id && ID_REGEX.test(input.id) ? input.id : generateSafeId('tst');
  const docRef = doc(db, 'cms_testimonials', docId);
  const path = `cms_testimonials/${docId}`;

  const payloadBase = {
    clientName,
    role: clamp(input.role, 120),
    company: clamp(input.company, 120),
    country: clamp(input.country, 80),
    city: clamp(input.city, 100),
    message,
    highlightPhrase: clamp(input.highlightPhrase, 260),
    photoUrl,
    associatedProject: clamp(input.associatedProject, 140),
    platformOrDeliverable: clamp(input.platformOrDeliverable, 140),
    dateReceived: clamp(input.dateReceived, 40),
    layoutVariant: input.layoutVariant,
    status: input.status,
    updatedAt: serverTimestamp(),
  };

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      await updateDoc(docRef, payloadBase);
    } else {
      await setDoc(docRef, {
        ...payloadBase,
        createdBy: uid,
        createdAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function toggleCmsTestimonialStatus(
  id: string,
  status: 'draft' | 'published'
): Promise<void> {
  ensureAdminUid();
  if (!ID_REGEX.test(id)) throw new Error('Invalid testimonial ID.');
  const path = `cms_testimonials/${id}`;
  try {
    await updateDoc(doc(db, 'cms_testimonials', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCmsTestimonial(id: string): Promise<void> {
  ensureAdminUid();
  if (!ID_REGEX.test(id)) throw new Error('Invalid testimonial ID.');
  const path = `cms_testimonials/${id}`;
  try {
    await deleteDoc(doc(db, 'cms_testimonials', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ───────────────────── ADMIN CRUD: ENQUIRIES ─────────────────────

export async function updateEnquiryStatus(id: string, status: EnquiryStatus): Promise<void> {
  ensureAdminUid();
  if (!ID_REGEX.test(id)) throw new Error('Invalid enquiry ID.');
  const path = `enquiries/${id}`;
  try {
    await updateDoc(doc(db, 'enquiries', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiry(id: string): Promise<void> {
  ensureAdminUid();
  if (!ID_REGEX.test(id)) throw new Error('Invalid enquiry ID.');
  const path = `enquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ───────────────────── ADMIN CRUD: MEDIA LIBRARY ─────────────────────

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return 'Only JPEG, PNG, WebP, and GIF images are allowed.';
  }
  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return 'Image file must be under 5 MB.';
  }
  return null;
}

export async function uploadMediaFile(
  file: File,
  category: MediaCategory,
  title?: string,
  altText?: string
): Promise<MediaAssetRecord> {
  const uid = ensureAdminUid();
  const validationError = validateImageFile(file);
  if (validationError) throw new Error(validationError);

  const extMap: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',
  };
  const ext = extMap[file.type] || 'jpg';
  const assetId = generateSafeId('img');
  const storagePath = `media/${category}/${assetId}.${ext}`;
  const storageRef = ref(storage, storagePath);

  await uploadBytes(storageRef, file, { contentType: file.type });
  const downloadUrl = await getDownloadURL(storageRef);

  const cleanTitle = clamp(title || file.name.replace(/\.[^.]+$/, ''), 160) || assetId;
  const record = {
    title: cleanTitle,
    altText: clamp(altText || cleanTitle, 240),
    url: downloadUrl,
    storagePath,
    mimeType: file.type as MediaAssetRecord['mimeType'],
    fileSize: file.size,
    category,
    createdBy: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const path = `media_assets/${assetId}`;
  try {
    await setDoc(doc(db, 'media_assets', assetId), record);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  return {
    id: assetId,
    title: record.title,
    altText: record.altText,
    url: downloadUrl,
    storagePath,
    mimeType: record.mimeType,
    fileSize: record.fileSize,
    category,
    createdBy: uid,
    createdAt: null,
    updatedAt: null,
  };
}

export async function addExternalMediaAsset(input: {
  title: string;
  altText?: string;
  url: string;
  category: MediaCategory;
}): Promise<string> {
  const uid = ensureAdminUid();
  const url = clamp(input.url, 2000);
  if (!url || !isSafeUrl(url)) {
    throw new Error('Please provide a valid image URL (https://, http://, or /).');
  }
  const title = clamp(input.title, 160);
  if (!title) throw new Error('Please enter a title for the image.');

  const assetId = generateSafeId('ext');
  const path = `media_assets/${assetId}`;
  try {
    await setDoc(doc(db, 'media_assets', assetId), {
      title,
      altText: clamp(input.altText || title, 240),
      url,
      storagePath: '',
      mimeType: 'external',
      fileSize: 0,
      category: input.category,
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return assetId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function replaceMediaAssetMetadata(
  id: string,
  updates: { title: string; altText: string; category: MediaCategory; url?: string }
): Promise<void> {
  ensureAdminUid();
  if (!ID_REGEX.test(id)) throw new Error('Invalid media ID.');
  const path = `media_assets/${id}`;
  const patch: Record<string, unknown> = {
    title: clamp(updates.title, 160),
    altText: clamp(updates.altText, 240),
    category: updates.category,
    updatedAt: serverTimestamp(),
  };
  if (updates.url !== undefined) {
    const cleanUrl = clamp(updates.url, 2000);
    if (!cleanUrl || !isSafeUrl(cleanUrl)) throw new Error('Invalid URL.');
    patch.url = cleanUrl;
  }
  try {
    await updateDoc(doc(db, 'media_assets', id), patch);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteMediaAsset(asset: MediaAssetRecord): Promise<void> {
  ensureAdminUid();
  if (!ID_REGEX.test(asset.id)) throw new Error('Invalid media ID.');
  if (asset.storagePath) {
    try {
      await deleteObject(ref(storage, asset.storagePath));
    } catch (storageErr) {
      console.warn('Storage file delete skipped or already removed:', storageErr);
    }
  }
  const path = `media_assets/${asset.id}`;
  try {
    await deleteDoc(doc(db, 'media_assets', asset.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ───────────────────── ADMIN CRUD: SITE CONTENT ─────────────────────

export async function saveSiteContentSettings(
  settings: Omit<SiteContentSettings, 'updatedBy' | 'updatedAt'>
): Promise<void> {
  const uid = ensureAdminUid();
  const whatsappUrl = clamp(settings.contactWhatsappUrl, 400);
  if (whatsappUrl && !isSafeUrl(whatsappUrl)) {
    throw new Error('WhatsApp URL must start with https:// or http://.');
  }

  const featuredSlugs = (settings.featuredProjectSlugs || [])
    .map((s) => clamp(s, 120))
    .filter(Boolean)
    .slice(0, 8);

  const serviceDescriptions: Record<string, string> = {};
  if (settings.serviceDescriptions) {
    Object.entries(settings.serviceDescriptions)
      .slice(0, 10)
      .forEach(([k, v]) => {
        serviceDescriptions[k] = clamp(v, 600);
      });
  }

  const payload = {
    heroSubtitle: clamp(settings.heroSubtitle, 600),
    brandIntroHeading: clamp(settings.brandIntroHeading, 240),
    brandIntroBody: clamp(settings.brandIntroBody, 800),
    aboutHeading: clamp(settings.aboutHeading, 200),
    aboutBody1: clamp(settings.aboutBody1, 1200),
    aboutBody2: clamp(settings.aboutBody2, 1200),
    servicesIntro: clamp(settings.servicesIntro, 600),
    portfolioIntro: clamp(settings.portfolioIntro, 800),
    testimonialsHeading: clamp(settings.testimonialsHeading, 200),
    testimonialsSubheading: clamp(settings.testimonialsSubheading, 600),
    contactPrimaryEmail: clamp(settings.contactPrimaryEmail, 180),
    contactSecondaryEmail: clamp(settings.contactSecondaryEmail, 180),
    contactWhatsappUrl: whatsappUrl,
    featuredProjectSlugs: featuredSlugs,
    serviceDescriptions,
    updatedBy: uid,
    updatedAt: serverTimestamp(),
  };

  const docRef = doc(db, 'site_content', 'settings');
  const path = 'site_content/settings';
  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      await updateDoc(docRef, payload);
    } else {
      await setDoc(docRef, payload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
