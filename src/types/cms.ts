export type NavLink = {
  label: string;
  href: string;
};

export interface SiteSettings {
  brandName: string;
  tagline: string;
  sinceYear: string;
  registrationLabel: string;
  ratingLabel: string;
  headquarters: string;
  email: string;
  phone: string;
  instagramHandle: string;
  instagramUrl: string;
  linktreeUrl: string;
  linkedinUrl: string;
  navLinks: NavLink[];
  primaryCtaLabel: string;
  adminPortalRoute: string;
  instagramPreviewTiles: {
    id: string;
    caption: string;
    editionTag: string;
    imageUrl: string;
    aspectLabel: string;
  }[];
}

export interface HeroContent {
  liveBadge: string;
  headlineLine1: string;
  headlineEmphasis1: string;
  headlineLine2: string;
  headlineEmphasis2: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  backgroundImage: string;
  scrollCueLabel: string;
  editionHighlight: {
    label: string;
    metric: string;
    subtext: string;
  };
}

export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  sublabel: string;
  code: string;
  accentTag: string;
  gridSpan: "wide" | "standard";
}

export interface PartnerSchool {
  id: string;
  name: string;
  shortCode: string;
  city: string;
  circuit: "GD Goenka Circuit" | "Delhi NCR" | "Siliguri" | "University Partner";
  editionsHosted: string;
  isFeatured?: boolean;
}

export interface FootprintChapter {
  id: string;
  regionCode: string;
  title: string;
  subtitle: string;
  coordinates: string;
  coordinatesNumeric: { lat: number; lng: number };
  status: string;
  description: string;
  milestones: string[];
  featuredEditions: string[];
}

export interface Committee {
  id: string;
  acronym: string;
  name: string;
  track: string;
  agenda: string;
  difficulty: "Beginner Friendly" | "Intermediate" | "Crisis / Flagship";
  mode: "In-Person" | "Online" | "Double Delegation";
  awardPool?: string;
}

export interface Conference {
  id: string;
  slug: string;
  name: string;
  edition: string;
  status: "Upcoming" | "Completed" | "Registrations Open";
  region: "Delhi NCR" | "Siliguri" | "GD Goenka Circuit";
  venue: string;
  city: string;
  dateLabel: string;
  delegateCount: string;
  prizePool?: string;
  tagline: string;
  summary: string;
  imageUrl: string;
  committeeTags: string[];
  committees: Committee[];
  executiveBoardHighlights: {
    role: string;
    committee: string;
    name: string;
    credential: string;
  }[];
  galleryImages: string[];
  registrationCtaLabel: string;
  brochureAvailable: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  isFounder?: boolean;
  quote?: string;
  bio: string;
  shortBio: string;
  tenure: string;
  conferencesLed: number;
  imageUrl: string;
  socials: {
    instagram?: string;
    linkedin?: string;
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  conference: string;
  category: "Debate" | "Gavel & Crisis" | "Awards" | "Campus & Socials";
  imageUrl: string;
  aspect: "tall" | "wide" | "square";
}

export interface Testimonial {
  id: string;
  category: "Institutional" | "Delegate";
  quote: string;
  authorName: string;
  authorRole: string;
  institution: string;
  edition: string;
  rating?: string;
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
  conferenceInterest?: string;
  notes?: string;
  submittedAt?: string;
}

export interface AboutSectionContent {
  eyebrow: string;
  headline: string;
  headlineItalic: string;
  paragraphs: string[];
  pillars: {
    code: string;
    title: string;
    detail: string;
  }[];
  chapters: FootprintChapter[];
}
