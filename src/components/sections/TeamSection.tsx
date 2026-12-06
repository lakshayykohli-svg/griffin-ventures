"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { TeamMember } from "@/types/cms";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextReveal } from "@/components/motion/TextReveal";
import { SecondaryLink } from "@/components/ui/Button";
import { NamePlate } from "@/components/ui/NamePlate";
import { Modal } from "@/components/ui/Modal";

interface TeamSectionProps {
  founder: TeamMember;
  secretariat: TeamMember[];
}

export function TeamSection({ founder, secretariat }: TeamSectionProps) {
  const founderRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragInfo = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const { scrollYProgress } = useScroll({
    target: founderRef,
    offset: ["start end", "end start"],
  });

  // Max 8% parallax per Section 7
  const portraitY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    setDragging(true);
    dragInfo.current = {
      startX: e.pageX - trackRef.current.offsetLeft,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const delta = (x - dragInfo.current.startX) * 1.25;
    if (Math.abs(delta) > 6) dragInfo.current.moved = true;
    trackRef.current.scrollLeft = dragInfo.current.scrollLeft - delta;
  };

  const stopDrag = () => setDragging(false);

  const scrollTrack = (dir: "prev" | "next") => {
    if (!trackRef.current) return;
    const step = 330;
    trackRef.current.scrollBy({
      left: dir === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const openBio = (member: TeamMember, btnEl: HTMLButtonElement) => {
    if (dragInfo.current.moved) return;
    triggerBtnRef.current = btnEl;
    setSelectedMember(member);
  };

  const closeBio = () => {
    setSelectedMember(null);
    window.setTimeout(() => {
      triggerBtnRef.current?.focus();
    }, 30);
  };

  return (
    <section id="secretariat">
      {/* Part A: Founder Feature (--wine, split, no decorative vignette) */}
      <div
        ref={founderRef}
        data-surface="dark"
        className="section-pad bg-[#3B0A15] px-5 text-[#F2EDEA] sm:px-8"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] w-full overflow-hidden border border-[rgba(242,237,234,0.14)]">
                <motion.div
                  style={{ y: portraitY }}
                  className="h-[108%] w-full"
                >
                  <ImageSlot
                    media={founder.media}
                    cursorLabel="View"
                    className="h-full w-full"
                  />
                </motion.div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-sans text-[14px] text-[#B9A9AC]">
                {founder.role}, {founder.name}
              </p>

              {founder.quote && (
                <TextReveal
                  as="blockquote"
                  className="font-display mt-4 text-[clamp(2rem,3.6vw,3.25rem)] font-medium italic leading-[1.12] text-[#F2EDEA]"
                >
                  &ldquo;{founder.quote}&rdquo;
                </TextReveal>
              )}

              <p className="font-editorial-body mt-7 max-w-[58ch] text-[#F2EDEA]">
                {founder.bio}
              </p>

              <div className="mt-8 flex flex-wrap gap-6">
                {founder.socials.instagram && (
                  <SecondaryLink
                    href={founder.socials.instagram}
                    surface="wine"
                  >
                    Instagram
                  </SecondaryLink>
                )}
                {founder.socials.linkedin && (
                  <SecondaryLink
                    href={founder.socials.linkedin}
                    surface="wine"
                  >
                    LinkedIn
                  </SecondaryLink>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Secretariat Name Plates (--paper horizontal scroller) */}
      <div
        data-surface="paper"
        className="section-pad border-b border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] text-[#1C1214]"
      >
        <div className="mx-auto mb-10 flex max-w-[1320px] flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
          <div>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.0]">
              Secretariat
            </h2>
            <p className="font-editorial-body mt-2 text-[#6B5F62]">
              The student officers running floor procedures, school outreach, and academics.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Scroll Secretariat left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] transition-colors hover:border-[#BD1225] hover:bg-[#BD1225] hover:text-[#F2EDEA]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Scroll Secretariat right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] transition-colors hover:border-[#BD1225] hover:bg-[#BD1225] hover:text-[#F2EDEA]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          tabIndex={0}
          aria-label="Secretariat member cards"
          data-cursor="Drag"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") scrollTrack("next");
            if (e.key === "ArrowLeft") scrollTrack("prev");
          }}
          className="mx-auto flex max-w-[1320px] cursor-grab gap-6 overflow-x-auto px-5 pb-4 active:cursor-grabbing sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {secretariat.map((member) => (
            <NamePlate
              key={member.id}
              member={member}
              onSelect={(btn) => openBio(member, btn)}
            />
          ))}
        </div>
      </div>

      {/* Secretariat Bio Modal */}
      <Modal
        open={Boolean(selectedMember)}
        onClose={closeBio}
        title={selectedMember ? `${selectedMember.name}, ${selectedMember.role}` : "Secretariat"}
      >
        {selectedMember && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
            <div className="aspect-[4/5] sm:col-span-5">
              <ImageSlot media={selectedMember.media} className="h-full w-full" />
            </div>
            <div className="space-y-4 sm:col-span-7">
              <p className="font-sans text-[14px] text-[#6B5F62]">
                {selectedMember.department}
              </p>
              <p className="font-editorial-body text-[#1C1214]">
                {selectedMember.bio}
              </p>
              {selectedMember.seed && (
                <p className="border border-[rgba(28,18,20,0.14)] bg-[#E6D4D5]/50 p-3 font-sans text-[13px] text-[#1C1214]">
                  Placeholder record: update with confirmed officer name and portrait before public release.
                </p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
