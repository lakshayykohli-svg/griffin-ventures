"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { MetricItem } from "@/types/cms";
import { OdometerCounter } from "@/components/motion/OdometerCounter";
import { TextReveal } from "@/components/motion/TextReveal";

interface MetricsSectionProps {
  metrics: MetricItem[];
}

function MetricBentoCard({ item, index }: { item: MetricItem; index: number }) {
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const spanClass =
    item.gridSpan === "wide"
      ? "col-span-2 lg:col-span-7"
      : "col-span-1 lg:col-span-5";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.65, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      data-cursor="IMPACT"
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121216] p-5 transition-colors duration-300 active:border-[#BD1225]/70 hover:border-[#BD1225]/55 sm:rounded-3xl sm:p-9 ${spanClass}`}
    >
      {/* Dynamic Cursor-Tracking Crimson Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spotlight.x}px ${spotlight.y}px, rgba(189, 18, 37, 0.24), rgba(92, 3, 5, 0.08) 45%, transparent 72%)`,
        }}
      />

      {/* Subtle Corner Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#BD1225]/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-5 sm:gap-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] tracking-[0.16em] text-[#8C8C94] uppercase sm:text-[11px] sm:tracking-[0.2em]">
            {item.code}
          </span>
          <span
            className={`rounded-full border border-[#C9B38C]/30 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#D4AF37] uppercase sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.16em] ${
              item.gridSpan === "standard" ? "hidden sm:inline-block" : "inline-block"
            }`}
          >
            {item.accentTag}
          </span>
        </div>

        <div>
          <div
            className={`font-mono font-semibold tracking-tight text-[#F5F4F0] ${
              item.gridSpan === "wide"
                ? "text-[clamp(2.5rem,9vw,4.75rem)]"
                : "text-[clamp(2.15rem,7.5vw,4.25rem)]"
            }`}
          >
            <OdometerCounter
              value={item.value}
              suffix={item.suffix}
              prefix={item.prefix}
            />
          </div>

          <h3 className="mt-2 font-display text-xl font-medium leading-tight tracking-tight text-[#F5F4F0] sm:mt-3 sm:text-3xl">
            {item.label}
          </h3>
          <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#8C8C94] sm:mt-2 sm:text-sm">
            {item.sublabel}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function MetricsSection({ metrics }: MetricsSectionProps) {
  return (
    <section
      id="impact"
      className="relative bg-[#09090B] px-4 py-16 text-[#F5F4F0] sm:px-10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:mb-12 sm:gap-6 sm:pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-[10px] tracking-[0.22em] text-[#BD1225] uppercase sm:mb-3 sm:text-[11px] sm:tracking-[0.24em]">
              Measured Track Record
            </p>
            <TextReveal as="h2" className="font-display text-3xl font-medium tracking-tight sm:text-5xl">
              Scale Backed by{" "}
              <span className="italic text-[#C9B38C]">Institutional Rigor</span>
            </TextReveal>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#8C8C94] sm:text-sm">
            Every edition is governed with strict tabular transparency—from single-summit delegate turnouts above 1,111+ to verifiable merit pools and recurring school partnerships.
          </p>
        </div>

        {/* Curated 2-column mobile bento grid -> 12-column desktop bento */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12">
          {metrics.map((item, idx) => (
            <MetricBentoCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
