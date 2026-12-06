import type {
  AboutSectionContent,
  HeroContent,
  MetricItem,
  PartnerSchool,
  SiteSettings,
} from "@/types/cms";

export const SITE_SETTINGS: SiteSettings = {
  brandName: "Griffin Ventures",
  tagline: "Commitment Towards Quality",
  sinceYear: "2023",
  registrationLabel: "Regd. under MSMED Act 2006 (NIC Code — 8550)",
  ratingLabel: "4.56 / 5 Delegate Rating",
  headquarters: "Rohini & North-West NCR, New Delhi, India",
  email: "info@griffinventures.in",
  phone: "+91 98110 42619",
  instagramHandle: "@griffin.ventures",
  instagramUrl: "https://www.instagram.com/griffin.ventures/",
  linktreeUrl: "https://linktr.ee/info.griffin.ventures",
  linkedinUrl: "https://www.linkedin.com/company/griffin-ventures-mun/",
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Conferences", href: "#conferences" },
    { label: "Footprint", href: "#footprint" },
    { label: "Secretariat", href: "#secretariat" },
    { label: "Gallery", href: "#gallery" },
  ],
  primaryCtaLabel: "Host / Register",
  adminPortalRoute: "/admin",
  instagramPreviewTiles: [
    {
      id: "ig-1",
      caption: "TGYS Chapter 4 — Delegate Applications Live Now",
      editionTag: "TGYS 4.0",
      imageUrl: "/images/conf-tgys4.svg",
      aspectLabel: "352 Posts • 2.5K+ Community",
    },
    {
      id: "ig-2",
      caption: "Griffin Global Youth Forum '26 — Siliguri Chapter",
      editionTag: "SILIGURI '26",
      imageUrl: "/images/conf-siliguri.svg",
      aspectLabel: "Interstate Expansion",
    },
    {
      id: "ig-3",
      caption: "1111+ Delegates at TGYS Chapter 3, SSCBS (DU)",
      editionTag: "1111+ DELEGATES",
      imageUrl: "/images/conf-tgys3.svg",
      aspectLabel: "₹2,63,000 Prize Pool",
    },
    {
      id: "ig-4",
      caption: "Goenka MUN 4th Edition & GDGPV MUN Circuit",
      editionTag: "GMUN 4.0",
      imageUrl: "/images/conf-goenka.svg",
      aspectLabel: "GD Goenka Circuit",
    },
  ],
};

export const HERO_CONTENT: HeroContent = {
  liveBadge: "DELHI NCR • SILIGURI • PAN-INDIA CIRCUIT",
  headlineLine1: "Where Youth Take",
  headlineEmphasis1: "the Floor.",
  headlineLine2: "Where Leaders Are",
  headlineEmphasis2: "Forged.",
  subheadline:
    "Delhi's premier youth-led Model United Nations and leadership institution—delivering turnkey school summits across the GD Goenka circuit, University of Delhi campuses, and interstate chapters since 2023.",
  primaryCta: "Explore Conferences",
  secondaryCta: "Partner Your School",
  backgroundImage: "/images/hero-chamber.svg",
  scrollCueLabel: "SCROLL TO EXPLORE",
  editionHighlight: {
    label: "FLAGSHIP CIRCUIT RECORD",
    metric: "1,111+ Delegates",
    subtext: "Single-edition turnout • ₹2.63L Award Pool",
  },
};

export const IMPACT_METRICS: MetricItem[] = [
  {
    id: "metric-students",
    value: 5000,
    suffix: "+",
    label: "Students & Delegates Empowered",
    sublabel: "Across intra-school novices, national podiums & crisis chambers",
    code: "GV-01 / REACH",
    accentTag: "DELIVERING SINCE '23",
    gridSpan: "wide",
  },
  {
    id: "metric-conferences",
    value: 25,
    suffix: "+",
    label: "Flagship Conferences & Summits",
    sublabel: "TGYS Chapters, Goenka MUNs, YLD & institutional collaborations",
    code: "GV-02 / EDITIONS",
    accentTag: "4.56 / 5 RATED",
    gridSpan: "standard",
  },
  {
    id: "metric-schools",
    value: 15,
    suffix: "+",
    label: "Premier School Partnerships",
    sublabel: "GD Goenka Group campuses, DIPS Rohini, Glorious & DU societies",
    code: "GV-03 / CIRCUIT",
    accentTag: "INSTITUTIONAL TRUST",
    gridSpan: "standard",
  },
  {
    id: "metric-states",
    value: 2,
    suffix: "+",
    label: "States Conquered & Expanding",
    sublabel: "Headquartered in Delhi NCR with interstate expansion to Siliguri, WB",
    code: "GV-04 / FOOTPRINT",
    accentTag: "28.6°N → 26.7°N",
    gridSpan: "wide",
  },
];

