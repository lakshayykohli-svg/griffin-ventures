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

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      data-cursor="IMPACT"
      className={`group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#121216] p-7 transition-colors duration-500 hover:border-[#BD1225]/55 sm:p-9 ${
        item.gridSpan === "wide" ? "lg:col-span-7" : "lg:col-span-5"
      }`}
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

      <div className="relative z-10 flex h-full flex-col justify-between gap-10">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#8C8C94] uppercase">
            {item.code}
          </span>
          <span className="rounded-full border border-[#C9B38C]/30 bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#D4AF37] uppercase">
            {item.accentTag}
          </span>
        </div>

        <div>
          <div className="font-mono text-[clamp(3rem,6vw,4.75rem)] font-semibold tracking-tight text-[#F5F4F0]">
            <OdometerCounter
              value={item.value}
              suffix={item.suffix}
              prefix={item.prefix}
            />
          </div>

          <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-[#F5F4F0] sm:text-3xl">
            {item.label}
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#8C8C94]">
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
      className="relative bg-[#09090B] px-5 py-20 text-[#F5F4F0] sm:px-10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-[#BD1225] uppercase">
              Measured Track Record
            </p>
            <TextReveal as="h2" className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
              Scale Backed by{" "}
              <span className="italic text-[#C9B38C]">Institutional Rigor</span>
            </TextReveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8C8C94]">
            Every edition is governed with strict tabular transparency—from single-summit delegate turnouts above 1,111+ to verifiable merit pools and recurring school partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {metrics.map((item, idx) => (
            <MetricBentoCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
