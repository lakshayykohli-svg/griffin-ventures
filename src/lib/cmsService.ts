import { ABOUT_CONTENT, HERO_CONTENT, IMPACT_METRICS, PARTNER_SCHOOLS, SITE_SETTINGS } from "@/data/site";
import { CONFERENCES } from "@/data/conferences";
import { FOUNDER_PROFILE, SECRETARIAT_MEMBERS } from "@/data/team";
import { GALLERY_ITEMS, TESTIMONIALS } from "@/data/community";
import { withBasePath } from "@/lib/assets";
import type {
  AboutSectionContent,
  Conference,
  GalleryItem,
  HeroContent,
  InquirySubmission,
  MetricItem,
  PartnerSchool,
  SiteSettings,
  TeamMember,
  Testimonial,
} from "@/types/cms";

/**
 * Phase 2 CMS-Ready Repository Layer.
 * Currently resolves typed seed collections from `/src/data/*`.
 * In Phase 2 (`/admin`), swap these async bodies to query Prisma / Supabase / Firebase
 * with zero modifications required across React UI components.
 */

export async function getSiteSettings(): Promise<SiteSettings> {
  return {
    ...SITE_SETTINGS,
    instagramPreviewTiles: SITE_SETTINGS.instagramPreviewTiles.map((tile) => ({
      ...tile,
      imageUrl: withBasePath(tile.imageUrl),
    })),
  };
}

export async function getHeroContent(): Promise<HeroContent> {
  return {
    ...HERO_CONTENT,
    backgroundImage: withBasePath(HERO_CONTENT.backgroundImage),
  };
}

export async function getMetrics(): Promise<MetricItem[]> {
  return IMPACT_METRICS;
}

export async function getPartnerSchools(): Promise<PartnerSchool[]> {
  return PARTNER_SCHOOLS;
}

export async function getAboutContent(): Promise<AboutSectionContent> {
  return ABOUT_CONTENT;
}

function resolveConferenceAssets(conf: Conference): Conference {
  return {
    ...conf,
    imageUrl: withBasePath(conf.imageUrl),
    galleryImages: conf.galleryImages.map(withBasePath),
  };
}

export async function getConferences(region?: string): Promise<Conference[]> {
  const list = (() => {
    if (!region || region === "All") {
      return CONFERENCES;
    }
    if (region === "Upcoming") {
      return CONFERENCES.filter(
        (c) => c.status === "Upcoming" || c.status === "Registrations Open"
      );
    }
    return CONFERENCES.filter((c) => c.region === region);
  })();

  return list.map(resolveConferenceAssets);
}

export async function getConferenceBySlug(slug: string): Promise<Conference | undefined> {
  const match = CONFERENCES.find((c) => c.slug === slug);
  return match ? resolveConferenceAssets(match) : undefined;
}

export async function getFounderProfile(): Promise<TeamMember> {
  return {
    ...FOUNDER_PROFILE,
    imageUrl: withBasePath(FOUNDER_PROFILE.imageUrl),
  };
}

export async function getSecretariat(): Promise<TeamMember[]> {
  return SECRETARIAT_MEMBERS.map((member) => ({
    ...member,
    imageUrl: withBasePath(member.imageUrl),
  }));
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  return GALLERY_ITEMS.map((item) => ({
    ...item,
    imageUrl: withBasePath(item.imageUrl),
  }));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return TESTIMONIALS;
}

export async function submitInquiry(
  payload: InquirySubmission
): Promise<{ success: boolean; referenceId: string; receivedAt: string }> {
  // Phase 2 hook: POST to `/api/inquiries` or write directly to CMS database.
  const timestamp = new Date().toISOString();
  const prefix = payload.mode === "host" ? "GV-INST" : "GV-DEL";
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return {
    success: true,
    referenceId: `${prefix}-${randomDigits}`,
    receivedAt: timestamp,
  };
}
