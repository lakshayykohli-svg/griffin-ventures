"use client";

import React from "react";

interface ChipProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

export function Chip({ active, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 font-sans text-[14px] font-medium leading-none transition-colors duration-200 ${
        active
          ? "border-[#BD1225] bg-[#BD1225] text-[#F2EDEA]"
          : "border-[rgba(28,18,20,0.14)] bg-transparent text-[#1C1214] hover:border-[#1C1214]"
      }`}
    >
      {children}
    </button>
  );
}
