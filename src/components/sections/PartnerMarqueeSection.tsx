"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { PartnerSchool } from "@/types/cms";

interface PartnerMarqueeSectionProps {
  partners: PartnerSchool[];
}

function PartnerItem({ partner }: { partner: PartnerSchool }) {
  const inner = (
    <div className="flex shrink-0 items-center gap-3.5 border border-[rgba(28,18,20,0.14)] bg-[#E6D4D5]/45 px-5 py-3 text-[#1C1214] grayscale transition-[filter,border-color,background-color] duration-200 hover:border-[#BD1225] hover:bg-[#F2EDEA] hover:grayscale-0 group-focus-visible:grayscale-0">
      {partner.logoPath && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={partner.logoPath}
          alt={`${partner.name} logo`}
          width={32}
          height={32}
          className="h-8 w-8 object-contain"
        />
      )}
      <div>
        <p className="whitespace-nowrap font-sans text-[14px] font-medium leading-tight">
          {partner.name}
        </p>
        <p className="whitespace-nowrap font-sans text-[12px] text-[#6B5F62]">
          {partner.city}
        </p>
      </div>
    </div>
  );

  if (partner.href) {
    return (
      <Link
        href={partner.href}
        className="group shrink-0 focus-visible:outline-none"
      >
        {inner}
      </Link>
    );
  }

  return inner;
}

export function PartnerMarqueeSection({ partners }: PartnerMarqueeSectionProps) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const rowA = [...partners, ...partners];
  const rowB = [...partners.slice().reverse(), ...partners.slice().reverse()];

  return (
    <section
      id="partners"
      data-surface="paper"
      aria-label="Partner schools and colleges"
      className="border-y border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] py-14 text-[#1C1214] sm:py-16"
    >
      <div className="mx-auto mb-8 max-w-[1320px] px-5 sm:px-8">
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight">
          Schools and colleges we work with
        </h2>
      </div>

      {reduced ? (
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-3 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {partners.map((partner) => (
            <PartnerItem key={partner.id} partner={partner} />
          ))}
        </div>
      ) : (
        <div className="space-y-3 overflow-hidden">
          <div className="marquee-row overflow-hidden">
            <div className="animate-gv-marquee-left flex w-max gap-3">
              {rowA.map((p, idx) => (
                <PartnerItem key={`a-${p.id}-${idx}`} partner={p} />
              ))}
            </div>
          </div>

          <div className="marquee-row overflow-hidden">
            <div className="animate-gv-marquee-right flex w-max gap-3">
              {rowB.map((p, idx) => (
                <PartnerItem key={`b-${p.id}-${idx}`} partner={p} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
