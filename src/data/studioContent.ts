import type { ProjectCategory } from '../types';

export interface StudioService {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  targetCategory: ProjectCategory;
}

export const STUDIO_SERVICES: StudioService[] = [
  {
    number: '01.',
    title: 'WordPress Website Design',
    summary:
      'Structured corporate, editorial, non-profit, publishing, and real estate websites designed for WordPress with Elementor or Gutenberg, clear reading, and organized content.',
    deliverables: ['Multi-page visual architecture', 'Archive, blog & listing layouts', 'Enquiry & plugin-ready flows'],
    targetCategory: 'wordpress',
  },
  {
    number: '02.',
    title: 'Wix & Wix Studio Design',
    summary:
      'Tailored websites for studios, coaches, hospitality venues, agencies, and boutique bookshops using Wix Studio layouts, Wix Bookings, CMS datasets, and Wix Stores.',
    deliverables: ['Brand-matched visual design', 'Gallery, menu & CMS layouts', 'Booking or storefront setup'],
    targetCategory: 'wix',
  },
  {
    number: '03.',
    title: 'Landing Page Design',
    summary:
      'Single-goal campaign, launch, and lead-capture pages arranged around focused messaging, distraction-free structure, honest clarity, and strong calls to action.',
    deliverables: ['Section pacing & hierarchy', 'Validated lead-capture forms', 'Trust & objection structure'],
    targetCategory: 'landing-pages',
  },
  {
    number: '04.',
    title: 'Website Redesign & Refresh',
    summary:
      'Focused visual and structural overhauls for existing websites that feel dated, cluttered, or difficult to navigate on mobile devices.',
    deliverables: ['Layout & hierarchy audit', 'Updated color & type system', 'Responsive mobile refinement'],
    targetCategory: 'wordpress',
  },
  {
    number: '05.',
    title: 'Responsive UI & UX Design',
    summary:
      'Deliberate page composition and user-flow planning so visitors can scan offers, inspect details, and take action smoothly on desktop, tablet, and phone.',
    deliverables: ['Desktop, tablet & mobile grids', 'Accessible contrast & focus', 'Clean navigation & tap targets'],
    targetCategory: 'wix',
  },
  {
    number: '06.',
    title: 'Content Structure & On-Page SEO',
    summary:
      'Organizing headings, page copy, metadata, and internal links so both visitors and search engines understand what your business offers immediately.',
    deliverables: ['Semantic heading hierarchy', 'Descriptive titles & metadata', 'Clear content organization'],
    targetCategory: 'wordpress',
  },
];

export interface StudioPlatform {
  code: string;
  name: string;
  bestFor: string;
  focus: string;
  portfolioCategory?: ProjectCategory;
  enquiryLabel: string;
}

export const STUDIO_PLATFORMS: StudioPlatform[] = [
  {
    code: 'WX',
    name: 'Wix & Wix Studio',
    bestFor: 'Coaches, studios, hospitality venues, agencies, and service brands',
    focus: 'Responsive CSS Grid layouts, shape dividers, Wix Bookings, Wix CMS collections, and Wix Stores',
    portfolioCategory: 'wix',
    enquiryLabel: 'Wix Website',
  },
  {
    code: 'WP',
    name: 'WordPress',
    bestFor: 'Companies, advisories, non-profits, publishers, and content-rich websites',
    focus: 'Multi-page Elementor & Gutenberg builds, custom post types, archives, WooCommerce, and SEO readiness',
    portfolioCategory: 'wordpress',
    enquiryLabel: 'WordPress Website',
  },
  {
    code: 'SH',
    name: 'Shopify',
    bestFor: 'E-commerce brands across fashion, beauty, jewelry, lifestyle, and retail',
    focus: 'Online Store 2.0 storefronts, clean product merchandising, collection filters, and smooth mobile checkout',
    portfolioCategory: 'shopify',
    enquiryLabel: 'Shopify Store',
  },
  {
    code: 'ZH',
    name: 'Zoho',
    bestFor: 'Growing businesses and service teams connected to the Zoho ecosystem',
    focus: 'Zoho Sites web design, structured business pages, Zoho CRM & Forms integration, and lead workflows',
    enquiryLabel: 'Zoho Website',
  },
  {
    code: 'GD',
    name: 'GoDaddy',
    bestFor: 'Small businesses, local services, and founders seeking fast, reliable launches',
    focus: 'Clean GoDaddy Website Builder layouts, domain setup, booking forms, and mobile-ready business pages',
    enquiryLabel: 'GoDaddy Website',
  },
  {
    code: 'LA',
    name: 'Lovable AI',
    bestFor: 'Modern startups, SaaS websites, interactive web apps, and rapid launch pages',
    focus: 'Bespoke responsive interfaces, SaaS product showcases, bento layouts, and high-converting landing pages',
    enquiryLabel: 'Lovable AI Website',
  },
];

