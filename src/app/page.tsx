import React from "react";
import {
  getAboutContent,
  getConferences,
  getFounderProfile,
  getGalleryItems,
  getHeroContent,
  getMetrics,
  getPartnerSchools,
  getSecretariat,
  getSiteSettings,
  getTestimonials,
} from "@/lib/cmsService";
import { GriffinExperience } from "@/components/GriffinExperience";

export default async function HomePage() {
  const [
    settings,
    hero,
    metrics,
    partners,
    about,
    conferences,
    founder,
    secretariat,
    gallery,
    testimonials,
  ] = await Promise.all([
    getSiteSettings(),
    getHeroContent(),
    getMetrics(),
    getPartnerSchools(),
    getAboutContent(),
    getConferences(),
    getFounderProfile(),
    getSecretariat(),
    getGalleryItems(),
    getTestimonials(),
  ]);

  return (
    <GriffinExperience
      settings={settings}
      hero={hero}
      metrics={metrics}
      partners={partners}
      about={about}
      conferences={conferences}
      founder={founder}
      secretariat={secretariat}
      gallery={gallery}
      testimonials={testimonials}
    />
  );
}
