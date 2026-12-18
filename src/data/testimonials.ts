export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  companyOrFocus: string;
  country: 'United States' | 'United Kingdom' | 'Canada' | 'Nigeria';
  city: string;
  countryCode: string;
  rating: number;
  feedback: string;
  highlightPhrase: string;
  platformOrDeliverable: string;
  layoutVariant: 'featured' | 'standard';
  monogram: string;
  isVerified: boolean;
}

export const TESTIMONIAL_ITEMS: TestimonialItem[] = [
  // ─── UNITED STATES (2) ───
  {
    id: 'us-1',
    clientName: 'Alex Miller',
    role: 'Founder & CEO',
    companyOrFocus: 'Cloud Analytics Platform',
    country: 'United States',
    city: 'San Francisco, California',
    countryCode: 'US',
    rating: 5,
    isVerified: true,
    feedback:
      'Daniel redesigned our software marketing website with clear hierarchy, responsive navigation, and crisp typography that immediately communicated our product capabilities to enterprise buyers. Every screen felt intentional and polished.',
    highlightPhrase: 'Communicated our product capabilities with crisp typography and intentional layout.',
    platformOrDeliverable: 'SaaS Marketing Site & Bento UI',
    layoutVariant: 'featured',
    monogram: 'AM',
  },
  {
    id: 'us-2',
    clientName: 'Sophia Davis',
    role: 'VP of Growth',
    companyOrFocus: 'Strategic Tech Advisory',
    country: 'United States',
    city: 'Austin, Texas',
    countryCode: 'US',
    rating: 5,
    isVerified: true,
    feedback:
      'The landing page Danova crafted for our quarterly campaign balanced clarity and visual sophistication. The form placement, typography hierarchy, and mobile pacing were executed flawlessly without generic templates.',
    highlightPhrase: 'Balanced clarity and visual sophistication across mobile and desktop.',
    platformOrDeliverable: 'Conversion Landing Page',
    layoutVariant: 'standard',
    monogram: 'SD',
  },

  // ─── UNITED KINGDOM (2) ───
  {
    id: 'uk-1',
    clientName: 'Oliver Hughes',
    role: 'Managing Director',
    companyOrFocus: 'Architecture & Design Studio',
    country: 'United Kingdom',
    city: 'London',
    countryCode: 'GB',
    rating: 5,
    isVerified: true,
    feedback:
      'Our practice required an editorial web system that let our architectural photography breathe while maintaining structured project archives. Daniel’s attention to type pairing and grid rhythm delivered exactly the timeless presence we aimed for.',
    highlightPhrase: 'Delivered an editorial web system with timeless presence and calm typography.',
    platformOrDeliverable: 'WordPress & Custom Archive',
    layoutVariant: 'featured',
    monogram: 'OH',
  },
  {
    id: 'uk-2',
    clientName: 'Emma Richardson',
    role: 'Head of Brand',
    companyOrFocus: 'Digital Creative Consultancy',
    country: 'United Kingdom',
    city: 'Manchester',
    countryCode: 'GB',
    rating: 5,
    isVerified: true,
    feedback:
      'Clear communication from day one. Daniel structured our services and portfolio into an intuitive, responsive Wix Studio site that our team can effortlessly manage and expand.',
    highlightPhrase: 'Structured our services and portfolio into an intuitive, responsive system.',
    platformOrDeliverable: 'Wix Studio Web System',
    layoutVariant: 'standard',
    monogram: 'ER',
  },

  // ─── CANADA (2) ───
  {
    id: 'ca-1',
    clientName: 'Liam Tremblay',
    role: 'Co-Founder & COO',
    companyOrFocus: 'Sustainable Technology Solutions',
    country: 'Canada',
    city: 'Vancouver, British Columbia',
    countryCode: 'CA',
    rating: 5,
    isVerified: true,
    feedback:
      'Finding a website designer who genuinely understands technical SaaS messaging is rare. Danova translated complex environmental metrics into an engaging, clean corporate presence that builds immediate credibility.',
    highlightPhrase: 'Translated complex technical messaging into an engaging, clean corporate presence.',
    platformOrDeliverable: 'SaaS & Technology Website',
    layoutVariant: 'featured',
    monogram: 'LT',
  },
  {
    id: 'ca-2',
    clientName: 'Chloe Laurent',
    role: 'Creative Director',
    companyOrFocus: 'Boutique Apparel & Home Goods',
    country: 'Canada',
    city: 'Montreal, Quebec',
    countryCode: 'CA',
    rating: 5,
    isVerified: true,
    feedback:
      'The storefront layout Danova created had refined product spacing and effortless navigation on mobile. Clean execution without any cluttered templates or slow page bloat.',
    highlightPhrase: 'Refined product spacing and effortless navigation on mobile without clutter.',
    platformOrDeliverable: 'Shopify Storefront Design',
    layoutVariant: 'standard',
    monogram: 'CL',
  },

  // ─── NIGERIA (2) ───
  {
    id: 'ng-1',
    clientName: 'Babatunde Adeleke',
    role: 'Chief Executive Officer',
    companyOrFocus: 'Logistics & Infrastructure Platform',
    country: 'Nigeria',
    city: 'Lagos',
    countryCode: 'NG',
    rating: 5,
    isVerified: true,
    feedback:
      'Amoo Daniel brought exceptional discipline to our digital presence. The website’s loading speed, visual hierarchy, and professional polish positioned our platform credibly across African and international markets.',
    highlightPhrase: 'Exceptional discipline in loading speed, visual hierarchy, and global positioning.',
    platformOrDeliverable: 'FinTech & Logistics Architecture',
    layoutVariant: 'featured',
    monogram: 'BA',
  },
  {
    id: 'ng-2',
    clientName: 'Amina Bello',
    role: 'Principal Partner',
    companyOrFocus: 'Legal & Corporate Advisory Practice',
    country: 'Nigeria',
    city: 'Abuja',
    countryCode: 'NG',
    rating: 5,
    isVerified: true,
    feedback:
      'Daniel designed a website that communicates trust, authority, and discretion. The typography, consultation enquiry flow, and mobile experience exceeded our expectations.',
    highlightPhrase: 'Communicates trust, authority, and discretion with seamless consultation flow.',
    platformOrDeliverable: 'Corporate Practice WordPress',
    layoutVariant: 'standard',
    monogram: 'AB',
  },
];
