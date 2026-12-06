"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Testimonial } from "@/types/cms";
import { Tabs } from "@/components/ui/Tabs";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [audience, setAudience] = useState<"school" | "delegate">("school");
  const [quoteIdx, setQuoteIdx] = useState(0);

  const filtered = useMemo(
    () => testimonials.filter((t) => t.audience === audience),
    [audience, testimonials]
  );

  if (testimonials.length === 0) {
    return null;
  }

  const safeIdx = filtered.length > 0 ? quoteIdx % filtered.length : 0;
  const activeQuote = filtered[safeIdx];
  const isDev = process.env.NODE_ENV === "development";

  const handleAudienceChange = (next: "school" | "delegate") => {
    setAudience(next);
    setQuoteIdx(0);
  };

  const stepQuote = (dir: -1 | 1) => {
    if (filtered.length === 0) return;
    setQuoteIdx((safeIdx + dir + filtered.length) % filtered.length);
  };

  return (
    <section
      id="testimonials"
      data-surface="paper"
      aria-label="Testimonials"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") stepQuote(1);
        if (e.key === "ArrowLeft") stepQuote(-1);
      }}
      className="section-pad bg-[#F2EDEA] px-5 text-[#1C1214] sm:px-8"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[rgba(28,18,20,0.14)] pb-6">
          <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.0]">
            From schools and delegates
          </h2>

          <Tabs
            layoutId="testimonialTabs"
            activeId={audience}
            onChange={handleAudienceChange}
            options={[
              { id: "school", label: "From schools" },
              { id: "delegate", label: "From delegates" },
            ]}
          />
        </div>

        {activeQuote && (
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeQuote.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <blockquote className="font-display text-[clamp(1.75rem,3.4vw,3rem)] font-normal italic leading-[1.2] text-[#1C1214]">
                    &ldquo;{activeQuote.quote}&rdquo;
                  </blockquote>

                  <div className="mt-6 flex flex-wrap items-center gap-3 font-sans text-[15px]">
                    <span className="font-semibold text-[#1C1214]">
                      {activeQuote.attribution}
                    </span>
                    <span className="text-[#6B5F62]">{activeQuote.context}</span>
                    {isDev && activeQuote.seed && (
                      <span className="border border-[rgba(28,18,20,0.18)] px-1.5 py-0.5 text-[11px] text-[#6B5F62]">
                        Seed role-only quote
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
              <span className="font-sans text-[14px] text-[#6B5F62]">
                {safeIdx + 1} of {filtered.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepQuote(-1)}
                  aria-label="Previous quote"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(28,18,20,0.14)] hover:border-[#BD1225] hover:bg-[#BD1225] hover:text-[#F2EDEA]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepQuote(1)}
                  aria-label="Next quote"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(28,18,20,0.14)] hover:border-[#BD1225] hover:bg-[#BD1225] hover:text-[#F2EDEA]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
