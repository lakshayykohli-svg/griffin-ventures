"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { AboutContent, FootprintChapter } from "@/types/cms";
import indiaMap from "@/data/indiaMap.json";
import { PrimaryButton } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

interface AboutFootprintSectionProps {
  about: AboutContent;
  chapters: FootprintChapter[];
  onRequestProposal: () => void;
}

export function AboutFootprintSection({
  about,
  chapters,
  onRequestProposal,
}: AboutFootprintSectionProps) {
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? "chapter-delhi");
  const arcRef = useRef<SVGPathElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const pathEl = arcRef.current;
    const containerEl = mapContainerRef.current;
    if (!pathEl || !containerEl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const length = pathEl.getTotalLength();

    if (reduced) {
      pathEl.style.strokeDasharray = "none";
      pathEl.style.strokeDashoffset = "0";
      return;
    }

    pathEl.style.strokeDasharray = `${length}`;
    pathEl.style.strokeDashoffset = `${length}`;

    const tween = gsap.to(pathEl, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: containerEl,
        start: "top 75%",
        end: "bottom 55%",
        scrub: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  const selectChapterFromMarker = (chapterId: string) => {
    setActiveId(chapterId);
    const el = document.getElementById(`footprint-card-${chapterId}`);
    el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <section
      id="about"
      data-surface="paper"
      className="section-pad border-b border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] px-5 text-[#1C1214] sm:px-8"
    >
      <div id="footprint" className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column: Draft Resolution */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.0] text-[#1C1214]">
                {about.heading}
              </h2>

              <p className="font-editorial-body mt-7 italic text-[#1C1214]">
                {about.preamble}
              </p>

              <ol className="mt-6 space-y-4 border-t border-[rgba(28,18,20,0.14)] pt-6">
                {about.clauses.map((clause) => (
                  <li key={clause.number} className="flex gap-4">
                    <span className="font-display text-lg font-medium text-[#BD1225]">
                      {clause.number}.
                    </span>
                    <span className="font-editorial-body text-[#1C1214]">
                      {clause.text}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-9">
                <PrimaryButton surface="paper" onClick={onRequestProposal}>
                  {about.ctaLabel}
                </PrimaryButton>
              </div>
            </div>
          </div>

          {/* Right Column: d3-geo Natural Earth India Map + Footprint Chapters */}
          <div className="space-y-8 lg:col-span-7">
            <div
              ref={mapContainerRef}
              className="border border-[rgba(28,18,20,0.14)] bg-[#E6D4D5]/35 p-5 sm:p-7"
            >
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[rgba(28,18,20,0.14)] pb-3">
                <h3 className="font-display text-2xl font-medium">
                  Delhi NCR to Siliguri
                </h3>
                <span className="font-sans text-[13px] text-[#6B5F62]">
                  {indiaMap.distanceKm.toLocaleString("en-IN")} km straight-line distance
                </span>
              </div>

              <svg
                viewBox={`0 0 ${indiaMap.width} ${indiaMap.height}`}
                className="mx-auto max-h-[420px] w-full"
                role="img"
                aria-label={`Map showing straight-line arc of ${indiaMap.distanceKm} km from New Delhi to Siliguri`}
              >
                {/* Plain graticule */}
                <g stroke="rgba(28,18,20,0.08)" strokeWidth="1">
                  <line x1="0" y1="160" x2={indiaMap.width} y2="160" />
                  <line x1="0" y1="320" x2={indiaMap.width} y2="320" />
                  <line x1="0" y1="480" x2={indiaMap.width} y2="480" />
                  <line x1="150" y1="0" x2="150" y2={indiaMap.height} />
                  <line x1="300" y1="0" x2="300" y2={indiaMap.height} />
                  <line x1="450" y1="0" x2="450" y2={indiaMap.height} />
                </g>

                {/* Simplified India outline from Natural Earth via d3-geo */}
                {indiaMap.indiaPathD && (
                  <path
                    d={indiaMap.indiaPathD}
                    fill="#F2EDEA"
                    stroke="rgba(28,18,20,0.35)"
                    strokeWidth="1.5"
                  />
                )}

                {/* Underlying quiet arc guide */}
                <path
                  d={indiaMap.arcPathD}
                  fill="none"
                  stroke="rgba(189,18,37,0.22)"
                  strokeWidth="2"
                />

                {/* Scroll-scrubbed quadratic arc */}
                <path
                  ref={arcRef}
                  d={indiaMap.arcPathD}
                  fill="none"
                  stroke="#BD1225"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Delhi Marker */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Highlight Delhi NCR headquarters"
                  onClick={() => selectChapterFromMarker("chapter-delhi")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectChapterFromMarker("chapter-delhi");
                    }
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    cx={indiaMap.delhi.x}
                    cy={indiaMap.delhi.y}
                    r={activeId === "chapter-delhi" ? 13 : 8}
                    fill="rgba(189,18,37,0.2)"
                  />
                  <circle
                    cx={indiaMap.delhi.x}
                    cy={indiaMap.delhi.y}
                    r="5.5"
                    fill="#BD1225"
                  />
                  <text
                    x={indiaMap.delhi.x - 10}
                    y={indiaMap.delhi.y - 16}
                    textAnchor="end"
                    fill="#1C1214"
                    className="font-sans text-[13px] font-medium"
                  >
                    New Delhi
                  </text>
                </g>

                {/* Siliguri Marker */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Highlight Siliguri, West Bengal chapter"
                  onClick={() => selectChapterFromMarker("chapter-siliguri")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectChapterFromMarker("chapter-siliguri");
                    }
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    cx={indiaMap.siliguri.x}
                    cy={indiaMap.siliguri.y}
                    r={activeId === "chapter-siliguri" ? 13 : 8}
                    fill="rgba(59,10,21,0.2)"
                  />
                  <circle
                    cx={indiaMap.siliguri.x}
                    cy={indiaMap.siliguri.y}
                    r="5.5"
                    fill="#3B0A15"
                  />
                  <text
                    x={indiaMap.siliguri.x}
                    y={indiaMap.siliguri.y + 22}
                    textAnchor="middle"
                    fill="#1C1214"
                    className="font-sans text-[13px] font-medium"
                  >
                    Siliguri
                  </text>
                </g>
              </svg>
            </div>

            {/* Chapter Cards */}
            <div className="divide-y divide-[rgba(28,18,20,0.14)] border border-[rgba(28,18,20,0.14)]">
              {chapters.map((chapter) => {
                const isSelected = activeId === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    id={`footprint-card-${chapter.id}`}
                    type="button"
                    onClick={() => setActiveId(chapter.id)}
                    aria-expanded={isSelected}
                    className={`w-full p-6 text-left transition-colors duration-200 ${
                      isSelected ? "bg-[#E6D4D5]/55" : "bg-[#F2EDEA] hover:bg-[#E6D4D5]/25"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-medium text-[#1C1214]">
                        {chapter.title}
                      </h3>
                      <span className="font-sans text-[13px] text-[#6B5F62]">
                        {chapter.coordinatesLabel}
                      </span>
                    </div>

                    <p className="font-editorial-body mt-2 text-[#1C1214]">
                      {chapter.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[rgba(28,18,20,0.14)] pt-3">
                      {chapter.facts.map((fact) => (
                        <li
                          key={fact}
                          className="font-sans text-[14px] text-[#6B5F62]"
                        >
                          {fact}
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
