"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Instagram, Linkedin, Quote, X } from "lucide-react";
import type { TeamMember } from "@/types/cms";
import { TextReveal } from "@/components/motion/TextReveal";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

interface TeamSectionProps {
  founder: TeamMember;
  secretariat: TeamMember[];
}

export function TeamSection({ founder, secretariat }: TeamSectionProps) {
  const founderContainerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { stopScroll, startScroll } = useSmoothScroll();

  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const { scrollYProgress } = useScroll({
    target: founderContainerRef,
    offset: ["start end", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const handleTrackMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - trackRef.current.offsetLeft,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  };

  const handleTrackMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  const scrollCarousel = (direction: "prev" | "next") => {
    if (!trackRef.current) return;
    const step = Math.min(380, trackRef.current.clientWidth * 0.78);
    trackRef.current.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const openBioModal = (member: TeamMember) => {
    if (dragState.current.moved) return;
    stopScroll();
    setSelectedMember(member);
  };

  const closeBioModal = () => {
    setSelectedMember(null);
    startScroll();
  };

  return (
    <section id="secretariat" className="relative overflow-hidden">
      {/* PART A — FOUNDER SPOTLIGHT (Warm Alabaster Light Canvas) */}
      <div
        ref={founderContainerRef}
        data-surface="light"
        className="bg-[#F7F5F0] px-4 py-16 text-[#111113] sm:px-10 sm:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#111113]/12 pb-5 sm:mb-12 sm:pb-6">
            <div>
              <p className="mb-2 font-mono text-[10px] tracking-[0.22em] text-[#BD1225] uppercase sm:text-[11px] sm:tracking-[0.24em]">
                Founder Spotlight &amp; Office of the Executive
              </p>
              <TextReveal as="h2" className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                Stewarding a{" "}
                <span className="italic font-normal text-[#BD1225]">National Standard</span>
              </TextReveal>
            </div>
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#111113]/60 uppercase sm:text-xs sm:tracking-[0.18em]">
              {founder.tenure}
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12">
            {/* Framed Parallax Portrait Container */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#111113]/15 bg-[#09090B] shadow-[0_30px_70px_-28px_rgba(17,17,19,0.45)] sm:rounded-3xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[4/5]">
                  <motion.div
                    style={{ y: portraitY }}
                    className="relative h-[112%] w-full"
                  >
                    <Image
                      src={founder.imageUrl}
                      alt={`${founder.name} — ${founder.role}`}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-90" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,rgba(189,18,37,0.35),transparent_55%)]" />

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-[#F5F4F0]">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
                      {founder.role}
                    </p>
                    <p className="mt-1 font-display text-3xl font-semibold">
                      {founder.name}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#D4AF37]/35 bg-[#121216]/90 px-3 py-2 text-right backdrop-blur-md">
                    <p className="font-mono text-lg font-semibold leading-none text-[#F5F4F0] tabular-nums">
                      {founder.conferencesLed}+
                    </p>
                    <p className="mt-1 font-mono text-[9px] tracking-wider text-[#C9B38C] uppercase">
                      Editions Led
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Pull-Quote & Bio */}
            <div className="lg:col-span-7 lg:pl-6">
              <Quote className="mb-5 h-9 w-9 text-[#BD1225]/80" />

              <blockquote className="font-display text-2xl font-medium italic leading-snug tracking-tight text-[#111113] sm:text-4xl">
                &ldquo;{founder.quote}&rdquo;
              </blockquote>

              <p className="mt-6 text-sm leading-relaxed text-[#111113]/80 sm:text-base">
                {founder.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#111113]/12 pt-6">
                {founder.socials.instagram && (
                  <a
                    href={founder.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#111113]/15 bg-white px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#111113] uppercase transition-colors hover:border-[#BD1225] hover:bg-[#BD1225] hover:text-[#F5F4F0]"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span>Instagram</span>
                  </a>
                )}
                {founder.socials.linkedin && (
                  <a
                    href={founder.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#111113]/15 bg-white px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#111113] uppercase transition-colors hover:border-[#111113] hover:bg-[#111113] hover:text-[#F5F4F0]"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PART B — THE CORE SECRETARIAT (Dark Obsidian Interactive Horizontal Track) */}
      <div className="border-t border-white/10 bg-[#09090B] py-16 text-[#F5F4F0] sm:py-28">
        <div className="mx-auto mb-8 flex max-w-6xl flex-col justify-between gap-5 px-4 sm:mb-10 sm:flex-row sm:items-end sm:px-10">
          <div>
            <p className="mb-2 font-mono text-[10px] tracking-[0.22em] text-[#BD1225] uppercase sm:mb-3 sm:text-[11px] sm:tracking-[0.24em]">
              The Core Secretariat
            </p>
            <TextReveal as="h2" className="font-display text-3xl font-medium tracking-tight sm:text-5xl">
              Commanding Every{" "}
              <span className="italic text-[#C9B38C]">Chamber &amp; Campus</span>
            </TextReveal>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#8C8C94] uppercase sm:hidden">
              Tap card for full bio
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollCarousel("prev")}
                aria-label="Scroll Secretariat left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121216] text-[#F5F4F0] transition-colors hover:border-[#BD1225] hover:bg-[#BD1225] sm:h-11 sm:w-11"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel("next")}
                aria-label="Scroll Secretariat right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121216] text-[#F5F4F0] transition-colors hover:border-[#BD1225] hover:bg-[#BD1225] sm:h-11 sm:w-11"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Drag-to-Scroll + Mobile Snap Horizontal Showcase */}
        <div
          ref={trackRef}
          onMouseDown={handleTrackMouseDown}
          onMouseMove={handleTrackMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          data-cursor="DRAG"
          className="mx-auto flex max-w-[1440px] snap-x snap-mandatory cursor-grab gap-4 overflow-x-auto px-4 pb-4 active:cursor-grabbing sm:snap-none sm:gap-5 sm:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {secretariat.map((member) => (
            <motion.div
              key={member.id}
              whileTap={{ scale: 0.985 }}
              onClick={() => openBioModal(member)}
              data-cursor="READ BIO"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openBioModal(member);
                }
              }}
              className="group relative w-[76vw] max-w-[290px] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/10 bg-[#121216] transition-all duration-500 hover:border-[#BD1225]/65 sm:w-[320px] sm:max-w-none sm:rounded-3xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden border-b border-white/10">
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  fill
                  draggable={false}
                  className="object-cover grayscale-0 transition-all duration-700 group-hover:scale-105 md:grayscale md:group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent" />

                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#09090B]/80 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#C9B38C] uppercase backdrop-blur-md">
                  {member.role}
                </span>
              </div>

              <div className="p-5">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#BD1225] uppercase">
                  {member.department}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5F4F0]">
                  {member.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#8C8C94]">
                  {member.shortBio}
                </p>
                <p className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.18em] text-[#D4AF37] uppercase">
                  <span>Inspect Dossier</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Secretariat Member Bio Modal */}
      <AnimatePresence>
        {selectedMember && (
          <div
            className="fixed inset-0 z-[85] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeBioModal}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-[#121216] text-[#F5F4F0] shadow-2xl"
            >
              <button
                type="button"
                onClick={closeBioModal}
                aria-label="Close bio modal"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#09090B]/80 text-[#F5F4F0] hover:border-[#BD1225] hover:bg-[#BD1225]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="relative h-56 sm:col-span-5 sm:h-auto sm:min-h-[300px]">
                  <Image
                    src={selectedMember.imageUrl}
                    alt={selectedMember.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:col-span-7 sm:p-7">
                  <span className="rounded-full border border-[#D4AF37]/30 bg-[#BD1225]/20 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#D4AF37] uppercase">
                    {selectedMember.role}
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-semibold">
                    {selectedMember.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-[#8C8C94] uppercase">
                    {selectedMember.department}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#F5F4F0]/80">
                    {selectedMember.bio}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-[#C9B38C]">
                    <span>{selectedMember.tenure}</span>
                    <span className="tabular-nums">
                      {selectedMember.conferencesLed}+ Editions
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
