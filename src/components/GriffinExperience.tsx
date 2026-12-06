"use client";

import React, { useState } from "react";
import type {
  AboutSectionContent,
  Conference,
  GalleryItem,
  HeroContent,
  MetricItem,
  PartnerSchool,
  SiteSettings,
  TeamMember,
  Testimonial,
} from "@/types/cms";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { PartnerMarqueeSection } from "@/components/sections/PartnerMarqueeSection";
import { MetricsSection } from "@/components/sections/MetricsSection";
import { AboutFootprintSection } from "@/components/sections/AboutFootprintSection";
import { ConferencesSection } from "@/components/sections/ConferencesSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { InquirySection } from "@/components/sections/InquirySection";
import { Footer } from "@/components/sections/Footer";
import { InquiryModal } from "@/components/ui/InquiryModal";

interface GriffinExperienceProps {
  settings: SiteSettings;
  hero: HeroContent;
  metrics: MetricItem[];
  partners: PartnerSchool[];
  about: AboutSectionContent;
  conferences: Conference[];
  founder: TeamMember;
  secretariat: TeamMember[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
}

export function GriffinExperience({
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
}: GriffinExperienceProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"host" | "delegate">("host");
  const [preselectedConference, setPreselectedConference] = useState<string>("");

  const openInquiry = (mode: "host" | "delegate" = "host", conference = "") => {
    setModalMode(mode);
    setPreselectedConference(conference);
    setModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#F5F4F0]">
      <Navbar
        settings={settings}
        onOpenInquiry={(mode = "host") => openInquiry(mode)}
      />

      <main>
        <HeroSection
          content={hero}
          onPartnerClick={() => openInquiry("host")}
        />

        <PartnerMarqueeSection partners={partners} />

        <MetricsSection metrics={metrics} />

        <AboutFootprintSection content={about} />

        <ConferencesSection
          conferences={conferences}
          onRegisterInterest={(title) => openInquiry("delegate", title)}
        />

        <TeamSection founder={founder} secretariat={secretariat} />

        <GallerySection items={gallery} />

        <TestimonialsSection testimonials={testimonials} />

        <InquirySection settings={settings} />
      </main>

      <Footer settings={settings} />

      <InquiryModal
        open={modalOpen}
        mode={modalMode}
        preselectedConference={preselectedConference}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
