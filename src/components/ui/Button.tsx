"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  surface?: "paper" | "wine" | "crimson";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
}

/**
 * Primary pill button with directional liquid-fill sweep from pointer entry
 * and up-to-10px magnetic pull on fine desktop pointers. No arrow glyphs.
 */
export function PrimaryButton({
  children,
  onClick,
  href,
  surface = "paper",
  type = "button",
  disabled = false,
  className = "",
}: ButtonProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [pull, setPull] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [fillOrigin, setFillOrigin] = useState<{ x: string; y: string }>({
    x: "50%",
    y: "50%",
  });

  const handleEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setHovered(true);
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const xPct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const yPct = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setFillOrigin({ x: `${xPct}%`, y: `${yPct}%` });
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapRef.current || disabled) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = wrapRef.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 10;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 10;
    setPull({
      x: Math.max(-10, Math.min(10, dx)),
      y: Math.max(-10, Math.min(10, dy)),
    });
  };

  const handleLeave = () => {
    setHovered(false);
    setPull({ x: 0, y: 0 });
  };

  const baseClass =
    surface === "crimson"
      ? "bg-[#3B0A15] text-[#F2EDEA] border border-[#3B0A15]"
      : "bg-[#BD1225] text-[#F2EDEA] border border-[#BD1225]";

  const sweepBg =
    surface === "wine"
      ? "#E3173A"
      : surface === "crimson"
        ? "#1C1214"
        : "#3B0A15";

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full transition-[clip-path] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          backgroundColor: sweepBg,
          clipPath: hovered
            ? `circle(150% at ${fillOrigin.x} ${fillOrigin.y})`
            : `circle(0% at ${fillOrigin.x} ${fillOrigin.y})`,
        }}
      />
      <span className="relative z-10 whitespace-nowrap font-sans text-[15px] font-medium leading-[1.4]">
        {children}
      </span>
    </>
  );

  const sharedClasses = `relative inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3 transition-colors duration-200 disabled:opacity-55 ${baseClass} ${className}`;

  return (
    <motion.div
      ref={wrapRef}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: pull.x, y: pull.y }}
      transition={{ type: "spring", stiffness: 320, damping: 24, mass: 0.35 }}
      className="inline-block"
    >
      {href ? (
        <a href={href} onClick={onClick} className={sharedClasses}>
          {inner}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={sharedClasses}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}

interface SecondaryLinkProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  surface?: "paper" | "wine";
  className?: string;
}

/**
 * Secondary text link with a 1px underline that thickens to 2px on hover.
 */
export function SecondaryLink({
  children,
  onClick,
  href,
  surface = "paper",
  className = "",
}: SecondaryLinkProps) {
  const colorClass = surface === "wine" ? "text-[#F2EDEA]" : "text-[#1C1214]";
  const classes = `inline-block border-b border-current pb-1 font-sans text-[15px] font-medium leading-[1.4] transition-[border-bottom-width] duration-200 hover:border-b-2 ${colorClass} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
