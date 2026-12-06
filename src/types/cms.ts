export type ProvenanceStatus = "verified" | "placeholder";

export interface ContentMeta {
  seed?: boolean;
  status: ProvenanceStatus;
  source: string;
}

export interface MediaAsset {
  src: string | null;
  alt: string;
  shotDescription: string;
  width: number;
  height: number;
  optimizedSlug?: string;
}

export type NavLink = {
  label: string;
  href: string;
};

export interface SiteSettings extends ContentMeta {
  brandName: string;
  tagline: string;
  foundedYear: number;
  registrationText: string;
  headquarters: string;
  email: string;
  whatsappNumber?: string;
  instagramHandle: string;
  instagramUrl: string;
  linktreeUrl: string;
  linkedinUrl: string;
  navLinks: NavLink[];
  primaryCtaLabel: string;
  instagramTiles: {
    id: string;
    label: string;
    edition: string;
    href: string;
    media: MediaAsset;
    seed?: boolean;
    status: ProvenanceStatus;
    source: string;
  }[];
}

export interface HeroContent extends ContentMeta {
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  media: MediaAsset;
}

export interface AboutContent extends ContentMeta {
  heading: string;
  preamble: string;
  clauses: {
    number: number;
    text: string;
  }[];
  ctaLabel: string;
}

export interface FootprintChapter extends ContentMeta {
  id: string;
  title: string;
  coordinatesLabel: string;
  lat: number;
  lng: number;
  summary: string;
  facts: string[];
}

export interface MetricItem extends ContentMeta {
  id: string;
  value: number;
  suffix: string;
  description: string;
  dominant?: boolean;
}

export interface PartnerSchool extends ContentMeta {
  id: string;
  name: string;
  shortName: string;
  city: string;
  logoPath: string | null;
  href?: string;
}

export interface Committee {
  id: string;
  code: string;
  name: string;
  oneLineDescription: string;
  awardNote?: string;
}

export interface ExecutiveBoardHighlight {
  role: string;
  committee: string;
  credential: string;
}

export interface Conference extends ContentMeta {
  id: string;
  slug: string;
  code: string;
  name: string;
  edition: string;
  region: "Delhi NCR" | "Siliguri" | "GD Goenka";
  tags: string[];
  venue: string;
  city: string;
  startDate: string; // ISO YYYY-MM-DD (used to compute upcoming/past)
  endDate: string;
  dateDisplay: string;
  delegateCount: string;
  feeDisplay?: string;
  prizePool?: string;
  registrationOpen: boolean;
  registrationUrl?: string;
  brochureUrl?: string;
  summary: string;
  weekendSchedule?: {
    day: string;
    items: string[];
  }[];
  committees: Committee[];
  executiveBoard: ExecutiveBoardHighlight[];
  gallery: MediaAsset[];
}

export interface TeamMember extends ContentMeta {
  id: string;
  name: string;
  role: string;
  department: string;
  isFounder?: boolean;
  quote?: string;
  bio: string;
  media: MediaAsset;
  socials: {
    instagram?: string;
    linkedin?: string;
  };
}

export interface GalleryItem extends ContentMeta {
  id: string;
  title: string;
  conference: string;
  span: "tall" | "wide" | "square";
  media: MediaAsset;
}

export interface Testimonial extends ContentMeta {
  id: string;
  audience: "school" | "delegate";
  quote: string;
  attribution: string;
  context: string;
  permissionConfirmed: boolean;
}

export interface InquirySubmission {
  mode: "host" | "delegate";
  schoolOrCollege: string;
  city: string;
  contactName: string;
  roleOrGrade: string;
  email: string;
  phone: string;
  expectedDelegates?: string;
  preferredMonth?: string;
  interestType?: string;
  notes?: string;
}
