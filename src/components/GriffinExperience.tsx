"use client";

import React, { useState } from "react";
import type {
  AboutContent,
  Conference,
  FootprintChapter,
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
import { Modal } from "@/components/ui/Modal";
import { InquiryFormCard } from "@/components/ui/InquiryFormCard";

interface GriffinExperienceProps {
  settings: SiteSettings;
  hero: HeroContent;
  partners: PartnerSchool[];
  metrics: MetricItem[];
  about: AboutContent;
  chapters: FootprintChapter[];
  conferences: Conference[];
  founder: TeamMember;
  secretariat: TeamMember[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
}

export function GriffinExperience({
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
}: GriffinExperienceProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"host" | "delegate">("host");
  const [preselectedInterest, setPreselectedInterest] = useState("");

  const openInquiry = (mode: "host" | "delegate" = "host", interest = "") => {
    setModalMode(mode);
    setPreselectedInterest(interest);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F2EDEA] text-[#1C1214]">
      <Navbar
        settings={settings}
        onOpenInquiry={(mode = "host") => openInquiry(mode)}
      />

      <main>
        <HeroSection
          content={hero}
          conferences={conferences}
          onSchoolDoorClick={() => openInquiry("host")}
        />

        <PartnerMarqueeSection partners={partners} />

        <MetricsSection metrics={metrics} />

        <AboutFootprintSection
          about={about}
          chapters={chapters}
          onRequestProposal={() => openInquiry("host")}
        />

        <ConferencesSection
          conferences={conferences}
          onRegisterInterest={(conf) =>
            openInquiry(conf.registrationOpen ? "delegate" : "host")
          }
        />

        <TeamSection founder={founder} secretariat={secretariat} />

        <GallerySection items={gallery} />

        <TestimonialsSection testimonials={testimonials} />

        <InquirySection settings={settings} />
      </main>

      <Footer settings={settings} />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalMode === "host" ? "Request a proposal" : "Register interest"}
      >
        <InquiryFormCard
          settings={settings}
          initialMode={modalMode}
          preselectedInterest={preselectedInterest}
          surface="paper"
        />
      </Modal>
    </div>
  );
}
