export type GlobalPartnerCategory = "study-abroad" | "work-abroad";

export type GlobalPartner = {
  id: string;
  name: string;
  monogram: string;
  category: GlobalPartnerCategory;
  categoryLabel: string;
  country: string;
  pathway: string;
  summary: string;
  /** Optional local (/images/...) or https:// logo URL to replace the monogram badge. */
  logoUrl?: string;
  logoAlt?: string;
  href?: string;
};

export type MarketingPartner = {
  id: string;
  name: string;
  monogram: string;
  /** Optional local (/images/...) or https:// logo URL. When set, renders the partner logo image directly. */
  logoUrl?: string;
  logoAlt?: string;
  href?: string;
};

/**
 * Sample Study & Work Abroad partners for layout preview.
 * Replace with verified institution/employer names, logos, and URLs before launch.
 */
export const globalPartnersSection = {
  eyebrow: "Global Education & Career Network",
  title: "Study & Work Abroad Partners",
  description:
    "Illustrative university pathways and international employer collaborations across our core destinations. Replace these sample entries with verified partner institutions and hiring networks.",
  studyCta: { label: "Explore Admissions", href: "/education" },
  workCta: { label: "Explore Work Abroad", href: "/work-and-earn-abroad" },
};

export const globalPartners: GlobalPartner[] = [
  {
    id: "northbridge-uk",
    name: "Northbridge University Group",
    monogram: "NU",
    category: "study-abroad",
    categoryLabel: "Study Abroad",
    country: "United Kingdom",
    pathway: "Undergraduate & Master's Pathways",
    summary: "Sample higher-education partner for business, computing and engineering intakes.",
  },
  {
    id: "rheinland-tech",
    name: "Rheinland Applied Sciences",
    monogram: "RA",
    category: "study-abroad",
    categoryLabel: "Study Abroad",
    country: "Germany",
    pathway: "Engineering & STEM Admissions",
    summary: "Sample European technical university track with English-taught degree options.",
  },
  {
    id: "maplewood-canada",
    name: "Maplewood Polytechnic Institute",
    monogram: "MP",
    category: "study-abroad",
    categoryLabel: "Study Abroad",
    country: "Canada",
    pathway: "Postgraduate Diplomas & Co-op",
    summary: "Sample Canadian college pathway focused on career-ready diploma programmes.",
  },
  {
    id: "danube-medical",
    name: "Danube Medical Academy",
    monogram: "DM",
    category: "study-abroad",
    categoryLabel: "Study Abroad",
    country: "Ireland",
    pathway: "MBBS & Allied Health",
    summary: "Sample international medical and health-sciences education partner.",
  },
  {
    id: "al-nakheel-healthcare",
    name: "Al Nakheel Care Network",
    monogram: "AN",
    category: "work-abroad",
    categoryLabel: "Work Abroad",
    country: "United Arab Emirates",
    pathway: "Healthcare & Allied Staffing",
    summary: "Sample overseas employer partner for clinical and hospital support roles.",
  },
  {
    id: "bavaria-industrial",
    name: "Bavaria Skilled Mobility",
    monogram: "BS",
    category: "work-abroad",
    categoryLabel: "Work Abroad",
    country: "Germany",
    pathway: "Technical & Skilled Trades",
    summary: "Sample European recruitment partner for engineering and technical specialists.",
  },
  {
    id: "pacific-hospitality",
    name: "Pacific Coast Hospitality",
    monogram: "PC",
    category: "work-abroad",
    categoryLabel: "Work Abroad",
    country: "Australia",
    pathway: "Hospitality & Operations",
    summary: "Sample international hospitality group hiring trained service professionals.",
  },
  {
    id: "thames-logistics",
    name: "Thames Operations Group",
    monogram: "TO",
    category: "work-abroad",
    categoryLabel: "Work Abroad",
    country: "United Kingdom",
    pathway: "Logistics & Supply Chain",
    summary: "Sample UK employer network for operations, supervisory and coordination roles.",
  },
];

/**
 * Sample Digital Marketing clients and platform capabilities for layout preview.
 * Replace with verified client names, logos, and approved case summaries before launch.
 */
export const marketingPartnersSection = {
  eyebrow: "Digital Growth & Brand Collaborations",
  title: "Digital Marketing Partners & Clients",
  description:
    "Illustrative business collaborations across healthcare, education, retail and B2B services—connecting search visibility, paid media and conversion-focused websites.",
  cta: { label: "Explore Digital Services", href: "/digital-marketing-solutions" },
  platforms: [
    "Google Ads & Search",
    "Meta Ads & Social",
    "SEO & Content Systems",
    "Analytics & Conversion Web",
  ],
};

export const marketingPartners: MarketingPartner[] = [
  {
    id: "arogya-multispecialty",
    name: "Arogya Care Clinics",
    monogram: "AC",
  },
  {
    id: "vidyasetu-prep",
    name: "VidyaSetu Learning",
    monogram: "VL",
  },
  {
    id: "urban-aura-retail",
    name: "Urban Aura",
    monogram: "UA",
  },
  {
    id: "meridian-diagnostics",
    name: "Meridian Labs",
    monogram: "ML",
  },
  {
    id: "crestline-interiors",
    name: "Crestline Spaces",
    monogram: "CS",
  },
  {
    id: "saffron-stays",
    name: "Saffron Stays",
    monogram: "SS",
  },
];
