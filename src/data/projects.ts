import type {
  CaseStudyDetail,
  CategoryMeta,
  PortfolioProject,
  ProjectCategory,
  ProjectSlug,
} from '../types';

export const CATEGORY_META: CategoryMeta[] = [
  {
    id: 'saas',
    label: 'SaaS & Technology',
    shortLabel: 'SaaS & Tech',
    sectionId: 'portfolio-saas',
    sectionNumber: 11,
    categoryKind: 'Design Niche',
    count: 13,
    description:
      'Thirteen original SaaS, technology, fintech, healthcare, and digital product designs created as self-initiated concepts in the SaaS & Technology niche — adaptable to platforms such as Lovable AI, Wix Studio, WordPress, and Zoho Sites.',
  },
  {
    id: 'landing-pages',
    label: 'Landing Pages',
    shortLabel: 'Landing Pages',
    sectionId: 'portfolio-landing-pages',
    sectionNumber: 12,
    categoryKind: 'Design Niche',
    count: 13,
    description:
      'Thirteen standalone conversion-focused landing page designs built around single-goal messaging, lead capture forms, and clear calls to action — original concepts in the Landing Pages niche ready for Wix, WordPress, Zoho, GoDaddy, Shopify, or Lovable AI.',
  },
  {
    id: 'wordpress',
    label: 'WordPress Websites',
    shortLabel: 'WordPress',
    sectionId: 'portfolio-wordpress',
    sectionNumber: 13,
    categoryKind: 'Platform',
    count: 10,
    description:
      'Ten original website designs covering corporate, advisory, editorial, non-profit, construction, publishing, and real estate projects — self-initiated concepts suited to the WordPress platform with Elementor or Gutenberg.',
  },
  {
    id: 'wix',
    label: 'Wix Websites',
    shortLabel: 'Wix',
    sectionId: 'portfolio-wix',
    sectionNumber: 14,
    categoryKind: 'Platform',
    count: 10,
    description:
      'Ten original visual-led designs spanning coaching, interior design, hospitality, agency, and bookshop projects — self-initiated concepts suited to the Wix platform (Wix Studio, Wix Bookings, and Wix CMS).',
  },
  {
    id: 'shopify',
    label: 'Shopify Stores',
    shortLabel: 'Shopify',
    sectionId: 'portfolio-shopify',
    sectionNumber: 15,
    categoryKind: 'Platform',
    count: 18,
    description:
      'Eighteen original e-commerce and storefront designs covering fashion, skincare, jewelry, streetwear, watches, and lifestyle brands — self-initiated portfolio concepts tailored to the Shopify platform.',
  },
];

