"use client";

import React from "react";
import type { SiteSettings } from "@/types/cms";
import { TextReveal } from "@/components/motion/TextReveal";
import { InquiryFormCard } from "@/components/ui/InquiryFormCard";

interface InquirySectionProps {
  settings: SiteSettings;
}

export function InquirySection({ settings }: InquirySectionProps) {
  return (
    <section
      id="enquiry"
      data-surface="crimson"
      className="section-pad bg-[#BD1225] px-5 text-[#F2EDEA] sm:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <TextReveal
            as="h2"
            className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-medium leading-[1.0] text-[#F2EDEA]"
          >
            Bring Griffin to your school.
          </TextReveal>
          <p className="font-editorial-body mx-auto mt-4 max-w-[50ch] text-[#F2EDEA]">
            Request a campus proposal or register as a delegate or campus ambassador.
          </p>
        </div>

        <InquiryFormCard settings={settings} surface="crimson" />
      </div>
    </section>
  );
}
