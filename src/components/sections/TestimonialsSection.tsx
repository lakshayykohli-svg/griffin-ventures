"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, GraduationCap, Quote } from "lucide-react";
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
      className="relative bg-[#F7F5F0] px-5 py-24 text-[#111113] sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header & Interactive Perspective Toggle */}
        <div className="mb-12 flex flex-col justify-between gap-8 border-b border-[#111113]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-[#BD1225] uppercase">
              Voices of Trust
            </p>
            <TextReveal
              as="h2"
              className="font-display text-4xl font-semibold tracking-tight text-[#111113] sm:text-5xl"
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
            className="inline-flex rounded-full border border-[#111113]/15 bg-white/80 p-1.5 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "Institutional"}
              onClick={() => setActiveTab("Institutional")}
              className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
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
              <Building2 className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Institutional Endorsements</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "Delegate"}
              onClick={() => setActiveTab("Delegate")}
              className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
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
              <GraduationCap className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Delegate Voices</span>
            </button>
          </div>
        </div>

        {/* Testimonial Deck */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-[#111113]/12 bg-white p-7 shadow-[0_18px_45px_-28px_rgba(17,17,19,0.22)] transition-transform duration-300 hover:-translate-y-1 hover:border-[#BD1225]/50"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <Quote className="h-7 w-7 text-[#BD1225]/80" />
                    {item.rating && (
                      <span className="rounded-full border border-[#D4AF37]/40 bg-[#F7F5F0] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#111113] uppercase">
                        {item.rating}
                      </span>
                    )}
                  </div>

                  <p className="font-display text-xl font-medium leading-relaxed text-[#111113]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-7 border-t border-[#111113]/10 pt-5">
                  <p className="text-sm font-semibold text-[#111113]">
                    {item.authorName}
                  </p>
                  <p className="text-xs text-[#111113]/70">{item.authorRole}</p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-[#BD1225] uppercase">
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
