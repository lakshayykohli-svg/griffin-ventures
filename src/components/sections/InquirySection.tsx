"use client";

import React from "react";
import { ShieldCheck, Sparkles } from "lucide-react";
import type { SiteSettings } from "@/types/cms";
import { TextReveal } from "@/components/motion/TextReveal";
import { InquiryFormCard } from "@/components/ui/InquiryFormCard";

interface InquirySectionProps {
  settings: SiteSettings;
}

export function InquirySection({ settings }: InquirySectionProps) {
  return (
    <section
      id="partner"
      className="relative overflow-hidden bg-gradient-to-br from-[#4A040E] via-[#1C0408] to-[#09090B] px-4 py-16 text-[#F5F4F0] sm:px-10 sm:py-32"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#BD1225]/30 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-5">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-black/35 px-3.5 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#C9B38C] uppercase">
                2026 — 2027 Institutional Calendar Open
              </span>
            </div>

            <TextReveal as="h2" className="font-display text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl">
              Bring Griffin to{" "}
              <span className="italic text-[#D4AF37]">Your Campus.</span>
            </TextReveal>

            <p className="mt-5 text-sm leading-relaxed text-[#F5F4F0]/80 sm:text-base">
              Whether you are a Principal or MUN Coordinator looking to launch a disciplined flagship edition at your school, or an ambitious delegate preparing to take the floor in Delhi NCR or Siliguri—our Secretariat handles everything end to end.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/15 pt-6 text-xs text-[#F5F4F0]/85">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="font-semibold">Turnkey School MoU &amp; Compliance</p>
                  <p className="mt-0.5 text-[#F5F4F0]/65">
                    {settings.registrationLabel} • Full background guide &amp; EB accountability.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="font-semibold">Direct Secretariat Response in 24 Hours</p>
                  <p className="mt-0.5 text-[#F5F4F0]/65">
                    Write to {settings.email} or dispatch your brief alongside.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Dual-Mode Interactive Form */}
          <div className="lg:col-span-7">
            <InquiryFormCard initialMode="host" />
          </div>
        </div>
      </div>
    </section>
  );
}