export const PARTNER_SCHOOLS: PartnerSchool[] = [
  {
    id: "ps-gdgoenka",
    name: "GD Goenka Public School, Paschim Vihar",
    shortCode: "GDGPV",
    city: "New Delhi",
    circuit: "GD Goenka Circuit",
    editionsHosted: "GDGPV MUN 1st & 2nd Edition",
    isFeatured: true,
  },
  {
    id: "ps-goenka-group",
    name: "GD Goenka Group MUN Circuit",
    shortCode: "GMUN",
    city: "Delhi NCR",
    circuit: "GD Goenka Circuit",
    editionsHosted: "Goenka MUN 3.0 & 4th Edition",
    isFeatured: true,
  },
  {
    id: "ps-sscbs",
    name: "Shaheed Sukhdev College of Business Studies (DU)",
    shortCode: "CBS MUN",
    city: "Rohini, New Delhi",
    circuit: "University Partner",
    editionsHosted: "TGYS Chapter 3 • 1,111+ Delegates",
    isFeatured: true,
  },
  {
    id: "ps-dips",
    name: "Delhi International Public School, Sec-9",
    shortCode: "DIPS",
    city: "Rohini, New Delhi",
    circuit: "Delhi NCR",
    editionsHosted: "DIPS MUN '26 Powered by Griffin",
    isFeatured: true,
  },
  {
    id: "ps-glorious",
    name: "Glorious Public School, Sec-9",
    shortCode: "GPS",
    city: "Rohini, New Delhi",
    circuit: "Delhi NCR",
    editionsHosted: "Campus Leadership & MUN Edition",
  },
  {
    id: "ps-pps",
    name: "Presidium & Intra-School MUN Circuit",
    shortCode: "INTRA PPS",
    city: "Delhi NCR",
    circuit: "Delhi NCR",
    editionsHosted: "Intra PPS Training & Debate Series",
  },
  {
    id: "ps-siliguri",
    name: "Siliguri Institutional Consortium",
    shortCode: "GGYF '26",
    city: "Siliguri, West Bengal",
    circuit: "Siliguri",
    editionsHosted: "Griffin Global Youth Forum '26",
    isFeatured: true,
  },
  {
    id: "ps-nxtgen",
    name: "NXTGEN Youth Summit Collective",
    shortCode: "NXTGEN",
    city: "New Delhi",
    circuit: "Delhi NCR",
    editionsHosted: "NXTGEN Leadership & Policy Conclave",
  },
];

export const ABOUT_CONTENT: AboutSectionContent = {
  eyebrow: "INSTITUTIONAL PHILOSOPHY & EXPANSION",
  headline: "Built by Youth.",
  headlineItalic: "Trusted by Institutions.",
  paragraphs: [
    "Founded in 2023 and formally registered under the Ministry of MSME (Act 2006, NIC Code 8550), Griffin Ventures bridges the gap between raw student ambition and institutional-grade conference execution.",
    "For School Principals and Faculty Advisors, we deliver end-to-end turnkey governance: vetted Executive Boards, structured background guides, campus logistics, and disciplined hospitality. For delegates, we engineer high-stakes chambers—from UNSC crises and Indian Rajyaniti to Spotlight Syndicate auctions—where every gavel carries consequence.",
  ],
  pillars: [
    {
      code: "01",
      title: "Turnkey School Execution",
      detail:
        "Complete academic, logistical, design, and delegate affairs management tailored to school protocols.",
    },
    {
      code: "02",
      title: "Dual-Track Academic Rigor",
      detail:
        "Curated tracks balancing Rookie Revolution training for first-timers with relentless Global Chessboard crisis rooms.",
    },
    {
      code: "03",
      title: "MSME-Registered Accountability",
      detail:
        "Transparent cash-pool governance, verified safety standards, and a 4.56/5 delegate satisfaction benchmark.",
    },
  ],
  chapters: [
    {
      id: "chap-delhi",
      regionCode: "CHAPTER I — HEADQUARTERS",
      title: "Delhi NCR Circuit",
      subtitle: "Rohini • Paschim Vihar • University of Delhi",
      coordinates: "28.6139° N, 77.2090° E",
      coordinatesNumeric: { lat: 28.6139, lng: 77.209 },
      status: "Active Core Hub",
      description:
        "Our founding crucible across North-West and West Delhi—anchoring recurring GD Goenka School collaborations, DIPS Rohini editions, and university-scale flagship summits at Shaheed Sukhdev College of Business Studies.",
      milestones: [
        "1,111+ single-edition delegates at TGYS Chapter 3 (SSCBS)",
        "Multi-edition partnership across GD Goenka Group & GDGPV",
        "₹2,63,000 merit prize pool distributed transparently",
      ],
      featuredEditions: ["TGYS Chapter 3 & 4", "GMUN 3.0 & 4.0", "GDGPV MUN", "DIPS MUN '26"],
    },
    {
      id: "chap-siliguri",
      regionCode: "CHAPTER II — INTERSTATE EXPANSION",
      title: "Siliguri, West Bengal",
      subtitle: "Eastern Corridor • Himalayan Foothills",
      coordinates: "26.7271° N, 88.3953° E",
      coordinatesNumeric: { lat: 26.7271, lng: 88.3953 },
      status: "2026 Expansion Live",
      description:
        "Extending Griffin Ventures' Delhi diplomatic blueprint 1,400+ kilometers eastward with the Griffin Global Youth Forum '26 — Siliguri Chapter, uniting top North Bengal and Northeast schools on one national standard.",
      milestones: [
        "First interstate flagship chapter outside Delhi NCR",
        "Cross-regional Executive Board exchange from Delhi & Kolkata",
        "Dedicated training bootcamps for emerging North Bengal schools",
      ],
      featuredEditions: ["Griffin Global Youth Forum '26 — Siliguri Chapter"],
    },
    {
      id: "chap-panindia",
      regionCode: "CHAPTER III — HORIZON",
      title: "Pan-India Vision",
      subtitle: "Jaipur • Chandigarh • Dehradun • Kolkata",
      coordinates: "22.5726° N, 88.3639° E",
      coordinatesNumeric: { lat: 22.5726, lng: 88.3639 },
      status: "2026–2027 Roadmap",
      description:
        "Scaling an interconnected national league of youth diplomatic forums—connecting regional school circuits into an annual national championship hosted in New Delhi.",
      milestones: [
        "Inter-chapter Golden Gavel Championship pathway",
        "Turnkey campus onboarding for Tier-1 & Tier-2 institutions",
        "Centralized CMS delegate portfolio & credential verification",
      ],
      featuredEditions: ["YLD National Series", "NXTGEN Summit Collective"],
    },
  ],
};
