"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, Calendar, ExternalLink, MapPin, Users, X } from "lucide-react";
import type { Conference } from "@/types/cms";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { MagneticButton } from "@/components/motion/MagneticButton";

interface ConferenceDrawerProps {
  conference: Conference | null;
  onClose: () => void;
  onRegisterClick: (conferenceName: string) => void;
}

export function ConferenceDrawer({
  conference,
  onClose,
  onRegisterClick,
}: ConferenceDrawerProps) {
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    if (conference) {
      stopScroll();
    } else {
      startScroll();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && conference) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      startScroll();
    };
  }, [conference, onClose, stopScroll, startScroll]);

  return (
    <AnimatePresence>
      {conference && (
        <div className="fixed inset-0 z-[80] flex justify-end" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/10 bg-[#09090B] text-[#F5F4F0] shadow-2xl"
          >
            {/* Top Image Header */}
            <div className="relative h-64 shrink-0 overflow-hidden border-b border-white/10 sm:h-72">
              <Image
                src={conference.imageUrl}
                alt={conference.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/45 to-transparent" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close dossier"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#09090B]/80 text-[#F5F4F0] backdrop-blur-md transition-colors hover:border-[#BD1225] hover:bg-[#BD1225]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-5 left-6 right-6">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#D4AF37]/40 bg-[#BD1225] px-3 py-0.5 font-mono text-[10px] tracking-[0.16em] text-[#F5F4F0] uppercase">
                    {conference.edition}
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/60 px-3 py-0.5 font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
                    {conference.status}
                  </span>
                </div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F4F0] sm:text-4xl">
                  {conference.name}
                </h2>
              </div>
            </div>

            {/* Body Content */}
            <div className="flex-1 space-y-8 p-6 sm:p-8">
              {/* Quick Meta Grid */}
              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#121216] p-4 sm:grid-cols-3">
                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#8C8C94] uppercase">
                    <MapPin className="h-3 w-3 text-[#BD1225]" /> Venue
                  </p>
                  <p className="text-xs font-medium text-[#F5F4F0]">{conference.venue}</p>
                </div>
                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#8C8C94] uppercase">
                    <Calendar className="h-3 w-3 text-[#BD1225]" /> Timeline
                  </p>
                  <p className="text-xs font-medium text-[#F5F4F0]">{conference.dateLabel}</p>
                </div>
                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#8C8C94] uppercase">
                    <Users className="h-3 w-3 text-[#D4AF37]" /> Scale
                  </p>
                  <p className="text-xs font-medium text-[#F5F4F0]">
                    {conference.delegateCount}
                    {conference.prizePool ? ` • ${conference.prizePool}` : ""}
                  </p>
                </div>
              </div>

              {/* Overview */}
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#D4AF37] uppercase">
                  Executive Overview
                </p>
                <p className="mt-2 font-display text-xl italic text-[#F5F4F0]/90">
                  &ldquo;{conference.tagline}&rdquo;
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#8C8C94]">
                  {conference.summary}
                </p>
              </div>

              {/* Committees Matrix */}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#C9B38C] uppercase">
                    Committees &amp; Agendas ({conference.committees.length})
                  </p>
                </div>

                <div className="space-y-3">
                  {conference.committees.map((comm) => (
                    <div
                      key={comm.id}
                      className="rounded-2xl border border-white/10 bg-[#121216] p-4 transition-colors hover:border-[#BD1225]/45"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="rounded-md bg-[#BD1225]/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#E01E37]">
                            {comm.acronym}
                          </span>
                          <h3 className="text-sm font-semibold text-[#F5F4F0]">
                            {comm.name}
                          </h3>
                        </div>
                        <span className="font-mono text-[10px] tracking-wider text-[#C9B38C] uppercase">
                          {comm.mode}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#8C8C94]">
                        {comm.agenda}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5 font-mono text-[10px] uppercase">
                        <span className="text-[#F5F4F0]/70">{comm.difficulty}</span>
                        {comm.awardPool && (
                          <span className="flex items-center gap-1 text-[#D4AF37]">
                            <Award className="h-3 w-3" /> {comm.awardPool}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Executive Board Highlights */}
              <div>
                <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-[#C9B38C] uppercase">
                  Executive Board &amp; Secretariat Highlights
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {conference.executiveBoardHighlights.map((eb, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5"
                    >
                      <p className="font-mono text-[10px] text-[#BD1225] uppercase">
                        {eb.role} • {eb.committee}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#F5F4F0]">
                        {eb.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#8C8C94]">{eb.credential}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Bottom Action Bar */}
            <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#09090B]/95 px-6 py-4 backdrop-blur-xl">
              <Link
                href={`/conferences/${conference.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[#C9B38C] uppercase hover:text-[#F5F4F0]"
              >
                <span>Open Full Dossier Page</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>

              <MagneticButton
                variant="crimson"
                cursorLabel="REGISTER"
                onClick={() => {
                  const title = `${conference.name} (${conference.edition})`;
                  onClose();
                  onRegisterClick(title);
                }}
                className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <span>{conference.registrationCtaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
