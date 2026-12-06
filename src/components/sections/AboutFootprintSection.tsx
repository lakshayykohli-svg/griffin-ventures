"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass, MapPin, Milestone } from "lucide-react";
import type { AboutSectionContent, FootprintChapter } from "@/types/cms";
import { TextReveal } from "@/components/motion/TextReveal";

interface AboutFootprintSectionProps {
  content: AboutSectionContent;
}

function IndiaExpansionMap({
  activeChapterId,
  onSelectChapter,
}: {
  activeChapterId: string;
  onSelectChapter: (id: string) => void;
}) {
  const isDelhi = activeChapterId === "chap-delhi";
  const isSiliguri = activeChapterId === "chap-siliguri";
  const isPanIndia = activeChapterId === "chap-panindia";

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#111113]/12 bg-[#121216] p-6 text-[#F5F4F0] shadow-[0_24px_60px_-24px_rgba(17,17,19,0.35)] sm:p-8">
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-50" />

      {/* Header bar */}
      <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#BD1225]" />
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#C9B38C] uppercase">
            Corridor Telemetry • 28.6139° N → 26.7271° N
          </span>
        </div>
        <span className="rounded-full border border-[#D4AF37]/30 bg-[#BD1225]/20 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#F5F4F0] uppercase">
          1,420 KM Expansion Arc
        </span>
      </div>

      {/* Minimalist Architectural SVG India & Coordinate Corridor */}
      <div className="relative z-10 aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/8 bg-[#09090B]">
        <svg
          viewBox="0 0 640 440"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Delhi NCR to Siliguri expansion trajectory map"
        >
          {/* Lat/Long Hairline Grid */}
          <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
            <line x1="0" y1="88" x2="640" y2="88" />
            <line x1="0" y1="176" x2="640" y2="176" />
            <line x1="0" y1="264" x2="640" y2="264" />
            <line x1="0" y1="352" x2="640" y2="352" />
            <line x1="128" y1="0" x2="128" y2="440" />
            <line x1="256" y1="0" x2="256" y2="440" />
            <line x1="384" y1="0" x2="384" y2="440" />
            <line x1="512" y1="0" x2="512" y2="440" />
          </g>

          {/* Stylized India Topographical Outline */}
          <path
            d="M 248 28 L 288 46 L 306 82 L 326 105 L 368 122 L 422 146 L 478 138 L 520 124 L 552 144 L 542 184 L 500 202 L 486 176 L 456 172 L 452 214 L 430 242 L 392 274 L 352 326 L 316 388 L 298 416 L 282 390 L 254 328 L 234 268 L 194 236 L 176 206 L 196 176 L 166 154 L 182 126 L 216 108 L 232 68 Z"
            fill="rgba(255,255,255,0.025)"
            stroke="rgba(201,179,140,0.28)"
            strokeWidth="1.4"
          />

          {/* Secondary Pan-India Horizon Dotted Spokes */}
          <g
            stroke={isPanIndia ? "#D4AF37" : "rgba(212,175,55,0.22)"}
            strokeWidth={isPanIndia ? 1.5 : 1}
            strokeDasharray="4 5"
          >
            {/* Delhi -> Jaipur / Chandigarh / Kolkata */}
            <path d="M 262 126 Q 235 155 232 178" />
            <path d="M 262 126 Q 262 96 264 78" />
            <path d="M 452 148 Q 456 196 446 226" />
          </g>

          {/* Animated Diplomatic Trajectory Arc: Delhi NCR -> Siliguri */}
          <path
            d="M 262 126 Q 362 72 452 148"
            stroke="rgba(189,18,37,0.28)"
            strokeWidth="2.5"
          />
          <motion.path
            d="M 262 126 Q 362 72 452 148"
            stroke="url(#arcGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          />

          <defs>
            <linearGradient id="arcGrad" x1="262" y1="126" x2="452" y2="148" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BD1225" />
              <stop offset="50%" stopColor="#E01E37" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
          </defs>

          {/* Node 1: Delhi NCR HQ */}
          <g
            onClick={() => onSelectChapter("chap-delhi")}
            className="cursor-pointer"
          >
            <circle
              cx="262"
              cy="126"
              r={isDelhi ? 24 : 16}
              fill="rgba(189,18,37,0.22)"
              className="transition-all duration-300"
            />
            <circle
              cx="262"
              cy="126"
              r="7"
              fill="#BD1225"
              stroke="#F5F4F0"
              strokeWidth="2"
            />
            <text
              x="166"
              y="112"
              fill="#F5F4F0"
              fontSize="11"
              fontFamily="monospace"
              letterSpacing="1.2"
            >
              DELHI NCR HQ
            </text>
            <text
              x="156"
              y="128"
              fill="#C9B38C"
              fontSize="9"
              fontFamily="monospace"
            >
              28.61°N, 77.20°E
            </text>
          </g>

          {/* Node 2: Siliguri, West Bengal */}
          <g
            onClick={() => onSelectChapter("chap-siliguri")}
            className="cursor-pointer"
          >
            <circle
              cx="452"
              cy="148"
              r={isSiliguri ? 24 : 16}
              fill="rgba(212,175,55,0.22)"
              className="transition-all duration-300"
            />
            <circle
              cx="452"
              cy="148"
              r="7"
              fill="#D4AF37"
              stroke="#09090B"
              strokeWidth="2"
            />
            <text
              x="468"
              y="142"
              fill="#F5F4F0"
              fontSize="11"
              fontFamily="monospace"
              letterSpacing="1.2"
            >
              SILIGURI, WB
            </text>
            <text
              x="468"
              y="157"
              fill="#D4AF37"
              fontSize="9"
              fontFamily="monospace"
            >
              26.72°N, 88.39°E
            </text>
          </g>

          {/* Node 3: Horizon Hubs */}
          <g
            onClick={() => onSelectChapter("chap-panindia")}
            className="cursor-pointer"
          >
            <circle cx="446" cy="226" r={isPanIndia ? 7 : 4.5} fill="#C9B38C" />
            <circle cx="232" cy="178" r={isPanIndia ? 7 : 4.5} fill="#C9B38C" />
            <circle cx="264" cy="78" r={isPanIndia ? 7 : 4.5} fill="#C9B38C" />
            <text
              x="462"
              y="230"
              fill="#8C8C94"
              fontSize="9"
              fontFamily="monospace"
            >
              EASTERN CIRCUIT
            </text>
          </g>
        </svg>

        {/* Bottom Legend */}
        <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#09090B]/85 px-3.5 py-2 backdrop-blur-md">
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#F5F4F0]/80 uppercase">
            Click node or chapter below to inspect corridor
          </span>
          <div className="flex items-center gap-4 font-mono text-[10px] text-[#C9B38C]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#BD1225]" /> Active Hub
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37]" /> 2026 Interstate
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChapterCard({
  chapter,
  active,
  onSelect,
}: {
  chapter: FootprintChapter;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      data-cursor="INSPECT"
      className={`w-full rounded-3xl border p-6 text-left transition-all duration-300 sm:p-7 ${
        active
          ? "border-[#BD1225] bg-[#121216] text-[#F5F4F0] shadow-[0_20px_50px_-24px_rgba(189,18,37,0.6)]"
          : "border-[#111113]/12 bg-white/75 text-[#111113] hover:border-[#BD1225]/50 hover:bg-white"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`font-mono text-[10px] tracking-[0.2em] uppercase ${
            active ? "text-[#D4AF37]" : "text-[#BD1225]"
          }`}
        >
          {chapter.regionCode}
        </span>
        <span
          className={`rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase ${
            active
              ? "border border-[#D4AF37]/40 bg-[#BD1225] text-[#F5F4F0]"
              : "border border-[#111113]/15 bg-[#F7F5F0] text-[#111113]/75"
          }`}
        >
          {chapter.status}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {chapter.title}
        </h3>
        <span
          className={`flex items-center gap-1.5 font-mono text-[11px] tabular-nums ${
            active ? "text-[#C9B38C]" : "text-[#111113]/60"
          }`}
        >
          <MapPin className="h-3.5 w-3.5 text-[#BD1225]" />
          {chapter.coordinates}
        </span>
      </div>

      <p
        className={`mt-1 text-xs font-medium tracking-wide uppercase ${
          active ? "text-[#F5F4F0]/70" : "text-[#111113]/65"
        }`}
      >
        {chapter.subtitle}
      </p>

      <p
        className={`mt-4 text-sm leading-relaxed ${
          active ? "text-[#F5F4F0]/80" : "text-[#111113]/78"
        }`}
      >
        {chapter.description}
      </p>

      {active && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-5 space-y-4 border-t border-white/10 pt-5"
        >
          <ul className="space-y-2">
            {chapter.milestones.map((m) => (
              <li key={m} className="flex items-start gap-2.5 text-xs text-[#F5F4F0]/85">
                <Milestone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                <span>{m}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {chapter.featuredEditions.map((ed) => (
              <span
                key={ed}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#C9B38C] uppercase"
              >
                {ed}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </button>
  );
}

export function AboutFootprintSection({ content }: AboutFootprintSectionProps) {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    content.chapters[0]?.id ?? "chap-delhi"
  );

  return (
    <section
      id="about"
      data-surface="light"
      className="relative bg-[#F7F5F0] px-5 py-24 text-[#111113] sm:px-10 sm:py-32"
    >
      <div id="footprint" className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Sticky Editorial Philosophy */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-[#BD1225] uppercase">
                {content.eyebrow}
              </p>

              <TextReveal
                as="h2"
                className="font-display text-4xl font-semibold leading-[1.02] tracking-tight text-[#111113] sm:text-5xl"
              >
                {content.headline}{" "}
                <span className="block italic font-normal text-[#BD1225]">
                  {content.headlineItalic}
                </span>
              </TextReveal>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#111113]/80 sm:text-base">
                {content.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-8 space-y-4 border-t border-[#111113]/12 pt-6">
                {content.pillars.map((pillar) => (
                  <div key={pillar.code} className="flex gap-4">
                    <span className="font-mono text-xs font-semibold text-[#BD1225] tabular-nums">
                      {pillar.code}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#111113]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#111113]/70">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Regional Footprint Explorer & Map */}
          <div className="space-y-6 lg:col-span-7">
            <IndiaExpansionMap
              activeChapterId={activeChapterId}
              onSelectChapter={setActiveChapterId}
            />

            <div className="space-y-4">
              {content.chapters.map((chapter) => (
                <ChapterCard
                  key={chapter.id}
                  chapter={chapter}
                  active={activeChapterId === chapter.id}
                  onSelect={() => setActiveChapterId(chapter.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
