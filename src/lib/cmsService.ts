import {
  ABOUT_CONTENT,
  FOOTPRINT_CHAPTERS,
  HERO_CONTENT,
  METRICS,
  PARTNERS,
  SITE_SETTINGS,
} from "@/data/site";
import { CONFERENCES } from "@/data/conferences";
import { FOUNDER, SECRETARIAT } from "@/data/team";
import { GALLERY_ITEMS, TESTIMONIALS } from "@/data/community";
import { withBasePath } from "@/lib/assets";
import { getConferenceStatus } from "@/lib/dates";
import type {
  AboutContent,
  Conference,
  FootprintChapter,
  GalleryItem,
  HeroContent,
  InquirySubmission,
  MediaAsset,
  MetricItem,
  PartnerSchool,
  SiteSettings,
  TeamMember,
  Testimonial,
} from "@/types/cms";

function resolveMedia(media: MediaAsset): MediaAsset {
  return {
    ...media,
    src: withBasePath(media.src),
  };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return {
    ...SITE_SETTINGS,
    instagramTiles: SITE_SETTINGS.instagramTiles.map((tile) => ({
      ...tile,
      media: resolveMedia(tile.media),
    })),
  };
}

export async function getHero(): Promise<HeroContent> {
  return {
    ...HERO_CONTENT,
    media: resolveMedia(HERO_CONTENT.media),
  };
}

export async function getAbout(): Promise<AboutContent> {
  return ABOUT_CONTENT;
}

export async function getFootprint(): Promise<FootprintChapter[]> {
  return FOOTPRINT_CHAPTERS;
}

export async function getMetrics(): Promise<MetricItem[]> {
  return METRICS;
}

export async function getPartners(): Promise<PartnerSchool[]> {
  return PARTNERS.map((p) => ({
    ...p,
    logoPath: withBasePath(p.logoPath),
  }));
}

export async function getConferences(filter?: string): Promise<Conference[]> {
  const mapped = CONFERENCES.map((conf) => ({
    ...conf,
    gallery: conf.gallery.map(resolveMedia),
  }));

  if (!filter || filter === "All") {
    return mapped;
  }
  if (filter === "Upcoming") {
    return mapped.filter((c) => getConferenceStatus(c.startDate, c.endDate) === "upcoming");
  }
  return mapped.filter((c) => c.region === filter);
}

export async function getConference(slug: string): Promise<Conference | undefined> {
  const match = CONFERENCES.find((c) => c.slug === slug);
  if (!match) return undefined;
  return {
    ...match,
    gallery: match.gallery.map(resolveMedia),
  };
}

export async function getFounder(): Promise<TeamMember> {
  return {
    ...FOUNDER,
    media: resolveMedia(FOUNDER.media),
  };
}

export async function getSecretariat(): Promise<TeamMember[]> {
  return SECRETARIAT.map((m) => ({
    ...m,
    media: resolveMedia(m.media),
  }));
}

export async function getGallery(): Promise<GalleryItem[]> {
  return GALLERY_ITEMS.map((item) => ({
    ...item,
    media: resolveMedia(item.media),
  }));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return TESTIMONIALS;
}

export interface InquiryResult {
  ok: boolean;
  error?: string;
}

/**
 * Posts to NEXT_PUBLIC_INQUIRY_ENDPOINT (Formspree or Google Apps Script URL).
 * Never returns fake success when no live endpoint is configured or when POST fails.
 */
export async function submitInquiry(data: InquirySubmission): Promise<InquiryResult> {
  const endpoint = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT;

  if (!endpoint) {
    return {
      ok: false,
      error:
        "No form endpoint is configured yet. Send your inquiry via WhatsApp or email info@griffinventures.in.",
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      return {
        ok: false,
        error: "That didn't send. Try again, or email info@griffinventures.in.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "That didn't send. Try again, or email info@griffinventures.in.",
    };
  }
}