export interface StudioNiche {
  code: string;
  name: string;
  bestFor: string;
  focus: string;
  portfolioCategory?: ProjectCategory | 'all';
  searchTerm?: string;
  actionLabel: string;
}

export const STUDIO_NICHES: StudioNiche[] = [
  {
    code: 'SA',
    name: 'SaaS Websites',
    bestFor: 'Software products, AI startups, fintech tools, and technology brands',
    focus: 'Product marketing architecture, bento feature grids, dashboard previews, and pricing pages built to convert',
    portfolioCategory: 'saas',
    actionLabel: 'Explore SaaS designs →',
  },
  {
    code: 'RE',
    name: 'Real Estate Websites',
    bestFor: 'Property agencies, luxury developments, rentals, and real estate advisories',
    focus: 'Structured property listings, location and budget filtering, agent profiles, and high-trust viewing enquiry flows',
    searchTerm: 'real estate',
    actionLabel: 'Explore real estate designs →',
  },
  {
    code: 'RS',
    name: 'Restaurant Websites',
    bestFor: 'Restaurants, lounges, cafes, hospitality venues, and culinary brands',
    focus: 'Editorial food and venue storytelling, structured menus, event lineups, and direct table reservation flows',
    searchTerm: 'restaurant',
    actionLabel: 'Explore restaurant designs →',
  },
  {
    code: 'BZ',
    name: 'Other Business Websites',
    bestFor: 'Corporate firms, consultants, e-commerce brands, coaches, and service providers',
    focus: 'Tailored multi-page company sites, conversion-focused landing pages, and online stores built around your exact audience',
    portfolioCategory: 'all',
    actionLabel: 'Explore all portfolio designs →',
  },
];

export const STUDIO_VALUES = [
  {
    title: 'Clarity over clutter',
    body: 'Every section exists to help a visitor understand an offer or take the next step — never to fill vertical space with noise.',
  },
  {
    title: 'Originality in every brief',
    body: 'A construction firm should never look like a bookshop, and a senior-care page should never borrow a nightclub layout. Each business keeps its own visual language.',
  },
  {
    title: 'Honest representation',
    body: 'Danova avoids fabricated metrics, fake client logos, and inflated claims. Platform recommendations include honest notes whenever a project benefits from a specific tool or alternative.',
  },
  {
    title: 'Responsive precision',
    body: 'Layouts are composed deliberately across desktop, tablet, and mobile screens so text stays readable and actions remain easy to tap.',
  },
  {
    title: 'Direct collaboration',
    body: 'Clients communicate directly with founder Amoo Daniel Damilare from initial brief through final review — without handoffs or guesswork.',
  },
];

export const DESIGN_PROCESS = [
  {
    step: '01.',
    title: 'Discovery & Brief',
    detail: 'Clarify your business goals, target audience, required pages, platform preference, and any existing brand assets.',
    output: 'Written scope summary',
  },
  {
    step: '02.',
    title: 'Structure & Sitemap',
    detail: 'Map navigation, section order, and content hierarchy so visitors move logically from introduction to enquiry or purchase.',
    output: 'Page & section outline',
  },
  {
    step: '03.',
    title: 'Visual Direction',
    detail: 'Define an appropriate color palette, typography pairing, spacing rhythm, and card/button treatment matched to your industry.',
    output: 'Style & homepage direction',
  },
  {
    step: '04.',
    title: 'Responsive Design',
    detail: 'Build out the full desktop, tablet, and mobile layouts with crisp imagery framing, clean states, and accessible contrast.',
    output: 'Full responsive site views',
  },
  {
    step: '05.',
    title: 'Review & Refinement',
    detail: 'Walk through each section together, gather structured feedback, tighten spacing and copy alignment, and polish edge cases.',
    output: 'Approved final layouts',
  },
  {
    step: '06.',
    title: 'Handover & Launch',
    detail: 'Organize final pages, verify navigation and responsive behavior, and support a smooth, confident handover for your team.',
    output: 'Organized launch-ready site',
  },
];

export const WHY_DANOVA = [
  {
    title: 'Direct Founder Collaboration & Execution',
    body: 'Every website project is crafted directly by Amoo Daniel Damilare across core niches including SaaS websites, real estate websites, restaurant websites, and other business websites — built on Wix, WordPress, Shopify, Zoho, GoDaddy, and Lovable AI with personal attention and zero junior agency handoffs.',
  },
  {
    title: 'Original work you can inspect closely',
    body: 'Browse original portfolio designs organized across design niches (SaaS & Technology, Landing Pages) and platforms (WordPress, Wix, Shopify) — presented unmodified so you can zoom in, scroll the full layout, or open each image directly.',
  },
  {
    title: 'Verified platform fit',
    body: 'Each project is matched against the real capabilities of Wix, WordPress, Shopify, Zoho, GoDaddy, and Lovable AI so platform recommendations stay practical.',
  },
  {
    title: 'Transparent scoping',
    body: 'Clear expectations around deliverables, revisions, and what is required before work begins — with no vague promises.',
  },
  {
    title: 'Restrained, modern craft',
    body: 'Focused typography, disciplined color palettes, and clean section rhythm tailored to each industry instead of chasing fleeting gimmicks.',
  },
  {
    title: 'Easy to reach',
    body: 'Start a conversation directly by email, WhatsApp, Paperza, LinkedIn, or Behance — whichever fits your workflow best.',
  },
];

