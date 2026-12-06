"use client";

import React from "react";
import type { MetricItem } from "@/types/cms";
import { OdometerCounter } from "@/components/motion/OdometerCounter";

interface MetricsSectionProps {
  metrics: MetricItem[];
}

export function MetricsSection({ metrics }: MetricsSectionProps) {
  const dominant = metrics.find((m) => m.dominant) ?? metrics[0];
  const supportingTop = metrics.filter((m) => m.id !== dominant.id).slice(0, 2);
  const bottomItem = metrics.filter((m) => m.id !== dominant.id)[2];

  const isDev = process.env.NODE_ENV === "development";

  return (
    <section
      id="metrics"
      data-surface="dark"
      aria-label="Conference track record"
      className="section-pad bg-[#3B0A15] px-5 text-[#F2EDEA] sm:px-8"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-none">
            By the numbers
          </h2>
          <p className="font-sans text-[15px] text-[#B9A9AC]">
            Since 2023 in Delhi NCR and Siliguri
          </p>
        </div>

        {/* Asymmetric Wireframe: 1 dominant 2-row metric + 2 stacked + 1 bottom row */}
        <div className="grid grid-cols-1 border border-[rgba(242,237,234,0.14)] lg:grid-cols-12">
          {/* Dominant Cell (left 7 cols, 2 rows tall) */}
          <div className="flex flex-col justify-between border-b border-[rgba(242,237,234,0.14)] p-7 sm:p-10 lg:col-span-7 lg:row-span-2 lg:border-b-0 lg:border-r">
            <div className="flex items-start justify-between gap-4">
              <OdometerCounter
                value={dominant.value}
                suffix={dominant.suffix}
                label={dominant.description}
                className="text-[clamp(4.25rem,9.5vw,8.25rem)] font-medium text-[#F2EDEA]"
              />
              {isDev && dominant.seed && (
                <span className="border border-[rgba(242,237,234,0.25)] px-2 py-0.5 font-sans text-[11px] text-[#B9A9AC]">
                  Seed
                </span>
              )}
            </div>

            <p className="font-editorial-body mt-8 max-w-[38ch] text-[#F2EDEA]">
              {dominant.description}
            </p>
          </div>

          {/* Two Stacked Supporting Cells (right 5 cols) */}
          {supportingTop.map((item, idx) => (
            <div
              key={item.id}
              className={`flex flex-col justify-between p-7 sm:p-9 lg:col-span-5 ${
                idx === 0 ? "border-b border-[rgba(242,237,234,0.14)]" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <OdometerCounter
                  value={item.value}
                  suffix={item.suffix}
                  label={item.description}
                  className="text-[clamp(2.75rem,4.5vw,4.25rem)] font-medium text-[#F2EDEA]"
                />
                {isDev && item.seed && (
                  <span className="border border-[rgba(242,237,234,0.25)] px-2 py-0.5 font-sans text-[11px] text-[#B9A9AC]">
                    Seed
                  </span>
                )}
              </div>
              <p className="mt-4 font-sans text-[15px] leading-relaxed text-[#B9A9AC]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Full-Width Bottom Row */}
        {bottomItem && (
          <div className="flex flex-col justify-between gap-4 border-x border-b border-[rgba(242,237,234,0.14)] p-7 sm:flex-row sm:items-baseline sm:p-9">
            <div className="flex items-baseline gap-4">
              <OdometerCounter
                value={bottomItem.value}
                suffix={bottomItem.suffix}
                label={bottomItem.description}
                className="text-[clamp(2.25rem,3.8vw,3.5rem)] font-medium text-[#F2EDEA]"
              />
              <p className="font-sans text-[15px] text-[#F2EDEA]">
                {bottomItem.description}
              </p>
            </div>
            {isDev && bottomItem.seed && (
              <span className="border border-[rgba(242,237,234,0.25)] px-2 py-0.5 font-sans text-[11px] text-[#B9A9AC]">
                Seed
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
