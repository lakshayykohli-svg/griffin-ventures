"use client";

import React from "react";
import { motion } from "framer-motion";

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface TabsProps<T extends string> {
  options: TabOption<T>[];
  activeId: T;
  onChange: (id: T) => void;
  layoutId: string;
  surface?: "paper" | "crimson";
}

export function Tabs<T extends string>({
  options,
  activeId,
  onChange,
  layoutId,
  surface = "paper",
}: TabsProps<T>) {
  return (
    <div
      role="tablist"
      className={`inline-flex max-w-full flex-wrap rounded-full border p-1 sm:flex-nowrap ${
        surface === "crimson"
          ? "border-[rgba(242,237,234,0.28)] bg-[#3B0A15]/35"
          : "border-[rgba(28,18,20,0.14)] bg-[#E6D4D5]/45"
      }`}
    >
      {options.map((opt) => {
        const isActive = activeId === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.id)}
            className={`relative rounded-full px-3.5 py-2 font-sans text-[13px] font-medium transition-colors duration-200 sm:px-5 sm:text-[14px] ${
              isActive
                ? surface === "crimson"
                  ? "text-[#1C1214]"
                  : "text-[#F2EDEA]"
                : surface === "crimson"
                  ? "text-[#F2EDEA]/85 hover:text-[#F2EDEA]"
                  : "text-[#1C1214]/75 hover:text-[#1C1214]"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute inset-0 rounded-full ${
                  surface === "crimson" ? "bg-[#F2EDEA]" : "bg-[#BD1225]"
                }`}
              />
            )}
            <span className="relative z-10 whitespace-nowrap">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