export const QUALITY_STANDARDS = [
  {
    title: 'Readable typography & hierarchy',
    detail: 'Balanced heading scales, comfortable body line-heights, controlled line lengths, and no awkward orphan headline words.',
  },
  {
    title: 'Accessible contrast & focus states',
    detail: 'Careful foreground-to-background contrast targeting WCAG AA readability alongside visible keyboard focus indicators.',
  },
  {
    title: 'Mobile-ready layouts & tap targets',
    detail: 'Single-line controls, clean responsive stacking, and comfortably sized buttons so mobile visitors never pinch or mis-tap.',
  },
  {
    title: 'Semantic structure & SEO basics',
    detail: 'Clear heading order, descriptive page titles, concise meta descriptions, and meaningful alternative text on imagery.',
  },
  {
    title: 'Consistent visual math',
    detail: 'Unified spacing steps, aligned card baselines, harmonious corner radii, and disciplined single-elevation surfaces.',
  },
  {
    title: 'Thoughtful interactive states',
    detail: 'Buttons, filters, forms, and modals are planned for empty, active, validation, and confirmation states cleanly without dead links.',
  },
];

export const TOOLS_APPROACH = [
  {
    title: 'Interface & layout design',
    detail: 'Structured wireframing, component organization, and responsive page composition tailored to each brand’s palette and type.',
  },
  {
    title: 'Platform design workflows',
    detail: 'Dedicated website design approaches for Wix (and Wix Studio), WordPress (Elementor and Gutenberg), Shopify, Zoho, GoDaddy, and Lovable AI.',
  },
  {
    title: 'Typography & contrast checks',
    detail: 'Deliberate two-font pairings verified for legibility across light, warm-paper, and deep dark surfaces.',
  },
  {
    title: 'Responsive viewport testing',
    detail: 'Inspecting desktop, tablet, and narrow mobile widths throughout design and before final sign-off.',
  },
  {
    title: 'Clear client communication',
    detail: 'Concise milestone check-ins, organized written notes, and accessible links so feedback stays focused and easy to give.',
  },
  {
    title: 'Clean asset preparation',
    detail: 'Consistent aspect ratios, clean cropping, and resilient visual fallbacks so pages feel sharp and load smoothly.',
  },
];

export const STUDIO_FAQS = [
  {
    q: 'What types of websites does Danova design?',
    a: 'Danova builds websites across six platforms — Wix (and Wix Studio), WordPress (Elementor and Gutenberg), Shopify, Zoho, GoDaddy, and Lovable AI — focusing on core niches including SaaS websites, real estate websites, restaurant websites, and other business websites (such as landing pages, online stores, and redesigns).',
  },
  {
    q: 'How are the portfolio designs organized?',
    a: 'The portfolio is grouped across design niches (SaaS & Technology and Landing Pages — which are niches, not platforms) and website platforms (WordPress, Wix, and Shopify). Open any project and toggle the Details panel to review its recommended platform stack, compatibility rationale, color palette, and any notes.',
  },
  {
    q: 'Are the portfolio items displayed as original design images?',
    a: 'Yes. Every portfolio entry displays the exact uploaded design image without modification, alongside a full-size viewer (with width and zoom controls) and a direct link to open or download the original image file.',
  },
  {
    q: 'Who will I be working with if I enquire about a project?',
    a: 'You work directly with Amoo Daniel Damilare, Website Designer and founder of Danova, from initial discussion through final review.',
  },
  {
    q: 'Do I need to have my logo, photos, and text ready first?',
    a: 'Having your brand logo and rough notes about your services helps you start smoothly, but everything does not need to be finalized on day one. During discovery, we organize a clear checklist of the content and assets needed for each section.',
  },
  {
    q: 'How are project timelines and pricing determined?',
    a: 'Because every website differs in page count, platform, and complexity, timelines and fees are scoped individually after reviewing your brief. Reach out with a short summary to receive a tailored outline.',
  },
  {
    q: 'How does the contact form on this site send my enquiry?',
    a: 'No backend email server is connected to this site yet, so the form will never pretend to send a hidden email. After validating your details, it prepares a clean project brief you can open directly in your email app (danielamoo030@gmail.com / devdanova9@gmail.com), send via WhatsApp, or copy to your clipboard.',
  },
  {
    q: 'How can I hire or contact Danova directly?',
    a: 'You can email danielamoo030@gmail.com or devdanova9@gmail.com, message on WhatsApp, hire through Paperza, or connect on LinkedIn and Behance using the direct links in the hero, contact section, and footer.',
  },
];
