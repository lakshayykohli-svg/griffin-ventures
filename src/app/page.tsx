import React from "react";
import {
  getAbout,
  getConferences,
  getFootprint,
  getFounder,
  getGallery,
  getHero,
  getMetrics,
  getPartners,
  getSecretariat,
  getSiteSettings,
  getTestimonials,
} from "@/lib/cmsService";
import { GriffinExperience } from "@/components/GriffinExperience";

export default async function HomePage() {
  const [
    settings,
    hero,
    partners,
    metrics,
    about,
    chapters,
    conferences,
    founder,
    secretariat,
    gallery,
    testimonials,
  ] = await Promise.all([
    getSiteSettings(),
    getHero(),
    getPartners(),
    getMetrics(),
    getAbout(),
    getFootprint(),
    getConferences(),
    getFounder(),
    getSecretariat(),
    getGallery(),
    getTestimonials(),
  ]);

  return (
    <GriffinExperience
      settings={settings}
      hero={hero}
      partners={partners}
      metrics={metrics}
      about={about}
      chapters={chapters}
      conferences={conferences}
      founder={founder}
      secretariat={secretariat}
      gallery={gallery}
      testimonials={testimonials}
    />
  );
}
