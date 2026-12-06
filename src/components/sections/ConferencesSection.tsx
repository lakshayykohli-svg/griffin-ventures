"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Calendar, MapPin, Trophy, Users } from "lucide-react";
import type { Conference } from "@/types/cms";
import { TextReveal } from "@/components/motion/TextReveal";
import { ConferenceDrawer } from "@/components/ui/ConferenceDrawer";

interface ConferencesSectionProps {
  conferences: Conference[];
  onRegisterInterest: (conferenceTitle: string) => void;
}

const FILTERS = [
  "All",
  "Upcoming",
  "Delhi NCR",
  "Siliguri",
  "GD Goenka Circuit",
] as const;

function ConferenceCard({
  conf,
  featured,
  onSelect,
}: {
  conf: Conference;
  featured: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.article
      layout
      whileTap={{ scale: 0.985 }}
      onClick={onSelect}
      data-cursor="VIEW EVENT"
      className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121216] transition-all duration-500 hover:border-[#BD1225]/70 hover:shadow-[0_24px_60px_-20px_rgba(189,18,37,0.4)] sm:rounded-3xl ${
        featured
          ? "w-full md:col-span-2 lg:grid lg:grid-cols-12"
          : "w-[84vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
      }`}
    >
      {/* Visual Artwork Frame */}
      <div
        className={`relative overflow-hidden border-b border-white/10 lg:border-b-0 ${
          featured
            ? "h-52 sm:h-64 lg:col-span-5 lg:h-full lg:border-r lg:border-white/10"
            : "h-44 sm:h-56"
        }`}
      >
        <Image
          src={conf.imageUrl}
          alt={`${conf.name} — ${conf.edition}`}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-black/30" />

        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5 sm:left-4 sm:top-4 sm:gap-2">
          <span className="rounded-full border border-[#D4AF37]/40 bg-[#09090B]/85 px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.14em] text-[#D4AF37] uppercase backdrop-blur-md sm:px-3 sm:py-1 sm:text-[10px]">
            {conf.region}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.14em] uppercase backdrop-blur-md sm:px-3 sm:py-1 sm:text-[10px] ${
              conf.status === "Registrations Open"
                ? "bg-[#BD1225] text-[#F5F4F0]"
                : conf.status === "Upcoming"
                  ? "border border-white/20 bg-black/75 text-[#F5F4F0]"
                  : "border border-white/15 bg-black/75 text-[#8C8C94]"
            }`}
          >
            {conf.status}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-1 flex-col justify-between p-5 sm:p-8 ${
          featured ? "lg:col-span-7" : ""
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#C9B38C] uppercase sm:text-[11px] sm:tracking-[0.2em]">
                {conf.edition}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#F5F4F0] sm:text-3xl">
                {conf.name}
              </h3>
            </div>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F5F4F0] transition-all duration-300 group-hover:border-[#BD1225] group-hover:bg-[#BD1225] sm:h-10 sm:w-10">
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-12" />
            </span>
          </div>

          <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#8C8C94] sm:mt-3 sm:line-clamp-none sm:text-sm">
            {conf.summary}
          </p>

          {/* Committee Chips */}
          <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5">
            {conf.committeeTags.slice(0, featured ? 6 : 4).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-[#09090B]/70 px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.1em] text-[#F5F4F0]/80 uppercase sm:px-3 sm:py-1 sm:text-[10px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Metadata Footer */}
        <div className="mt-5 grid grid-cols-1 gap-2 border-t border-white/[0.08] pt-4 text-xs sm:mt-6 sm:grid-cols-3 sm:gap-3 sm:pt-5">
          <div className="flex items-center gap-2 text-[#F5F4F0]/80">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#BD1225]" />
            <span className="truncate">{conf.venue}</span>
          </div>
          <div className="flex items-center gap-2 text-[#F5F4F0]/80">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#C9B38C]" />
            <span className="truncate">{conf.dateLabel}</span>
          </div>
          <div className="flex items-center gap-2 text-[#D4AF37]">
            {conf.prizePool ? (
              <Trophy className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Users className="h-3.5 w-3.5 shrink-0" />
            )}
            <span className="truncate font-mono text-[10.5px] uppercase sm:text-[11px]">
              {conf.prizePool ?? conf.delegateCount}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ConferencesSection({
  conferences,
  onRegisterInterest,
}: ConferencesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selectedConference, setSelectedConference] = useState<Conference | null>(
    null
  );

  const filteredConferences = useMemo(() => {
    if (activeFilter === "All") return conferences;
    if (activeFilter === "Upcoming") {
      return conferences.filter(
        (c) => c.status === "Upcoming" || c.status === "Registrations Open"
      );
    }
    return conferences.filter((c) => c.region === activeFilter);
  }, [activeFilter, conferences]);

  const featuredCard = filteredConferences[0];
  const restCards = filteredConferences.slice(1);

  return (
    <section
      id="conferences"
      className="relative bg-[#09090B] px-4 py-16 text-[#F5F4F0] sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading + Horizontal Swipeable Mobile Filter Bar */}
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-6 sm:mb-12 sm:gap-8 sm:pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 font-mono text-[10px] tracking-[0.22em] text-[#BD1225] uppercase sm:mb-3 sm:text-[11px] sm:tracking-[0.24em]">
              Flagship Circuit &amp; Institutional Editions
            </p>
            <TextReveal as="h2" className="font-display text-3xl font-medium tracking-tight sm:text-5xl">
              Conferences &amp;{" "}
              <span className="italic text-[#D4AF37]">Diplomatic Summits</span>
            </TextReveal>
          </div>

          <div
            role="tablist"
            aria-label="Filter conferences by circuit or status"
            className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative shrink-0 rounded-full px-3.5 py-2 font-mono text-[10.5px] tracking-[0.12em] uppercase transition-colors sm:px-4 sm:text-[11px] sm:tracking-[0.14em] ${
                    isActive
                      ? "text-[#F5F4F0]"
                      : "border border-white/12 bg-white/[0.02] text-[#8C8C94] hover:border-white/30 hover:text-[#F5F4F0]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="confFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#D4AF37]/40 bg-[#BD1225]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Card + Curated Mobile Horizontal Snap Deck / Desktop Grid */}
        <div className="space-y-5 md:hidden">
          {featuredCard && (
            <ConferenceCard
              conf={featuredCard}
              featured
              onSelect={() => setSelectedConference(featuredCard)}
            />
          )}

          {restCards.length > 0 && (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#C9B38C] uppercase">
                  Circuit Editions ({restCards.length})
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] text-[#8C8C94] uppercase">
                  <span>Swipe</span>
                  <ArrowRight className="h-3 w-3 text-[#BD1225]" />
                </span>
              </div>

              <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {restCards.map((conf) => (
                  <ConferenceCard
                    key={conf.id}
                    conf={conf}
                    featured={false}
                    onSelect={() => setSelectedConference(conf)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tablet & Desktop 2-Column Editorial Grid */}
        <div className="hidden gap-6 md:grid md:grid-cols-2">
          {filteredConferences.map((conf, idx) => (
            <ConferenceCard
              key={conf.id}
              conf={conf}
              featured={idx === 0 && activeFilter === "All"}
              onSelect={() => setSelectedConference(conf)}
            />
          ))}
        </div>
      </div>

      {/* Responsive Bottom Sheet (Mobile) / Slide-Over Drawer (Desktop) */}
      <ConferenceDrawer
        conference={selectedConference}
        onClose={() => setSelectedConference(null)}
        onRegisterClick={onRegisterInterest}
      />
    </section>
  );
}
