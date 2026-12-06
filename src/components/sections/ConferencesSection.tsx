"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, MapPin, Trophy, Users } from "lucide-react";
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

  return (
    <section
      id="conferences"
      className="relative bg-[#09090B] px-5 py-24 text-[#F5F4F0] sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading + Interactive Filter Bar */}
        <div className="mb-12 flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-[#BD1225] uppercase">
              Flagship Circuit &amp; Institutional Editions
            </p>
            <TextReveal as="h2" className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
              Conferences &amp;{" "}
              <span className="italic text-[#D4AF37]">Diplomatic Summits</span>
            </TextReveal>
          </div>

          <div
            role="tablist"
            aria-label="Filter conferences by circuit or status"
            className="flex flex-wrap gap-2"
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
                  className={`relative rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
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
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Conference Editorial Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredConferences.map((conf, idx) => (
            <motion.article
              key={conf.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              onClick={() => setSelectedConference(conf)}
              data-cursor="VIEW EVENT"
              className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#121216] transition-all duration-500 hover:border-[#BD1225]/70 hover:shadow-[0_24px_60px_-20px_rgba(189,18,37,0.4)] ${
                idx === 0 && activeFilter === "All" ? "md:col-span-2 lg:grid lg:grid-cols-12" : ""
              }`}
            >
              {/* Visual Artwork Frame */}
              <div
                className={`relative overflow-hidden border-b border-white/10 lg:border-b-0 ${
                  idx === 0 && activeFilter === "All"
                    ? "h-64 lg:col-span-5 lg:h-full lg:border-r lg:border-white/10"
                    : "h-56"
                }`}
              >
                <Image
                  src={conf.imageUrl}
                  alt={`${conf.name} — ${conf.edition}`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-black/30" />

                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#D4AF37]/40 bg-[#09090B]/85 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#D4AF37] uppercase backdrop-blur-md">
                    {conf.region}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase backdrop-blur-md ${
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
                className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                  idx === 0 && activeFilter === "All" ? "lg:col-span-7" : ""
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.2em] text-[#C9B38C] uppercase">
                        {conf.edition}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#F5F4F0] transition-colors group-hover:text-[#F5F4F0] sm:text-3xl">
                        {conf.name}
                      </h3>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F5F4F0] transition-all duration-300 group-hover:border-[#BD1225] group-hover:bg-[#BD1225]">
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-12" />
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#8C8C94]">
                    {conf.summary}
                  </p>

                  {/* Committee Chips */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {conf.committeeTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-[#09090B]/70 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#F5F4F0]/80 uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Metadata Footer */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-5 text-xs sm:grid-cols-3">
                  <div className="flex items-center gap-2 text-[#F5F4F0]/80">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#BD1225]" />
                    <span className="truncate">{conf.venue}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#F5F4F0]/80">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-[#C9B38C]" />
                    <span className="truncate">{conf.dateLabel}</span>
                  </div>
                  <div className="col-span-2 flex items-center gap-2 text-[#D4AF37] sm:col-span-1">
                    {conf.prizePool ? (
                      <Trophy className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <Users className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span className="truncate font-mono text-[11px] uppercase">
                      {conf.prizePool ?? conf.delegateCount}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Slide-Over Detail Drawer */}
      <ConferenceDrawer
        conference={selectedConference}
        onClose={() => setSelectedConference(null)}
        onRegisterClick={onRegisterInterest}
      />
    </section>
  );
}