export const ALL_PROJECTS: PortfolioProject[] = [
  // ───────────────────────── SAAS & TECHNOLOGY (13) ─────────────────────────
  {
    index: 1,
    slug: 'clenergia',
    name: 'Clenergia',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'Green Energy & Sustainability',
    designDirection: 'Sustainable Emerald · Forest Green, Teal & Sunny Yellow',
    typographyStyle: 'Modern geometric sans-serif headings with clean neutral body',
    shortDescription:
      'Green energy consulting and equipment platform website featuring a gradient emerald hero, mission split, and 3-card green energy equipment grid (Substations, EV Chargers, Storage Systems) created as a self-initiated design concept.',
    image: '/assets/aistudio/lad_0c17a955.jpg',
    filename: 'lad_0c17a955.jpg',
    palette: { bg: '#0A2E25', surface: '#FFFFFF', ink: '#141414', accent: '#34D399' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor Pro or Wix Studio',
      rationale:
        'Professional sustainability and infrastructure solutions site with service breakdowns, equipment catalogs, and advisory consultation forms.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 2,
    slug: 'lightreach',
    name: 'LightReach',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'Non-Profit & Community Aid',
    designDirection: 'Warm Humanitarian · Sage Green, Cream & Forest',
    typographyStyle: 'Friendly geometric sans-serif headings and body',
    shortDescription:
      'Charity and humanitarian aid organization landing page featuring a sage-green hero, community gallery, partner row, and storytelling sections created as a self-initiated concept.',
    image: '/assets/aistudio/5845992519483723866_69c3d4e4.jpg',
    filename: '5845992519483723866_69c3d4e4.jpg',
    palette: { bg: '#E4ECE5', surface: '#143826', ink: '#1A2E22', accent: '#70B97D' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + GiveWP or Wix Studio',
      rationale:
        'Humanitarian non-profit site with donation calls to action, impact statistics, partner logos, and storytelling sections.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 3,
    slug: 'pearlwise-dental',
    name: 'Pearlwise Dental',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'Healthcare & Dental Studio',
    designDirection: 'Clinical Trust · Deep Forest Green, Mint & Gold',
    typographyStyle: 'Refined editorial serif headings with clean sans-serif body',
    shortDescription:
      'Dental clinic and studio website featuring a dark forest-green hero, treatment pricing cards, technology overview, orthodontist roster, and booking form created as an independent design concept.',
    image: '/assets/aistudio/5845992519483723865_26623aec.jpg',
    filename: '5845992519483723865_26623aec.jpg',
    palette: { bg: '#0F2B22', surface: '#F5F2EB', ink: '#1A1A1A', accent: '#70C19B' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Amelia Booking + Elementor Pro',
      rationale:
        'Comprehensive healthcare practice site featuring procedure pricing tables, doctor profiles, monthly payment estimators, and online consultation booking.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 4,
    slug: 'apexsaas',
    name: 'ApexSaaS',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'All-in-One SaaS Platform',
    designDirection: 'Tech Corporate · Crisp White, Teal & Navy',
    typographyStyle: 'Clean neo-grotesque sans-serif throughout',
    shortDescription:
      'B2B SaaS platform website featuring a dashboard preview hero, feature cards, workflow stream, verified customer testimonials, and multi-tier pricing created as an independent design concept.',
    image: '/assets/aistudio/5845992519483723863_86ac5abe.jpg',
    filename: '5845992519483723863_86ac5abe.jpg',
    palette: { bg: '#FFFFFF', surface: '#0A2540', ink: '#111827', accent: '#00D4B2' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Lovable AI or Wix Studio',
      rationale:
        'Classic B2B SaaS marketing website with software screenshot framing, feature grids, testimonial cards, and SaaS pricing tiers.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 5,
    slug: 'sas-flow',
    name: 'SAS Flow',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'Workflow Automation & Analytics',
    designDirection: 'Deep Enterprise · Navy Blue & Bright Cyan',
    typographyStyle: 'Bold geometric sans-serif display and body',
    shortDescription:
      'Unified enterprise SaaS platform website featuring a cloud dashboard hero, analytics feature cards, transformation tracker, and tiered pricing plans created as a self-initiated design concept.',
    image: '/assets/aistudio/5845992519483723862_cc9f4214.jpg',
    filename: '5845992519483723862_cc9f4214.jpg',
    palette: { bg: '#0B192C', surface: '#1E3E62', ink: '#FFFFFF', accent: '#00B4D8' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Lovable AI or Wix Studio',
      rationale:
        'Enterprise SaaS marketing platform with deep navy and cyan styling, software analytics previews, testimonial carousels, and pricing matrix.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 6,
    slug: 'finexa',
    name: 'Finexa',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'FinTech & Global Money Transfers',
    designDirection: 'Cloud FinTech · Sky Blue, White & Navy',
    typographyStyle: 'Modern sans-serif headings with financial clarity',
    shortDescription:
      'Global money transfer and financial platform website featuring a mobile app mockup hero, currency conversion calculator, and FAQs created as an independent design concept.',
    image: '/assets/aistudio/5845992519483723861_5792e054.jpg',
    filename: '5845992519483723861_5792e054.jpg',
    palette: { bg: '#FFFFFF', surface: '#F0F4F8', ink: '#0F172A', accent: '#2563EB' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Lovable AI or Wix Studio',
      rationale:
        'FinTech product marketing site featuring interactive currency conversion cards, mobile app previews, customer security badges, and FAQ accordions.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 7,
    slug: 'spectra',
    name: 'Spectra',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'Productivity & Decision-Making SaaS',
    designDirection: 'Warm Minimalist · Alabaster, White & Warm Orange',
    typographyStyle: 'Clean sans-serif headings with orange accent markers',
    shortDescription:
      'Decision-making productivity SaaS website featuring sales overview mobile card previews, solution feature cards, and responsive layout presentation created as a self-initiated concept.',
    image: '/assets/aistudio/5845992519483723860_12c50a19.jpg',
    filename: '5845992519483723860_12c50a19.jpg',
    palette: { bg: '#F9F8F6', surface: '#FFFFFF', ink: '#1F1F1F', accent: '#FF6B00' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Lovable AI or WordPress + Elementor',
      rationale:
        'Productivity SaaS presentation layout highlighting mobile and web app UI views, team logos, feature highlights, and responsive device framing.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 8,
    slug: 'moneyhub',
    name: 'MoneyHub',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'Digital Banking & Finance',
    designDirection: 'Secure FinTech · Dark Emerald, Mint & Charcoal',
    typographyStyle: 'Bold sans-serif display with high-contrast numerical highlights',
    shortDescription:
      'Digital banking and future finance platform website featuring a green gradient hero, credit card security features, investment analytics, and income charts created as an independent design concept.',
    image: '/assets/aistudio/5845992519483723859_40a1b37b.jpg',
    filename: '5845992519483723859_40a1b37b.jpg',
    palette: { bg: '#0A1E17', surface: '#112921', ink: '#FFFFFF', accent: '#10B981' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Lovable AI or Wix Studio',
      rationale:
        'Secure banking SaaS and FinTech platform layout with dark emerald aesthetics, positive feedback stats, financial widget cards, and account setup CTAs.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 9,
    slug: 'yors',
    name: 'YORS',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'AI Dating App & Matchmaking',
    designDirection: 'Vibrant Purple · Deep Violet, Lavender & White',
    typographyStyle: 'Friendly geometric sans-serif headings with bold stats',
    shortDescription:
      'AI dating app landing page featuring a smartphone feed mockup hero, waitlist sign-up form, verified community features, and founder profile created as a self-initiated design concept.',
    image: '/assets/aistudio/5845992519483723858_3b1dbab9.jpg',
    filename: '5845992519483723858_3b1dbab9.jpg',
    palette: { bg: '#1E1238', surface: '#2B1A54', ink: '#FFFFFF', accent: '#A855F7' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Lovable AI or WordPress + Elementor',
      rationale:
        'Consumer app and waitlist landing page featuring mobile app UI mockups, milestone counter badges, feature explanation blocks, and founder bio.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 10,
    slug: 'datasync',
    name: 'DataSync',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'Workflow Automation & Data SaaS',
    designDirection: 'Corporate Cloud · Clean White, Soft Blue & Cyan',
    typographyStyle: 'Professional sans-serif headings with high readability',
    shortDescription:
      'Data integration and workflow automation SaaS website featuring an illustrated integration schema hero, core operational tools, and client testimonials created as an independent design concept.',
    image: '/assets/aistudio/5845992519483723857_2642a6c6.jpg',
    filename: '5845992519483723857_2642a6c6.jpg',
    palette: { bg: '#FFFFFF', surface: '#F0F7FF', ink: '#0F172A', accent: '#0284C7' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor or Lovable AI',
      rationale:
        'B2B SaaS platform template with illustrated workflow diagrams, enterprise client logo marquee, feature benefit boxes, and 14-day free trial CTA.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 11,
    slug: 'active-saas',
    name: 'Active',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'AI Business Growth SaaS',
    designDirection: 'Warm Amber · Crisp White, Soft Gray & Warm Orange',
    typographyStyle: 'Modern geometric sans-serif headings and body',
    shortDescription:
      'AI business growth SaaS platform website featuring analytics card overlays in the hero, solution cards (Real Time Analytics, Content Scheduling, Team Collaboration), and team benefits created as a self-initiated concept.',
    image: '/assets/aistudio/5845992519483723856_f02c1c3e.jpg',
    filename: '5845992519483723856_f02c1c3e.jpg',
    palette: { bg: '#FFFFFF', surface: '#FAFAFA', ink: '#18181B', accent: '#F97316' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Lovable AI or Wix Studio',
      rationale:
        'SaaS marketing layout with floating analytics cards, partner logo bar, feature grid with dashboard mockups, and operational benefit highlights.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 12,
    slug: 'coursesite',
    name: 'CourseSite',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'Online Learning & Coding Courses',
    designDirection: 'Vibrant Gradient · Pure White, Soft Pink & Magenta',
    typographyStyle: 'Friendly geometric sans-serif headings with high-contrast pricing',
    shortDescription:
      'Online education and coding course platform website featuring a gradient pink hero, content milestone counters, featured courses shelf, and clean enrollment cards created as an independent design concept.',
    image: '/assets/aistudio/5845992519483723855_085e1fa5.jpg',
    filename: '5845992519483723855_085e1fa5.jpg',
    palette: { bg: '#FFFFFF', surface: '#FFF0F5', ink: '#1A1A1A', accent: '#EC4899' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + LearnDash or Wix Online Programs',
      rationale:
        'Educational course catalog platform with learner stats, enterprise adopter logos, featured course pricing cards, and category badges.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 13,
    slug: 'nexora-tech',
    name: 'Nexora',
    category: 'saas',
    categoryLabel: 'SaaS & Tech',
    industry: 'AI Tools & Cloud Productivity',
    designDirection: 'Light Cloud Tech · Soft Blue, White & Slate',
    typographyStyle: 'Refined modern sans-serif headings and body',
    shortDescription:
      'AI-powered productivity SaaS platform website featuring layered glassmorphism UI cards in the hero, core workflow pillars, mobile app workspace section, and CTA created as a self-initiated concept.',
    image: '/assets/aistudio/5845992519483723854_d995e39b.jpg',
    filename: '5845992519483723854_d995e39b.jpg',
    palette: { bg: '#FAFCFF', surface: '#E6F0FF', ink: '#0F172A', accent: '#2563EB' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Lovable AI or Wix Studio',
      rationale:
        'Cloud productivity and AI tooling SaaS site with layered glassmorphism graphics, partner logo bar, feature highlight cards, mobile app download banner, and CTA.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },

  // ───────────────────────── LANDING PAGES (13) ─────────────────────────
  {
    index: 14,
    slug: 'elderly-care',
    name: 'Elderly Care',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'Senior Home Care',
    designDirection: 'Direct Lead-Gen · Cyan, Warm Sand & Black',
    typographyStyle: 'Bold sans-serif headings with readable neutral body',
    shortDescription:
      'Single-goal home-care lead-capture landing page design with an above-the-fold contact form, three circular care-type callouts, and alternating content bands created as an independent design concept.',
    image: '/assets/aistudio/behance_project_1776078776995_4333debf.jpg',
    filename: 'behance_project_1776078776995_4333debf.jpg',
    palette: { bg: '#FFFFFF', surface: '#DFD9CD', ink: '#1A1D21', accent: '#14C8E8' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor, Wix Studio, or Zoho Sites',
      rationale:
        'Classic standalone conversion landing page focused on one goal (family care enquiry) with a hero lead form, three care pillars, testimonial block, and closing CTA.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
    featuredCaseStudy: true,
  },
  {
    index: 15,
    slug: 'readprese',
    name: 'ReadPrese',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'Real Estate Lead Generation',
    designDirection: 'High-Trust Conversion · Petrol Teal & Honey Gold',
    typographyStyle: 'Clean architectural sans-serif headings and body',
    shortDescription:
      'Real estate advisor lead-capture landing page design featuring a twilight hero, prominent access form, 3-point strip, 6 benefit cards, and a split closing CTA created as a self-initiated concept.',
    image: '/assets/aistudio/behance_project_1784891479408_08f96992.jpg',
    filename: 'behance_project_1784891479408_08f96992.jpg',
    palette: { bg: '#144B53', surface: '#F4F2EE', ink: '#1FFFFFF', accent: '#F2BF5E' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor or Wix Studio',
      rationale:
        'Structured around a single conversion outcome — capturing enquiries for local listings — via an above-the-fold form supported by a 6-card benefit grid.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 16,
    slug: 'ebook',
    name: 'Ebook',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'Digital Reading & E-Books',
    designDirection: 'Atmospheric Editorial · Obsidian & Burnt Orange',
    typographyStyle: 'Tall uppercase display headline with crisp sans-serif body',
    shortDescription:
      'Focused digital-reading landing page design opening with a dark open-book hero, feature row, editorial highlight, and newsletter capture created as an independent design concept.',
    image: '/assets/aistudio/behance_project_1784891479951_f1c0c2b3.jpg',
    filename: 'behance_project_1784891479951_f1c0c2b3.jpg',
    palette: { bg: '#181C21', surface: '#FFFFFF', ink: '#FFFFFF', accent: '#F06D15' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Wix Studio or WordPress + Gutenberg/Elementor',
      rationale:
        'Single-scroll promotional landing page built to guide readers toward a primary CTA and footer newsletter signup without multi-page catalog overhead.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 17,
    slug: 'landing-epargne',
    name: 'Epargne & Projets',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'Personal Savings & Financial Planning',
    designDirection: 'Vibrant Green · Fresh Mint, White & Emerald',
    typographyStyle: 'Bold clean sans-serif display with high-contrast numerical highlights',
    shortDescription:
      'French-language savings and financial planning landing page featuring a green gradient hero with app preview, key metrics, 3 savings pillars, and an interactive simulation CTA created as a self-initiated concept.',
    image: '/assets/aistudio/5848244319297408976_c0a2e1a1.jpg',
    filename: '5848244319297408976_c0a2e1a1.jpg',
    palette: { bg: '#FFFFFF', surface: '#E6F4EA', ink: '#1A1A1A', accent: '#10B981' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Wix Studio or WordPress + Elementor',
      rationale:
        'Conversion-focused landing page with multi-step financial planning calls to action and metric counters.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 18,
    slug: 'landing-viral',
    name: 'Viral Content Accelerator',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'Creator Economy & Social Media Growth',
    designDirection: 'Dark Creator Studio · Obsidian, White & Neon Yellow',
    typographyStyle: 'Bold geometric sans-serif headings with high-contrast statistics',
    shortDescription:
      'Creator economy accelerator landing page featuring a dark obsidian hero with mobile mockups, platform badges, coaching months, viral templates, creator case studies, and pricing created as an independent concept.',
    image: '/assets/aistudio/5848244319297408975_36689557.jpg',
    filename: '5848244319297408975_36689557.jpg',
    palette: { bg: '#0A0A0A', surface: '#141414', ink: '#FFFFFF', accent: '#FACC15' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Lovable AI or Wix Studio',
      rationale:
        'High-converting creator sales landing page with social proof badges, feature bento grid, and pricing table.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 19,
    slug: 'landing-mindstamp',
    name: 'Mindstamp Analytics',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'SaaS, Video Analytics & AI',
    designDirection: 'Tech Blue · Deep Indigo, White & Cyan',
    typographyStyle: 'Clean geometric sans-serif headings with illustration accents',
    shortDescription:
      'Video analytics and SaaS landing page featuring an illustration hero with video playback controls, analytics dashboard, feature tree diagram, modular cards, and user testimonials created as a self-initiated concept.',
    image: '/assets/aistudio/5848244319297408974_56442c91.jpg',
    filename: '5848244319297408974_56442c91.jpg',
    palette: { bg: '#0B132B', surface: '#1C2541', ink: '#FFFFFF', accent: '#00F0FF' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Lovable AI or Wix Studio',
      rationale:
        'SaaS product landing page combining illustration graphics, feature tree architectures, and modular ROI blocks.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 20,
    slug: 'landing-aeline',
    name: 'Aeline AI Strategy',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'AI Consulting & Enterprise Automation',
    designDirection: 'Deep Blue Professional · Navy Blue, Cyan & Gold',
    typographyStyle: 'Refined editorial serif headings with clean sans-serif body',
    shortDescription:
      'AI consulting and strategy landing page featuring a framed navigation bar, blue portrait hero, bento feature cards, measurable commitment metrics, and partner logo strip created as an independent design concept.',
    image: '/assets/aistudio/5848244319297408973_2c4c6853.jpg',
    filename: '5848244319297408973_2c4c6853.jpg',
    palette: { bg: '#0A192F', surface: '#172A45', ink: '#FFFFFF', accent: '#38BDF8' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor Pro or Lovable AI',
      rationale:
        'Corporate consulting landing page with metric counters, bento UI cards, and client trust indicators.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 21,
    slug: 'landing-verdura',
    name: 'Verdura Luxury Real Estate',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'Luxury Real Estate & Architecture',
    designDirection: 'Architectural Green · Deep Pine, Cream & Gold',
    typographyStyle: 'Elegant display serif headings with crisp sans-serif',
    shortDescription:
      'Luxury real estate landing page featuring a twilight villa pool hero, interactive property search filter bar, curated exceptional homes gallery, and service cards created as a self-initiated design concept.',
    image: '/assets/aistudio/5848244319297408972_225cf5e0.jpg',
    filename: '5848244319297408972_225cf5e0.jpg',
    palette: { bg: '#0C231E', surface: '#163830', ink: '#FFFFFF', accent: '#D4AF37' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Houzez / JetEngine or Wix Studio',
      rationale:
        'High-end real estate landing page with property search bar, featured listings grid, and agency services overview.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 22,
    slug: 'landing-loans',
    name: 'New Hope Loans',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'Financial Services & Personal Loans',
    designDirection: 'Warm Amber · Sunset Orange, Cream & Forest Green',
    typographyStyle: 'Bold warm sans-serif display and body',
    shortDescription:
      'Personal loan and financial services landing page featuring a sunlit family hero, accreditation badges, 3-step loan process, professional solutions grid, and customer testimonial quotes created as an independent concept.',
    image: '/assets/aistudio/5848244319297408971_780beb32.jpg',
    filename: '5848244319297408971_780beb32.jpg',
    palette: { bg: '#FFFAF0', surface: '#F97316', ink: '#1C1917', accent: '#EA580C' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor, Wix Studio, or GoDaddy',
      rationale:
        'Financial services lead-generation landing page with accreditation logos, process steps, and comparison cards.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 23,
    slug: 'landing-aelixa',
    name: 'Aelixa Strategy',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'Digital Marketing & Growth Strategy',
    designDirection: 'Sunny Strategy · Warm Cream, Charcoal & Yellow Gold',
    typographyStyle: 'Classic serif headings with clean neo-grotesque sans-serif',
    shortDescription:
      'Digital marketing strategist landing page featuring a warm cream background, portrait hero with growth metrics, client brand logo row, philosophy section, and expertise cards created as a self-initiated concept.',
    image: '/assets/aistudio/5848244319297408970_280e24c5.jpg',
    filename: '5848244319297408970_280e24c5.jpg',
    palette: { bg: '#FEFCE8', surface: '#1E293B', ink: '#1E293B', accent: '#EAB308' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor, Wix Studio, or GoDaddy',
      rationale:
        'Personal brand marketing consultant landing page combining case studies, performance metrics, and service pillars.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 24,
    slug: 'landing-authore',
    name: 'Authore Book Launch',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'Book Publishing & Author Landing Page',
    designDirection: 'Editorial Parchment · Soft Gray, Crimson Red & Black',
    typographyStyle: 'High-contrast literary serif headlines with clean sans-serif',
    shortDescription:
      'Book launch landing page featuring a parchment background, author rating badges, 3D book mockup hero, feature card slider, author profile block, and table of contents created as an independent design concept.',
    image: '/assets/aistudio/5848244319297408969_34e89a13.jpg',
    filename: '5848244319297408969_34e89a13.jpg',
    palette: { bg: '#F4F1EA', surface: '#991B1B', ink: '#1C1917', accent: '#DC2626' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify or WordPress + WooCommerce',
      rationale:
        'Author and book sales landing page with editorial reviews, 3D book preview, author bio, and table of contents index.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 25,
    slug: 'landing-coonect',
    name: 'Coonect Video',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'SaaS, Video Conferencing & Team Collaboration',
    designDirection: 'Clean SaaS · White, Fresh Green & Slate Blue',
    typographyStyle: 'Modern geometric sans-serif headings and body',
    shortDescription:
      'Video conferencing and team collaboration SaaS landing page featuring a clean white background, email waitlist capture form, video call UI mockup hero, and user feedback cards created as a self-initiated concept.',
    image: '/assets/aistudio/5848244319297408968_12b0878e.jpg',
    filename: '5848244319297408968_12b0878e.jpg',
    palette: { bg: '#FFFFFF', surface: '#059669', ink: '#18181B', accent: '#10B981' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Lovable AI or Zoho Sites',
      rationale:
        'SaaS landing page with email capture form, interactive video call screenshot frame, and testimonial cards.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 26,
    slug: 'landing-rayven',
    name: 'Rayven Global Hiring',
    category: 'landing-pages',
    categoryLabel: 'Landing Page',
    industry: 'Global HR & International Hiring Services',
    designDirection: 'Minimalist Corporate · Warm White, Beige & Charcoal',
    typographyStyle: 'Clean neo-grotesque sans-serif throughout',
    shortDescription:
      'Global HR and international hiring services landing page featuring a minimalist warm white background, typography-led value proposition hero, team photography, and onboarding status card widget created as an independent concept.',
    image: '/assets/aistudio/5848244319297408967_5cd0c1be.jpg',
    filename: '5848244319297408967_5cd0c1be.jpg',
    palette: { bg: '#FAFAF9', surface: '#E7E5E4', ink: '#1C1917', accent: '#78716C' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor or Zoho Sites',
      rationale:
        'B2B global recruitment and HR services landing page with clean typography, team visuals, and onboarding widget preview.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },

  // ───────────────────────── WORDPRESS (10) ─────────────────────────
  {
    index: 27,
    slug: 'actura',
    name: 'Actura',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    industry: 'Construction & Home Building',
    designDirection: 'Industrial · Black, White & Amber',
    typographyStyle: 'Bold condensed sans-serif with clean geometric body',
    shortDescription:
      'Private home construction website design featuring facade callout markers, overlapping build-type cards, and a per-square-meter pricing grid created as an independent design concept.',
    image: '/assets/aistudio/behance_project_1784891479087_16fe3bb1.jpg',
    filename: 'behance_project_1784891479087_16fe3bb1.jpg',
    palette: { bg: '#FFFFFF', surface: '#141517', ink: '#141517', accent: '#F4C01E' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor Pro + ACF + WooCommerce',
      rationale:
        'Multi-page construction layout covering Services, Portfolio, Blog, and Shop. Custom post types organize builds cleanly, and Elementor hotspots handle the facade markers.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
    featuredCaseStudy: true,
  },
  {
    index: 28,
    slug: 'biztop',
    name: 'Biztop',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    industry: 'Business Consulting',
    designDirection: 'Bold Corporate · Pine & Lime',
    typographyStyle: 'Condensed display headings with modern sans-serif body',
    shortDescription:
      'Business consulting website design pairing deep pine-emerald surfaces with bright lime accents, notched feature cards, and structured appointment CTAs created as a self-initiated concept.',
    image: '/assets/aistudio/behance_project_1784891479160_0d6b23f2.jpg',
    filename: 'behance_project_1784891479160_0d6b23f2.jpg',
    palette: { bg: '#042B28', surface: '#F8F9F3', ink: '#FFFFFF', accent: '#A3F066' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor Pro + Amelia/Bookly + Yoast SEO',
      rationale:
        'Multi-page consulting layout with insight articles, service sections, and appointment scheduling. Notched card treatments translate cleanly using Elementor containers.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 29,
    slug: 'intime',
    name: 'Intime',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    industry: 'Business Solutions & Advisory',
    designDirection: 'Editorial Corporate · Crimson & Stone',
    typographyStyle: 'Classic editorial serif headings with sans-serif body',
    shortDescription:
      'Advisory firm website design with a contact header, vertical hero indicators, split photo feature cards, circular progress rings, and a milestone timeline created as an independent design concept.',
    image: '/assets/aistudio/behance_project_1784891479229_426b2cbb.jpg',
    filename: 'behance_project_1784891479229_426b2cbb.jpg',
    palette: { bg: '#FFFFFF', surface: '#F3F1ED', ink: '#1C1C1E', accent: '#B81D24' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor Pro + ACF + Contact Form 7',
      rationale:
        'Multi-page editorial corporate layout with utility bar, Projects archive, Blog, and appointment enquiry structure suited to WordPress.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 30,
    slug: 'alexi',
    name: 'Alexi',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    industry: 'Business & IT Agency',
    designDirection: 'High-Contrast Modern · Charcoal & Acid Lime',
    typographyStyle: 'Geometric sans-serif display and body pairing',
    shortDescription:
      'Agency website design combining dark slate photography, acid-lime accents, a structured services matrix, and team showcase created as a self-initiated design concept.',
    image: '/assets/aistudio/behance_project_1784891479330_3e6f9e4e.jpg',
    filename: 'behance_project_1784891479330_3e6f9e4e.jpg',
    palette: { bg: '#23262E', surface: '#FFFFFF', ink: '#FFFFFF', accent: '#C8FF2E' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor Pro + ACF (Case Studies & Team)',
      rationale:
        'Structured around Team, Case Study, and News archives alongside quote request sections — a natural fit for WordPress custom post types.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 31,
    slug: 'seonesia',
    name: 'Seonesia',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    industry: 'SEO & Digital Marketing',
    designDirection: 'Editorial Growth · Forest Emerald & Lime',
    typographyStyle: 'Soft editorial serif headlines with clean sans-serif body',
    shortDescription:
      'SEO agency website design pairing serif headlines with a grid-lined emerald hero, rounded highlight capsules, and clean white service cards created as an independent design concept.',
    image: '/assets/aistudio/behance_project_1784891479479_21e58cfa.jpg',
    filename: 'behance_project_1784891479479_21e58cfa.jpg',
    palette: { bg: '#054839', surface: '#ECF8D5', ink: '#FFFFFF', accent: '#B7F05E' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Gutenberg/Elementor + Rank Math SEO',
      rationale:
        'SEO agencies depend on semantic markup, schema control, and fast blog publishing, making WordPress a strong production platform.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 32,
    slug: 'taxzu',
    name: 'Taxzu',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    industry: 'Tax & Financial Advisory',
    designDirection: 'Structured Corporate · Pine Teal & Sunflower',
    typographyStyle: 'Clean neo-grotesque sans-serif throughout',
    shortDescription:
      'Tax advisory website design featuring a floating navigation bar, stacked differentiator rows, prominent key figures, and an alternating service grid created as a self-initiated concept.',
    image: '/assets/aistudio/behance_project_1784891479611_2050f57c.jpg',
    filename: 'behance_project_1784891479611_2050f57c.jpg',
    palette: { bg: '#055046', surface: '#FFFFFF', ink: '#FFFFFF', accent: '#F6D835' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor Pro + ACF + WPForms',
      rationale:
        'Multi-page advisory structure combining Services, Case Studies, Blog, and enquiry forms. All rounded containers and alternating grid cards implement cleanly in Elementor.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 33,
    slug: 'kindflow',
    name: 'KindFlow',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    industry: 'Non-Profit & Charity',
    designDirection: 'Warm Humanitarian · Deep Forest, Coral & Amber',
    typographyStyle: 'Friendly geometric sans-serif display and body',
    shortDescription:
      'Charity organization website design anchored by a rounded dark-forest hero, cause cards with circular icons, volunteer pathways, and donation calls to action created as an independent concept.',
    image: '/assets/aistudio/behance_project_1784891480671_9b287a78.jpg',
    filename: 'behance_project_1784891480671_9b287a78.jpg',
    palette: { bg: '#F7F3EC', surface: '#102924', ink: '#102924', accent: '#EF5A24' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor Pro + GiveWP + The Events Calendar',
      rationale:
        'Non-profits benefit from donation workflows, campaign progress tracking, event calendars, and volunteer forms — well supported by WordPress with GiveWP.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 34,
    slug: 'auteur',
    name: 'Auteur',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    industry: 'Book Publishing & Review Magazine',
    designDirection: 'Literary Editorial · Parchment & Vermilion',
    typographyStyle: 'High-contrast literary serif paired with book serif body',
    shortDescription:
      'Monthly book review publication and bookstore design featuring a centered serif masthead, floral monogram welcome panel, featured book showcase, and shop section created as an independent concept.',
    image: '/assets/aistudio/behance_project_1784891480152_946bd1f6.jpg',
    filename: 'behance_project_1784891480152_946bd1f6.jpg',
    palette: { bg: '#F4F1EA', surface: '#FFFFFF', ink: '#22201E', accent: '#DF543B' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + WooCommerce + Editorial Blog + Events Calendar',
      rationale:
        'Pairs a magazine-style monthly review archive with an online bookshop and event schedule — a strong match for WordPress + WooCommerce.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
    featuredCaseStudy: true,
  },
  {
    index: 35,
    slug: 'rent-hu',
    name: 'Rent H&U',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    industry: 'Real Estate & Rentals',
    designDirection: 'Crisp Architectural · Ocean Navy & White',
    typographyStyle: 'Contemporary sans-serif headings and body',
    shortDescription:
      'Property rental website design featuring a twilight architectural hero, 3-field search capsule, rounded-corner property listing cards, and step-by-step intro created as a self-initiated concept.',
    image: '/assets/aistudio/behance_project_1784891478810_5f087006.jpg',
    filename: 'behance_project_1784891478810_5f087006.jpg',
    palette: { bg: '#FFFFFF', surface: '#0A324D', ink: '#0F172A', accent: '#1D668E' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor + JetEngine / ACF (or Houzez)',
      rationale:
        'Property directories with location, typology, and price filtering alongside SEO-friendly listing pages align directly with WordPress + JetEngine or ACF.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 36,
    slug: 'pouils',
    name: 'Pouils',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    industry: 'Eco-Friendly Real Estate',
    designDirection: 'Organic Daylight · Moss Green & Cream',
    typographyStyle: 'Warm rounded grotesque headings with clean sans-serif body',
    shortDescription:
      'Sustainable real estate website design featuring a timber cabin hero, sage search capsule, circular badges, and eco-home listing cards created as an independent design concept.',
    image: '/assets/aistudio/behance_project_1784891478914_2310ede5.jpg',
    filename: 'behance_project_1784891478914_2310ede5.jpg',
    palette: { bg: '#FAFBF8', surface: '#EDF4E6', ink: '#1C2B1A', accent: '#3A7332' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'WordPress + Elementor + ACF Custom Post Types',
      rationale:
        'Directory of sustainable homes with custom listing attributes, search fields, and agent contact flows fits WordPress + ACF cleanly.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },

  // ───────────────────────── WIX (10) ─────────────────────────
  {
    index: 37,
    slug: 'lisa-johnson',
    name: 'Lisa Johnson',
    category: 'wix',
    categoryLabel: 'Wix',
    industry: 'Life & Wellness Coaching',
    designDirection: 'Warm Personal Brand · Peach Sand & Tangerine',
    typographyStyle: 'Script signature wordmark paired with clean sans-serif',
    shortDescription:
      'Personal coaching website design pairing a signature wordmark with a portrait hero, phone contact card, warm peach sections, and service offerings created as an independent design concept.',
    image: '/assets/aistudio/behance_project_1784891479813_7fdfdc72.jpg',
    filename: 'behance_project_1784891479813_7fdfdc72.jpg',
    palette: { bg: '#F7EAE0', surface: '#FFFFFF', ink: '#141414', accent: '#F0641F' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Wix Studio + Wix Bookings + Wix Online Programs + Wix Events',
      rationale:
        'Solo coaching practices offering 1:1 sessions, workshops, and video programs align cleanly with Wix’s built-in booking and program tools.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 38,
    slug: 'modern-home-decor',
    name: 'Modern Home Decor',
    category: 'wix',
    categoryLabel: 'Wix',
    industry: 'Interior Design Studio',
    designDirection: 'Layered Earthy · Sage Olive & Terracotta',
    typographyStyle: 'Bold uppercase display sans-serif with clean body',
    shortDescription:
      'Interior design studio layout combining a warm living-room hero, deep sage-green concepts band, cream highlight tiles, and room gallery created as a self-initiated design concept.',
    image: '/assets/aistudio/behance_project_1784891478990_d165fc67.jpg',
    filename: 'behance_project_1784891478990_d165fc67.jpg',
    palette: { bg: '#5F7D5B', surface: '#F8F4E8', ink: '#1E221D', accent: '#A45D30' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Wix Studio + Wix Pro Gallery + Wix Forms',
      rationale:
        'Visual-first studio layout composed of stacked color bands, overlapping cards, and room galleries — straightforward to manage in Wix Studio.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 39,
    slug: 'aivora',
    name: 'Aivora',
    category: 'wix',
    categoryLabel: 'Wix',
    industry: 'Financial Advisory & Onboarding',
    designDirection: 'Refined Fintech · Deep Slate Teal & Sage',
    typographyStyle: 'Modern geometric sans-serif throughout',
    shortDescription:
      'Financial growth website design featuring a navigation bar, badge graphic, team photos, and a 6-step registration layout created as an independent design concept.',
    image: '/assets/aistudio/behance_project_1784891479716_78d9212e.jpg',
    filename: 'behance_project_1784891479716_78d9212e.jpg',
    palette: { bg: '#133537', surface: '#F5F9FA', ink: '#FFFFFF', accent: '#6C8C8D' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Wix Studio + Wix Forms + Wix Members + Wix Blog',
      rationale:
        'Modern visual composition with overlapping imagery, circular badge detail, and guided onboarding steps suits Wix Studio’s visual layout canvas and forms.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 40,
    slug: 'trinity-global-press',
    name: 'Trinity Global Press',
    category: 'wix',
    categoryLabel: 'Wix',
    industry: 'Faith-Based Book Publishing',
    designDirection: 'Editorial Warmth · Ivory, Slate & Gold',
    typographyStyle: 'Graceful editorial serif paired with light sans-serif',
    shortDescription:
      'Independent publishing house website design featuring curved gold wave dividers, arched staggered photos, author packet form, and service cards created as an independent design concept.',
    image: '/assets/aistudio/behance_project_1784891480073_11b40d69.jpg',
    filename: 'behance_project_1784891480073_11b40d69.jpg',
    palette: { bg: '#FAFAFA', surface: '#EDF0F5', ink: '#1A1A1A', accent: '#D4A843' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Wix Studio + Wix Forms + Shape Dividers',
      rationale:
        'Wix Studio supports curved shape dividers, arched image frames, and boutique author enquiry forms cleanly for small publishing teams.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 41,
    slug: 'gaio',
    name: 'GAÏO Saint-Tropez',
    category: 'wix',
    categoryLabel: 'Wix',
    industry: 'Restaurant, Cabaret & Club',
    designDirection: 'Luxury Hospitality · Obsidian & Champagne',
    typographyStyle: 'Towering high-contrast display serif with restrained sans-serif',
    shortDescription:
      'Long-form hospitality design for a Nikkei restaurant, cabaret, and club featuring high-contrast serif typography, Greek-key dividers, dining band, cabaret roster, and lineup created as an independent concept.',
    image: '/assets/aistudio/gaio_a4e1e4a4.jpg',
    filename: 'gaio_a4e1e4a4.jpg',
    palette: { bg: '#000000', surface: '#FBF0D9', ink: '#FBF0D9', accent: '#A79256' },
    platformVerification: {
      status: 'Verified with note',
      recommendedStack: 'Wix Studio + Wix Restaurants / Table Reservations',
      rationale:
        'Wix Studio handles layered editorial sections, custom CSS motifs, marquee typography, and native table reservation flows.',
      note: 'Because this design is heavily editorial, bespoke motion choreography can also suit Lovable AI alongside Wix Studio.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
    featuredCaseStudy: true,
  },
  {
    index: 42,
    slug: 'nexis',
    name: 'Nexis',
    category: 'wix',
    categoryLabel: 'Wix',
    industry: 'Software & Digital Agency',
    designDirection: 'Neo-Brutalist Modern · Black, White & Butter Yellow',
    typographyStyle: 'Expressive rounded grotesque headings with crisp sans-serif',
    shortDescription:
      'Stacked rounded-island agency presentation featuring hard-shadow buttons, dark metrics bar, service cards, project showcase, and contact form created as a self-initiated concept.',
    image: '/assets/aistudio/behance_project_1784891480455_ae30715f.jpg',
    filename: 'behance_project_1784891480455_ae30715f.jpg',
    palette: { bg: '#0B0B0D', surface: '#FFFFFF', ink: '#FFFFFF', accent: '#FFD84D' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Wix Studio + Wix CMS + Wix Forms',
      rationale:
        'Compact agency marketing site with expressive rounded containers, hard drop shadows, CMS-driven project cards, and a toggleable enquiry form — a clean fit for Wix Studio.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 43,
    slug: 'chia-pet',
    name: 'Chia Pet',
    category: 'wix',
    categoryLabel: 'Wix',
    industry: 'Pop-Culture Retail & Storefront',
    designDirection: 'Retro Pop-Art · Cream, Rainbow & Purple Stripes',
    typographyStyle: 'Playful chunky rounded display with clean pill navigation',
    shortDescription:
      'Playful drop-style storefront design featuring a pill-outlined cream masthead, rainbow free-shipping stripe, striped purple backdrop, and illustrated product blocks created as an independent concept.',
    image: '/assets/aistudio/behance_project_1784535317349_61a52d79.jpg',
    filename: 'behance_project_1784535317349_61a52d79.jpg',
    palette: { bg: '#2A1B54', surface: '#FCFBF4', ink: '#FFFFFF', accent: '#F2CE2C' },
    platformVerification: {
      status: 'Verified with note',
      recommendedStack: 'Wix Studio + Wix Stores (Alternative: Shopify)',
      rationale:
        'Wix Studio handles the retro layout, pill nav, striped canvas, and promo bar, while Wix Stores covers cart, account, and checkout for a focused catalog.',
      note: 'Because this is an e-commerce storefront, Wix Stores is required on Wix; for larger retail catalogs, Shopify or WordPress + WooCommerce is also a strong fit.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 44,
    slug: 'dorina',
    name: 'Dorina',
    category: 'wix',
    categoryLabel: 'Wix',
    industry: 'Book Discovery & Reading Hub',
    designDirection: 'Playful Mint · Aqua, Turquoise & Coral',
    typographyStyle: 'Friendly geometric sans-serif throughout',
    shortDescription:
      'Bright book discovery website design with a stacked-book hero, multi-filter dropdown fields, collection cards, and newsletter signup bar created as an independent design concept.',
    image: '/assets/aistudio/behance_project_1784891480248_e3db82d4.jpg',
    filename: 'behance_project_1784891480248_e3db82d4.jpg',
    palette: { bg: '#B8EFE0', surface: '#5FE3C6', ink: '#0A3C4C', accent: '#F45060' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Wix Studio + Wix CMS (Dynamic Filters & Input Controls)',
      rationale:
        'Wix CMS datasets connected to dropdown inputs support the multi-filter reading catalog and curated collection bands smoothly.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 45,
    slug: 'burello-books',
    name: 'Burello Books',
    category: 'wix',
    categoryLabel: 'Wix',
    industry: 'Independent Bookshop & Editions',
    designDirection: 'Calm Editorial Retail · Pine Teal & Terracotta',
    typographyStyle: 'Editorial serif headings paired with crisp sans-serif',
    shortDescription:
      'Independent bookshop website design pairing a bookshelf hero in deep pine teal with edition cards, reader reviews, and a dark catalog strip created as a self-initiated concept.',
    image: '/assets/aistudio/behance_project_1784891480352_0f99ceb3.jpg',
    filename: 'behance_project_1784891480352_0f99ceb3.jpg',
    palette: { bg: '#0D4140', surface: '#FFFFFF', ink: '#FFFFFF', accent: '#E26338' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Wix Studio + Wix Stores + Wix CMS',
      rationale:
        'Boutique curated catalog with tinted edition cards, review section, and compact storefront structure fits Wix Studio + Wix Stores cleanly.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 46,
    slug: 'becmer-books',
    name: 'Becmer Books',
    category: 'wix',
    categoryLabel: 'Wix',
    industry: 'Book & Cover Design Studio',
    designDirection: 'Vibrant Bento Grid · Charcoal, Teal & Coral',
    typographyStyle: 'Bold geometric grotesque headings with clean sans-serif body',
    shortDescription:
      'Creative book-design studio layout uniting a charcoal hero with an asymmetric bento showcase, editorial photography tiles, and inquiry section created as an independent concept.',
    image: '/assets/aistudio/behance_project_1784891480547_280ec063.jpg',
    filename: 'behance_project_1784891480547_280ec063.jpg',
    palette: { bg: '#1F2224', surface: '#FFFFFF', ink: '#FFFFFF', accent: '#F25444' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Wix Studio (CSS Grid Bento) + Wix CMS + Wix Forms',
      rationale:
        'Wix Studio’s responsive CSS Grid editor is well suited to asymmetric multi-color bento compositions across desktop and mobile.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },

  // ───────────────────────── SHOPIFY (18) ─────────────────────────
  {
    index: 47,
    slug: 'lunora-fashion',
    name: 'Lunora Fashion',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Women’s & Men’s Fashion',
    designDirection: 'Editorial Neutral · Ivory, Beige & Black',
    typographyStyle: 'Refined serif display headings paired with clean sans-serif body',
    shortDescription:
      'Modern fashion storefront design featuring an editorial hero, collection grid, split promo banners, best sellers, and newsletter signup created as a self-initiated e-commerce concept.',
    image: '/assets/aistudio/f1f89a2234f49599aede9c304f27cd18.webp_1af4541d.jpg',
    filename: 'f1f89a2234f49599aede9c304f27cd18.webp_1af4541d.jpg',
    palette: { bg: '#FAF9F7', surface: '#F2EDE6', ink: '#141414', accent: '#C8B6A1' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0 (Dawn / Prestige-style architecture)',
      rationale:
        'Standard full-length apparel storefront covering collection navigation, promo banners, rated product grids, trust icons, and newsletter capture.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 48,
    slug: 'chicvow',
    name: 'Chicvow',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Women’s Apparel & Accessories',
    designDirection: 'Vibrant Pop · Crimson Red & Blush Pink',
    typographyStyle: 'Playful bold serif wordmark and headline with rounded sans-serif body',
    shortDescription:
      'High-energy women’s fashion storefront featuring a crimson hero, category dropdown, pill category banners, icon tabs, and product grid created as an independent design concept.',
    image: '/assets/aistudio/64b6d7f570bd679ef8b0b1f68ad3fcd3.webp_71796a11.jpg',
    filename: '64b6d7f570bd679ef8b0b1f68ad3fcd3.webp_71796a11.jpg',
    palette: { bg: '#FFF7F7', surface: '#E1153A', ink: '#1B1416', accent: '#FF6B6B' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0 + Product Reviews & Wishlist',
      rationale:
        'Direct-to-consumer clothing storefront organized around collection pills, category icon filters, product badges, and quick add-to-cart cards.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 49,
    slug: 'lumora',
    name: 'Lumora',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Fashion, Home & Lifestyle',
    designDirection: 'Soft Botanical · Cream, Blush & Deep Pine',
    typographyStyle: 'Classic editorial serif with italic emphasis and neutral sans-serif',
    shortDescription:
      'Multi-category lifestyle storefront pairing a botanical blush hero and product card with circular category thumbnails and a New Arrivals strip created as a self-initiated concept.',
    image: '/assets/aistudio/a057f5177bf2bf7f95c348e25bd26fba.webp_6fd899ba.jpg',
    filename: 'a057f5177bf2bf7f95c348e25bd26fba.webp_6fd899ba.jpg',
    palette: { bg: '#F8F5F0', surface: '#1E3A34', ink: '#1A1D1B', accent: '#E2B7B3' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0 + Shopify Email',
      rationale:
        'Multi-collection storefront (Women, Men, Home & Living, Beauty, Accessories) with featured hero product card, promotional banner, and subscriber bar.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 50,
    slug: 'tua',
    name: 'TUA',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Minimalist Fashion & Fragrance',
    designDirection: 'Minimalist Luxury · Warm Ivory & Taupe',
    typographyStyle: 'High-contrast serif display wordmark with light sans-serif',
    shortDescription:
      'Spanish-language minimalist boutique design with a centered split masthead, editorial hero, taupe sale banner, and category cards created as an independent design concept.',
    image: '/assets/aistudio/cb6a0f47a97a49f176e43ffbe2293bec.webp_a439fb7c.jpg',
    filename: 'cb6a0f47a97a49f176e43ffbe2293bec.webp_a439fb7c.jpg',
    palette: { bg: '#F6F2EC', surface: '#C7B19B', ink: '#1A1816', accent: '#9E866E' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0 (Shopify Markets / Spanish locale)',
      rationale:
        'Clean boutique layout highlighting apparel, accessories, perfume, and seasonal markdowns with full support for Spanish-language storefront localization.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 51,
    slug: 'tirexyes',
    name: 'Tirexyes',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Contemporary Apparel',
    designDirection: 'Warm Editorial · Espresso Brown, White & Coral',
    typographyStyle: 'Rounded modern display headings with clean sans-serif',
    shortDescription:
      'Apparel storefront concept combining header bar, portrait hero, feature icons, promotional promo cards, and product row created as a self-initiated design concept.',
    image: '/assets/aistudio/e2288dc5618ed95b92c68de9cdad1ff3_02cdff0b.jpg',
    filename: 'e2288dc5618ed95b92c68de9cdad1ff3_02cdff0b.jpg',
    palette: { bg: '#FFFFFF', surface: '#3D261C', ink: '#1D1D1F', accent: '#F07152' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0 + Product Reviews',
      rationale:
        'Structured storefront with announcement bar, promotional hero banner, icon benefits row, 3-column collection promos, and featured products grid.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 52,
    slug: 'pressmart',
    name: 'PressMart',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Multi-Category Fashion & Retail',
    designDirection: 'Classic Marketplace · Crisp White & Emerald Green',
    typographyStyle: 'Script promotional accent with bold geometric sans-serif',
    shortDescription:
      'High-catalog fashion and accessories storefront featuring header search, emerald category bar, circular category links, Deals of The Day grid, and tabbed product shelf created as a concept.',
    image: '/assets/aistudio/1d712529eef4fa6d4dc5423644f8dc4b_cd675815.jpg',
    filename: '1d712529eef4fa6d4dc5423644f8dc4b_cd675815.jpg',
    palette: { bg: '#FFFFFF', surface: '#008B62', ink: '#1A1D1F', accent: '#008B62' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0 + Predictive Search & Mega Menu',
      rationale:
        'Large-catalog department-store layout suited to Shopify with category mega-menu, multi-currency selector, discount badges, and tabbed collection shelves.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 53,
    slug: 'aura-skincare',
    name: 'Aura Skincare',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Skincare & Beauty',
    designDirection: 'Clean Botanical · Warm Stone & Charcoal',
    typographyStyle: 'Refined editorial serif paired with crisp uppercase sans-serif',
    shortDescription:
      'Skincare storefront featuring a marble product hero, routine categories, best sellers with quick-add triggers, press strip, and newsletter bar created as an independent design concept.',
    image: '/assets/aistudio/eac1ea878f2ca918993fbcd3240db083.webp_fecfda92.jpg',
    filename: 'eac1ea878f2ca918993fbcd3240db083.webp_fecfda92.jpg',
    palette: { bg: '#FAF9F7', surface: '#EFECE6', ink: '#1A1918', accent: '#8C7D6B' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0 + Subscriptions / Bundles (optional)',
      rationale:
        'Classic beauty and skincare DTC layout combining announcement bar, routine category navigation, quick-add best sellers, brand values, and email capture.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 54,
    slug: 'shimmer',
    name: 'Shimmer',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Fine Jewelry',
    designDirection: 'Warm Luxury · Espresso Bronze, Cream & Gold',
    typographyStyle: 'Elegant display serif headings paired with light sans-serif body',
    shortDescription:
      'Jewelry storefront design featuring a framed bronze-tinted hero, service highlights, editorial story split, and collection shelf created as an independent design concept.',
    image: '/assets/aistudio/29464863d2423794cc93d7901afd1ee6.webp_932c8c52.jpg',
    filename: '29464863d2423794cc93d7901afd1ee6.webp_932c8c52.jpg',
    palette: { bg: '#FBF7F2', surface: '#5E4632', ink: '#241B14', accent: '#C8A882' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0',
      rationale:
        'Curated fine-jewelry storefront centered on storytelling imagery, collection cards with quick-bag icons, video showcase, and category selectors.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 55,
    slug: 'ferhn',
    name: 'FERHN',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Women’s Fashion Boutique',
    designDirection: 'Soft Editorial · Blush Beige & Deep Charcoal',
    typographyStyle: 'Bold geometric sans-serif headings with minimalist body copy',
    shortDescription:
      'Women’s boutique storefront combining a portrait hero, style highlights, dress carousel, dark-charcoal featured outfit band, and bottom collection spotlight created as a concept.',
    image: '/assets/aistudio/95b546a55b370597ae52a5d15f59edbf_67c21bac.jpg',
    filename: '95b546a55b370597ae52a5d15f59edbf_67c21bac.jpg',
    palette: { bg: '#F7F1ED', surface: '#1B1A19', ink: '#181716', accent: '#D8B7A6' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0',
      rationale:
        'Straightforward apparel storefront structured with centered masthead, hero slider, category columns, product carousels, and contrasting dark feature band.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 56,
    slug: 'mixtas',
    name: 'Mixtas',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Streetwear & Urban Apparel',
    designDirection: 'Crisp Minimalist · Cobalt Blue & Pure White',
    typographyStyle: 'Bold editorial serif wordmark with clean neo-grotesque sans-serif',
    shortDescription:
      'Clean streetwear storefront opening with a full-width steel-blue slider hero, tabbed New Arrivals filter, product grid, and promo collage created as an independent design concept.',
    image: '/assets/aistudio/1b34763e9f97c55115b0778f05d6ca84_f8fa91c9.jpg',
    filename: '1b34763e9f97c55115b0778f05d6ca84_f8fa91c9.jpg',
    palette: { bg: '#FFFFFF', surface: '#2B6291', ink: '#141416', accent: '#2B6291' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0',
      rationale:
        'Minimalist apparel and sneaker storefront built around a hero slideshow, collection-tabbed 4-column product grid, and asymmetric editorial promo tiles.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 57,
    slug: 'timeless-craftsmanship',
    name: 'Timeless Craftsmanship',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Luxury Watches & Accessories',
    designDirection: 'Dark Luxury · Matte Charcoal & Champagne Gold',
    typographyStyle: 'Crisp modern sans-serif headings with restrained uppercase labels',
    shortDescription:
      'Dark-mode luxury watch and accessories storefront featuring a gold monogram header, moody marble hero, silk-draped product cards, and editorial storytelling created as a concept.',
    image: '/assets/aistudio/48745c86d50e2345d2ce563c7ef7a427_edcbee9f.jpg',
    filename: '48745c86d50e2345d2ce563c7ef7a427_edcbee9f.jpg',
    palette: { bg: '#1A1A1A', surface: '#111111', ink: '#F4F1EA', accent: '#D4B785' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0',
      rationale:
        'Focused dark-themed luxury product storefront well suited to high-ticket watches and men’s accessories with editorial storytelling.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 58,
    slug: 'warm-autumn-boutique',
    name: 'Warm Autumn Boutique',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Fashion & Lifestyle Boutique',
    designDirection: 'Earthy Editorial · Cream, Sand & Ochre',
    typographyStyle: 'Bold condensed display accent with clean sans-serif',
    shortDescription:
      'Warm autumn-toned boutique storefront layout featuring a mustard-and-cream portrait hero, highlight row, and alternating lookbook catalog grid created as an independent design concept.',
    image: '/assets/aistudio/c45b852fb8b3989226a0c2a766662f06_92bbbe86.jpg',
    filename: 'c45b852fb8b3989226a0c2a766662f06_92bbbe86.jpg',
    palette: { bg: '#FAF7F2', surface: '#E7D9C6', ink: '#1C1917', accent: '#D17D24' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0',
      rationale:
        'Editorial boutique storefront pairing hero campaign imagery with alternating product-and-copy grid sections for seasonal collections.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 59,
    slug: 'amethe-store',
    name: 'Amethe Store',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Luxury Women’s Fashion',
    designDirection: 'Quiet Luxury · Alabaster, Sand & Muted Gold',
    typographyStyle: 'Classic gold display serif paired with refined sans-serif',
    shortDescription:
      'Luxury fashion storefront with gold serif masthead, sunlit architectural hero, filter grid, lookbook tiles, and social gallery created as an independent design concept.',
    image: '/assets/aistudio/a898b8b7fbf71b74ded63b3096bab966_de7acc23.jpg',
    filename: 'a898b8b7fbf71b74ded63b3096bab966_de7acc23.jpg',
    palette: { bg: '#FFFFFF', surface: '#E8DFD1', ink: '#161513', accent: '#B89B67' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0 + Search & Discovery Filters',
      rationale:
        'Complete luxury apparel storefront covering faceted filtering (category, color, size, price), quick-view/add-to-bag cards, lookbook blocks, and newsletter footer.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 60,
    slug: 'dolenga-wear',
    name: 'Dolenga Wear',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Activewear & Streetwear',
    designDirection: 'Stark Monochrome · Cool Gray, White & Jet Black',
    typographyStyle: 'Wide geometric sans-serif display headings with minimalist body',
    shortDescription:
      'Activewear storefront featuring a top navigation bar, tracksuit hero with catalog CTA, split collection banner, and bestsellers carousel created as an independent design concept.',
    image: '/assets/aistudio/0bba0c8a8fb04da800ba82065d99d129_e892b6b1.jpg',
    filename: '0bba0c8a8fb04da800ba82065d99d129_e892b6b1.jpg',
    palette: { bg: '#FFFFFF', surface: '#E5E7EB', ink: '#141414', accent: '#1F1F1F' },
    platformVerification: {
      status: 'Verified with note',
      recommendedStack: 'Shopify Online Store 2.0 (Localized storefront)',
      rationale:
        'Minimalist monochromatic streetwear storefront with full-bleed campaign splits and a clean product carousel — straightforward to build in Shopify.',
      note: 'The supplied concept design is written in Russian with regional currency formatting; verify regional payment gateway availability before launching.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 61,
    slug: 'gazu',
    name: 'GAZU',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Minimalist Fashion & Essentials',
    designDirection: 'Architectural Monochrome · Bone Gray & Pure Black',
    typographyStyle: 'Oversized bold grotesque wordmark with tracked uppercase sans-serif',
    shortDescription:
      'Editorial monochrome fashion storefront anchored by a giant GAZU backdrop wordmark, navigation strip, campaign split, trust bar, and product grid created as a concept.',
    image: '/assets/aistudio/ba5ab13e7c1c06d05697ff377e4ea0bd_2ab4a93d.jpg',
    filename: 'ba5ab13e7c1c06d05697ff377e4ea0bd_2ab4a93d.jpg',
    palette: { bg: '#ECEBE6', surface: '#111111', ink: '#111111', accent: '#4A4A48' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0',
      rationale:
        'Bold editorial apparel layout with announcement bar, layered hero display banner, 3-column gender navigation strip, trust icons, and wishlist-enabled product grid.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 62,
    slug: 'revone',
    name: 'Revone',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Bohemian & Women’s Fashion',
    designDirection: 'Airy Boutique · White, Warm Sand & Rose',
    typographyStyle: 'Expressive script-serif hero headline with crisp sans-serif',
    shortDescription:
      'Bohemian women’s fashion storefront featuring a multi-currency utility bar, portrait hero, vertical category photo tiles, and product row created as an independent design concept.',
    image: '/assets/aistudio/88c52f57441be8b6eefbb7ee5acf3a32_c3943db9.jpg',
    filename: '88c52f57441be8b6eefbb7ee5acf3a32_c3943db9.jpg',
    palette: { bg: '#FFFFFF', surface: '#F6F2F4', ink: '#18181B', accent: '#D96B7F' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0 + Variant Swatches & Countdown Timer',
      rationale:
        'Classic boutique apparel layout supporting 5-column collection tiles, variant color swatches, sale countdowns, and quick-action product hover controls.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 63,
    slug: 'nevermind',
    name: 'Nevermind',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Streetwear & Graphic Hoodies',
    designDirection: 'Underground Drop · Pitch Black & Crisp White',
    typographyStyle: 'Heavy expanded sans-serif with monospace body text',
    shortDescription:
      'Dark streetwear drop storefront with a distressed wordmark, dual monochrome model hero, intro, product cards, marquee ticker, and Mission/Vision splits created as a concept.',
    image: '/assets/aistudio/aeb6b3f1dbfee6eb8a0dbd6081ee6da3.webp_6b7816b5.jpg',
    filename: 'aeb6b3f1dbfee6eb8a0dbd6081ee6da3.webp_6b7816b5.jpg',
    palette: { bg: '#000000', surface: '#141414', ink: '#FFFFFF', accent: '#E5E5E5' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0 (Dawn-based dark theme + Marquee section)',
      rationale:
        'Native Shopify drop-storefront architecture with announcement bar, split hero, 4-column featured collection with compare-at sale prices, scrolling ticker, and image-with-text sections.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
  {
    index: 64,
    slug: 'eona',
    name: 'Eona',
    category: 'shopify',
    categoryLabel: 'Shopify',
    industry: 'Editorial Fashion & Accessories',
    designDirection: 'Magazine Editorial · White, Bronze Taupe & Black',
    typographyStyle: 'Uppercase geometric sans-serif paired with italic editorial serif',
    shortDescription:
      'Fashion house and handbag storefront combining an editorial hero, lookbook masonry grid, product spotlight, and testimonial band created as an independent design concept.',
    image: '/assets/aistudio/d84f25db9c979e3ba1b8bed7627c0e5f_58ccd8a9.jpg',
    filename: 'd84f25db9c979e3ba1b8bed7627c0e5f_58ccd8a9.jpg',
    palette: { bg: '#FFFFFF', surface: '#8A6A4F', ink: '#151515', accent: '#8A6A4F' },
    platformVerification: {
      status: 'Verified',
      recommendedStack: 'Shopify Online Store 2.0',
      rationale:
        'Editorial fashion storefront blending lookbook collage photography with clean product showcases, sold badges, and testimonial banners.',
    },
    fileNote: 'Self-initiated portfolio project created to demonstrate website design expertise.',
  },
];

export function getProjectsByCategory(category: ProjectCategory): PortfolioProject[] {
  return ALL_PROJECTS.filter((p) => p.category === category);
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return ALL_PROJECTS.find((p) => p.slug === (slug as ProjectSlug));
}

export function getCategoryMeta(category: ProjectCategory): CategoryMeta {
  return CATEGORY_META.find((c) => c.id === category) ?? CATEGORY_META[0];
}

export const CASE_STUDIES: CaseStudyDetail[] = [
  {
    slug: 'actura',
    headline: 'Structuring a residential construction layout with clear specs and transparent rates',
    brief:
      'Actura organizes a private home-building business into a bold, scannable WordPress-suited layout — balancing industrial visual authority with clear per-square-meter pricing and build-type comparisons.',
    audience:
      'Homeowners and property developers comparing traditional, modular, and turnkey residential builds before requesting a quote.',
    structuralDecisions: [
      'Anchors the opening hero with a solid black corner logo tab, bold yellow open-frame headline bracket, and numbered facade callout markers over the house photograph.',
      'Overlaps three dark build-type cards across the hero boundary so visitors immediately compare Traditional, Modular, and Mobile builds.',
      'Arranges service rates inside a high-contrast alternating black-and-white checkerboard grid paired with direct quote prompts.',
    ],
    visualRationale:
      'Asphalt charcoal (#141517) and crisp white deliver architectural rigor, while construction amber-yellow (#F4C01E) is reserved for framing brackets, callout markers, and primary calls to action.',
    highlights: [
      'Facade callout marker system spotlighting key structural elements',
      'Multi-page header architecture covering Services, Portfolio, About, and Contact',
      'Alternating black-and-white per-square-meter offers matrix',
      'High-contrast quote enquiry prompts placed across the scroll',
    ],
    designTakeaway:
      'Construction buyers trust clarity over vague slogans — pairing a disciplined structural grid with visible base rates makes complex offers easier to evaluate.',
  },
  {
    slug: 'auteur',
    headline: 'Balancing a literary book-review magazine with a calm editorial bookstore',
    brief:
      'Auteur unites a monthly book review publication and bookstore in a refined WordPress + WooCommerce-suited design, keeping featured titles, editorial reviews, and author events inside one cohesive literary aesthetic.',
    audience:
      'Avid readers, book clubs, and independent authors looking for curated reviews, featured releases, and literary events.',
    structuralDecisions: [
      'Uses a centered-split white masthead positioning navigation links around the serif AUTEUR wordmark while keeping search and cart icons balanced on the right.',
      'Follows the flat-lay hero with an elevated white welcome panel anchored by a floral monogram and three clear reading pathways.',
      'Places a featured book spotlight ahead of the review archive and event listing so editorial and commerce sections flow naturally.',
    ],
    visualRationale:
      'Warm parchment (#F4F1EA) and pure white establish the calm cadence of printed literary journals, accented by a single vermilion tone (#DF543B) reserved for calls to action.',
    highlights: [
      'Centered-split literary masthead with search and shopping bag cues',
      'Elevated floral-monogram welcome panel below the hero',
      'Featured book spotlight balanced alongside review and event sections',
      'Restrained parchment-and-vermilion editorial color system',
    ],
    designTakeaway:
      'Editorial commerce works best when the bookstore shares the same calm typography and pacing as the publication around it.',
  },
  {
    slug: 'gaio',
    headline: 'Composing a Saint-Tropez restaurant, cabaret, and club editorial showcase',
    brief:
      'GAÏO Saint-Tropez is a long-form luxury hospitality design balancing stark obsidian nightlife bands with warm champagne-cream dining and cabaret sections, presenting Nikkei cuisine, cabaret nights, and the 2025 DJ lineup in one continuous scroll.',
    audience:
      'International diners, nightlife guests, and hospitality planners discovering GAÏO’s restaurant, cabaret program, and club residency.',
    structuralDecisions: [
      'Opens with a minimal three-point black bar, towering high-contrast display serif typography, and a radial starburst above a Greek-key meander divider.',
      'Alternates full-bleed dark and cream sections to separate the Restaurant, Cabaret Rouge, and Club identities clearly without jarring layout resets.',
      'Uses a numbered 01–06 Cabaret Rouge roster alongside a bold 2025 DJ lineup section and recurring reservation prompts.',
    ],
    visualRationale:
      'Alternating pure obsidian (#000000) and warm champagne cream (#FBF0D9) mirrors the shift from evening dining to late-night clubbing, accented by antique gold (#A79256) and selective neon highlights.',
    highlights: [
      'Full-resolution vertical editorial layout (3840 × 16384 px)',
      'Signature Greek-key meander dividers and display serif marquee bands',
      'Numbered 01–06 Cabaret Rouge showcase layout',
      'Dedicated 2025 DJ residency lineup and reservation prompts',
    ],
    designTakeaway:
      'Dramatic hospitality designs stay cohesive across very tall scrolls when recurring motifs — dividers, type scale, and color alternation — anchor every chapter.',
  },
  {
    slug: 'elderly-care',
    headline: 'Keeping a senior home-care landing page focused, warm, and conversion-ready',
    brief:
      'Elderly Care is a standalone lead-capture landing page design focused on a single goal: making it effortless for families to review core care types and reach out immediately via the above-the-fold contact form.',
    audience:
      'Adult children and families researching 24-hour, diabetic, or Parkinson’s home care for an older loved one.',
    structuralDecisions: [
      'Keeps the top bar free of multi-page exit links so visitors remain focused on the care overview and contact form.',
      'Places the high-contrast bright cyan inquiry form directly inside the opening hero frame alongside warm caregiver photography.',
      'Alternates white, warm sand (#DFD9CD), and cyan (#14C8E8) bands before repeating the primary call to action near the footer.',
    ],
    visualRationale:
      'Bright cyan (#14C8E8) paired with dependable royal blue (#0E6BB7) gives unmistakable action clarity, softened by warm sand (#DFD9CD) and crisp dark ink for comfortable reading.',
    highlights: [
      'Distraction-free single-goal header without exit navigation links',
      'Above-the-fold cyan contact form layout framed beside caregiver imagery',
      'Three circular care-service callouts (24 Hour, Diabetic, Parkinson Care)',
      'Alternating sand and cyan content bands leading to a closing CTA',
    ],
    designTakeaway:
      'When families visit a care page looking for help quickly, clear hierarchy, warm photography, and a prominent form outperform decorative complexity.',
  },
];
