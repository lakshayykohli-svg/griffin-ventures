"use client";

import React from "react";
import { Building2, ShieldCheck } from "lucide-react";
import type { PartnerSchool } from "@/types/cms";

interface PartnerMarqueeSectionProps {
  partners: PartnerSchool[];
}

function PartnerChip({ school }: { school: PartnerSchool }) {
  return (
    <div
      data-cursor="PARTNER"
      className="group flex max-w-[265px] shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-[#09090B]/90 px-3.5 py-2.5 transition-all duration-300 hover:border-[#BD1225] hover:bg-[#19080B] hover:shadow-[0_12px_32px_-12px_rgba(189,18,37,0.55)] active:scale-[0.98] sm:max-w-none sm:gap-4 sm:px-5 sm:py-3.5"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] font-mono text-[10px] font-semibold tracking-wider text-[#C9B38C] transition-colors duration-300 group-hover:border-[#D4AF37]/60 group-hover:bg-[#BD1225] group-hover:text-[#F5F4F0] sm:h-10 sm:w-10 sm:text-[11px]">
        {school.shortCode}
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <p className="truncate text-xs font-semibold text-[#F5F4F0]/90 transition-colors group-hover:text-[#F5F4F0] sm:whitespace-nowrap sm:text-sm">
            {school.name}
          </p>
          {school.isFeatured && (
            <span className="hidden rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[#D4AF37] uppercase sm:inline-block">
              {school.circuit}
            </span>
          )}
        </div>
        <p className="mt-0.5 truncate font-mono text-[9.5px] tracking-[0.12em] text-[#8C8C94] uppercase transition-colors group-hover:text-[#C9B38C] sm:whitespace-nowrap sm:text-[10px] sm:tracking-[0.14em]">
          {school.city} • {school.editionsHosted}
        </p>
      </div>
    </div>
  );
}

export function PartnerMarqueeSection({ partners }: PartnerMarqueeSectionProps) {
  const rowA = [...partners, ...partners];
  const rowB = [...partners.slice().reverse(), ...partners.slice().reverse()];

  return (
    <section
      id="marquee"
      className="relative overflow-hidden border-y border-white/8 bg-[#121216] py-14 sm:py-16"
    >
      <div className="mx-auto mb-8 flex max-w-6xl flex-col items-start justify-between gap-3 px-5 sm:flex-row sm:items-center sm:px-10">
        <div className="flex items-center gap-2.5">
          <Building2 className="h-4 w-4 text-[#BD1225]" />
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#C9B38C] uppercase">
            Institutional Circuit &amp; Trusted Campuses
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#09090B]/80 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8C8C94] uppercase">
          <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>GD Goenka Circuit • University of Delhi • Siliguri</span>
        </div>
      </div>

      {/* Dual-Direction Infinite Marquee */}
      <div className="marquee-track space-y-4">
        <div className="flex w-max gap-4 animate-marquee-left">
          {rowA.map((school, idx) => (
            <PartnerChip key={`r1-${school.id}-${idx}`} school={school} />
          ))}
        </div>

        <div className="flex w-max gap-4 animate-marquee-right">
          {rowB.map((school, idx) => (
            <PartnerChip key={`r2-${school.id}-${idx}`} school={school} />
          ))}
        </div>
      </div>

      {/* Left/Right Edge Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#121216] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#121216] to-transparent sm:w-28"
      />
    </section>
  );
}
