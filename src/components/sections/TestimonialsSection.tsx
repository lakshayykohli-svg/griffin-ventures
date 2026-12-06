"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Building2, GraduationCap, Quote } from "lucide-react";
import type { Testimonial } from "@/types/cms";
import { TextReveal } from "@/components/motion/TextReveal";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [activeTab, setActiveTab] = useState<"Institutional" | "Delegate">("Institutional");

  const filtered = useMemo(
    () => testimonials.filter((t) => t.category === activeTab),
    [activeTab, testimonials]
  );

  return (
    <section
      id="voices"
      data-surface="light"
      className="relative bg-[#F7F5F0] px-4 py-16 text-[#111113] sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header & Interactive Perspective Toggle */}
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[#111113]/12 pb-6 sm:mb-12 sm:gap-8 sm:pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 font-mono text-[10px] tracking-[0.22em] text-[#BD1225] uppercase sm:mb-3 sm:text-[11px] sm:tracking-[0.24em]">
              Voices of Trust
            </p>
            <TextReveal
              as="h2"
              className="font-display text-3xl font-semibold tracking-tight text-[#111113] sm:text-5xl"
            >
              Endorsed by Principals.{" "}
              <span className="italic font-normal text-[#BD1225]">
                Remembered by Delegates.
              </span>
            </TextReveal>
          </div>

          <div
            role="tablist"
            aria-label="Filter voices by Institutional or Delegate"
            className="grid w-full grid-cols-2 rounded-full border border-[#111113]/15 bg-white/80 p-1 backdrop-blur-md sm:inline-flex sm:w-auto sm:p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "Institutional"}
              onClick={() => setActiveTab("Institutional")}
              className={`relative flex items-center justify-center gap-1.5 rounded-full px-3 py-2 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[11px] sm:tracking-[0.14em] ${
                activeTab === "Institutional"
                  ? "text-[#F5F4F0]"
                  : "text-[#111113]/70 hover:text-[#111113]"
              }`}
            >
              {activeTab === "Institutional" && (
                <motion.span
                  layoutId="voicesPill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#111113]"
                />
              )}
              <Building2 className="relative z-10 h-3.5 w-3.5 shrink-0" />
              <span className="relative z-10 truncate">Schools</span>
              <span className="relative z-10 hidden sm:inline">Endorsements</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "Delegate"}
              onClick={() => setActiveTab("Delegate")}
              className={`relative flex items-center justify-center gap-1.5 rounded-full px-3 py-2 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[11px] sm:tracking-[0.14em] ${
                activeTab === "Delegate"
                  ? "text-[#F5F4F0]"
                  : "text-[#111113]/70 hover:text-[#111113]"
              }`}
            >
              {activeTab === "Delegate" && (
                <motion.span
                  layoutId="voicesPill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#BD1225]"
                />
              )}
              <GraduationCap className="relative z-10 h-3.5 w-3.5 shrink-0" />
              <span className="relative z-10 truncate">Delegate Voices</span>
            </button>
          </div>
        </div>

        {/* Mobile Swipe Indicator */}
        <div className="mb-3 flex items-center justify-between md:hidden">
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#111113]/60 uppercase">
            {filtered.length} Endorsements
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] text-[#BD1225] uppercase">
            <span>Swipe</span>
            <ArrowRight className="h-3 w-3" />
          </span>
        </div>

        {/* Mobile Horizontal Snap Deck -> Desktop 3-Column Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex w-[84vw] max-w-[340px] shrink-0 snap-center flex-col justify-between rounded-2xl border border-[#111113]/12 bg-white p-6 shadow-[0_18px_45px_-28px_rgba(17,17,19,0.22)] transition-transform duration-300 hover:-translate-y-1 hover:border-[#BD1225]/50 sm:rounded-3xl sm:p-7 md:w-auto md:max-w-none md:shrink"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between sm:mb-5">
                    <Quote className="h-6 w-6 text-[#BD1225]/80 sm:h-7 sm:w-7" />
                    {item.rating && (
                      <span className="rounded-full border border-[#D4AF37]/40 bg-[#F7F5F0] px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.1em] text-[#111113] uppercase sm:px-3 sm:py-1 sm:text-[10px]">
                        {item.rating}
                      </span>
                    )}
                  </div>

                  <p className="font-display text-lg font-medium leading-relaxed text-[#111113] sm:text-xl">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-[#111113]/10 pt-4 sm:mt-7 sm:pt-5">
                  <p className="text-sm font-semibold text-[#111113]">
                    {item.authorName}
                  </p>
                  <p className="text-xs text-[#111113]/70">{item.authorRole}</p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.12em] text-[#BD1225] uppercase sm:text-[10px] sm:tracking-[0.14em]">
                    <span>{item.institution}</span>
                    <span className="text-[#111113]/50">{item.edition}</span>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
