"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import type { HeroContent } from "@/types/cms";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

interface HeroSectionProps {
  content: HeroContent;
  onPartnerClick: () => void;
}

export function HeroSection({ content, onPartnerClick }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollTo } = useSmoothScroll();
  const [glowPos, setGlowPos] = useState({ x: 50, y: 38 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.25]);

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#09090B] px-5 pb-8 pt-28 text-[#F5F4F0] sm:px-10 sm:pb-12 sm:pt-32"
    >
      {/* Parallax Architectural Chamber Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        <Image
          src={content.backgroundImage}
          alt=""
          fill
          priority
          className="object-cover object-center opacity-85"
        />
      </motion.div>

      {/* Interactive Crimson Diplomatic Ambient Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${glowPos.x}% ${glowPos.y}%, rgba(189, 18, 37, 0.28), rgba(74, 4, 14, 0.14) 42%, transparent 72%)`,
        }}
      />

      {/* Film Grain & Top/Bottom Vignettes */}
      <div className="grain-overlay pointer-events-none absolute inset-0 z-0 opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#09090B]/70 via-transparent to-[#09090B]"
      />

      {/* Top Centered Live Circuit Pill */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-6xl justify-center sm:justify-start"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/30 bg-[#121216]/80 px-4 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E01E37] opacity-80" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#BD1225]" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#F5F4F0] uppercase sm:text-[11px]">
            {content.liveBadge}
          </span>
        </div>
      </motion.div>

      {/* Monumental Split-Line Editorial Centerpiece */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto my-auto w-full max-w-6xl py-10 sm:py-12"
      >
        <div className="max-w-5xl">
          <h1 className="font-display text-[clamp(2.5rem,7.2vw,6.35rem)] font-medium leading-[0.94] tracking-[-0.025em] text-[#F5F4F0]">
            <motion.span
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              {content.headlineLine1}{" "}
              <span className="italic font-normal text-[#E01E37]">
                {content.headlineEmphasis1}
              </span>
            </motion.span>
            <motion.span
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 block"
            >
              {content.headlineLine2}{" "}
              <span className="italic font-normal text-[#D4AF37]">
                {content.headlineEmphasis2}
              </span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-2xl text-sm leading-relaxed text-[#F5F4F0]/78 sm:mt-8 sm:text-lg"
          >
            {content.subheadline}
          </motion.p>

          {/* Dual Magnetic Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10"
          >
            <MagneticButton
              variant="crimson"
              cursorLabel="EXPLORE"
              onClick={() => scrollTo("#conferences")}
              className="px-7 py-3.5 text-sm font-semibold"
            >
              <span>{content.primaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              variant="ghost-dark"
              cursorLabel="PARTNER"
              onClick={onPartnerClick}
              className="px-7 py-3.5 text-sm font-medium"
            >
              <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              <span>{content.secondaryCta}</span>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Diplomatic Benchmark Strip & Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.45 }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end"
      >
        <div className="flex items-center gap-4">
          <div className="h-8 w-[2px] bg-gradient-to-b from-[#BD1225] to-[#D4AF37]" />
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#C9B38C] uppercase">
              {content.editionHighlight.label}
            </p>
            <p className="mt-0.5 text-sm font-medium text-[#F5F4F0]">
              <span className="font-semibold text-[#F5F4F0]">
                {content.editionHighlight.metric}
              </span>
              <span className="mx-2 text-white/30">•</span>
              <span className="text-[#8C8C94]">{content.editionHighlight.subtext}</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollTo("#marquee")}
          data-cursor="SCROLL"
          className="group inline-flex items-center gap-3 self-end font-mono text-[10px] tracking-[0.22em] text-[#8C8C94] uppercase transition-colors hover:text-[#F5F4F0]"
        >
          <span>{content.scrollCueLabel}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-[#BD1225] group-hover:bg-[#BD1225]/20">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#D4AF37]" />
          </span>
        </button>
      </motion.div>
    </section>
  );
}
