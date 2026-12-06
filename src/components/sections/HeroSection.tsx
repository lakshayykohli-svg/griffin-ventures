"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Conference, HeroContent } from "@/types/cms";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { PrimaryButton, SecondaryLink } from "@/components/ui/Button";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { getConferenceStatus } from "@/lib/dates";

interface HeroSectionProps {
  content: HeroContent;
  conferences: Conference[];
  onSchoolDoorClick: () => void;
}

export function HeroSection({
  content,
  conferences,
  onSchoolDoorClick,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Parallax capped cleanly at 8% translate per Section 7
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  const nextOpenConference = conferences.find(
    (c) =>
      c.registrationOpen &&
      getConferenceStatus(c.startDate, c.endDate) === "upcoming"
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-surface="dark"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#3B0A15] text-[#F2EDEA]"
    >
      {/* Full-bleed Committee Photograph / ImageSlot with 1.06 -> 1 settle & 8% max scroll parallax */}
      <motion.div
        style={{ y: photoY }}
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <ImageSlot
          media={content.media}
          priority
          cursorLabel="View"
          showCaptionOverlay={false}
          className="h-full w-full"
        />
      </motion.div>

      {/* Legibility wine scrim over left 60% */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(59, 10, 21, 0.94) 0%, rgba(59, 10, 21, 0.78) 48%, rgba(59, 10, 21, 0.25) 100%)",
        }}
      />

      {/* Spacer for fixed top bar */}
      <div className="h-20 sm:h-24" aria-hidden="true" />

      {/* Foreground Orchestrated Sequence (~900ms) */}
      <div className="relative z-20 mx-auto my-auto w-full max-w-[1320px] px-5 py-10 sm:px-8 sm:py-12">
        {/* Functional Status Pill — rendered only when an upcoming conference is open */}
        {nextOpenConference && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-block"
          >
            <a
              href="#conferences"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#conferences");
              }}
              className="inline-block border-b border-[rgba(242,237,234,0.45)] pb-1 font-sans text-[13px] font-medium text-[#F2EDEA] transition-[border-bottom-width] duration-200 hover:border-b-2"
            >
              Registrations open: {nextOpenConference.code} ({nextOpenConference.city})
            </a>
          </motion.div>
        )}

        {/* Headline masked clip-path reveal */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%", clipPath: "inset(0 0 100% 0)" }}
            animate={{ y: "0%", clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3.5rem,10vw,9.5rem)] font-medium leading-[0.95] text-[#F2EDEA]"
          >
            {content.headline}
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial-body mt-7 max-w-[56ch] text-[#F2EDEA]"
        >
          {content.subheadline}
        </motion.p>

        {/* Two-Door Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center gap-7"
        >
          <PrimaryButton surface="wine" onClick={() => scrollTo("#conferences")}>
            {content.primaryCtaLabel}
          </PrimaryButton>

          <SecondaryLink surface="wine" onClick={onSchoolDoorClick}>
            {content.secondaryCtaLabel}
          </SecondaryLink>
        </motion.div>
      </div>

      {/* Bottom Caption & 1px Scroll Cue */}
      <div className="relative z-20 mx-auto w-full max-w-[1320px] px-5 pb-8 sm:px-8 sm:pb-10">
        <div className="flex items-end justify-between border-t border-[rgba(242,237,234,0.14)] pt-4">
          <p className="font-sans text-[13px] text-[#B9A9AC]">
            {content.media.src
              ? content.media.alt
              : `Photo slot: ${content.media.shotDescription}`}
          </p>

          <button
            type="button"
            aria-label="Scroll to partner strip"
            onClick={() => scrollTo("#partners")}
            className="flex h-10 w-6 shrink-0 items-start justify-center pt-1"
          >
            <span className="animate-scroll-cue block h-8 w-px bg-[#F2EDEA]" />
          </button>
        </div>
      </div>
    </section>
  );
}
