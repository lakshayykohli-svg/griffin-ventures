"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "crimson" | "ghost-dark" | "ghost-light" | "obsidian";
  cursorLabel?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  strength?: number;
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = "crimson",
  cursorLabel = "EXPLORE",
  className = "",
  type = "button",
  disabled = false,
  strength = 0.28,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setPos({
      x: (e.clientX - centerX) * strength,
      y: (e.clientY - centerY) * strength,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setPos({ x: 0, y: 0 });
  };

  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 select-none";

  const variants: Record<NonNullable<MagneticButtonProps["variant"]>, string> = {
    crimson:
      "bg-[#BD1225] text-[#F5F4F0] border border-[#D4AF37]/40 shadow-[0_12px_32px_-8px_rgba(189,18,37,0.65)] hover:text-[#111113]",
    "ghost-dark":
      "bg-white/[0.04] text-[#F5F4F0] border border-white/20 hover:border-[#BD1225] hover:text-[#F5F4F0]",
    "ghost-light":
      "bg-transparent text-[#111113] border border-[#111113]/25 hover:border-[#BD1225] hover:text-[#F5F4F0]",
    obsidian:
      "bg-[#121216] text-[#F5F4F0] border border-[#C9B38C]/35 hover:border-[#BD1225] hover:text-[#F5F4F0]",
  };

  const fillColors: Record<NonNullable<MagneticButtonProps["variant"]>, string> = {
    crimson: "bg-[#F7F5F0]",
    "ghost-dark": "bg-[#BD1225]",
    "ghost-light": "bg-[#BD1225]",
    obsidian: "bg-[#BD1225]",
  };

  const content = (
    <>
      {/* Directional Liquid-Fill Sweep Layer */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          fillColors[variant]
        } ${hovered ? "translate-y-0 scale-105" : "translate-y-[104%] scale-100"}`}
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      whileTap={{ scale: 0.975 }}
      transition={{ type: "spring", stiffness: 280, damping: 20, mass: 0.3 }}
      className={className.includes("w-full") ? "block w-full sm:inline-block sm:w-auto" : "inline-block"}
      data-cursor={cursorLabel}
    >
      {href ? (
        <a href={href} onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={`${baseStyles} ${variants[variant]} ${className} disabled:opacity-50`}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}
