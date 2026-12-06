"use client";

import React from "react";

interface GriffinCrestProps {
  size?: number;
  className?: string;
  showTextRing?: boolean;
}

/**
 * Vector crest faithfully modeled on @griffin.ventures official medallion:
 * #BD1225 crimson field, double #D4AF37 champagne-gold rings,
 * symmetric UN-style olive laurels & winged heraldic griffin.
 */
export function GriffinCrest({
  size = 44,
  className = "",
  showTextRing = false,
}: GriffinCrestProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Griffin Ventures Crest"
    >
      <defs>
        <radialGradient id="crestCrimson" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#D9162B" />
          <stop offset="58%" stopColor="#BD1225" />
          <stop offset="100%" stopColor="#6B0510" />
        </radialGradient>
        <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5D782" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9C7823" />
        </linearGradient>
      </defs>

      {/* Outer Medallion & Double Gold Rings */}
      <circle cx="60" cy="60" r="57" fill="url(#crestCrimson)" />
      <circle
        cx="60"
        cy="60"
        r="55"
        stroke="url(#crestGold)"
        strokeWidth="2.2"
      />
      <circle
        cx="60"
        cy="60"
        r="49.5"
        stroke="url(#crestGold)"
        strokeWidth="0.9"
        strokeOpacity="0.72"
      />

      {showTextRing && (
        <circle
          cx="60"
          cy="60"
          r="44"
          stroke="url(#crestGold)"
          strokeWidth="0.6"
          strokeDasharray="2 3"
          strokeOpacity="0.55"
        />
      )}

      {/* Left Olive Laurel Wreath */}
      <g stroke="url(#crestGold)" strokeWidth="1.5" strokeLinecap="round" fill="url(#crestGold)">
        <path d="M 57 96 C 32 92 21 71 23 47 C 24 38 28 31 32 26" fill="none" strokeWidth="1.6" />
        <ellipse cx="43" cy="91" rx="4.2" ry="2.1" transform="rotate(-18 43 91)" />
        <ellipse cx="33" cy="83" rx="4.4" ry="2.1" transform="rotate(-38 33 83)" />
        <ellipse cx="26" cy="72" rx="4.4" ry="2.1" transform="rotate(-58 26 72)" />
        <ellipse cx="22" cy="59" rx="4.4" ry="2.1" transform="rotate(-76 22 59)" />
        <ellipse cx="23" cy="46" rx="4.2" ry="2" transform="rotate(-94 23 46)" />
        <ellipse cx="27" cy="34" rx="3.8" ry="1.9" transform="rotate(-114 27 34)" />
      </g>

      {/* Right Olive Laurel Wreath */}
      <g stroke="url(#crestGold)" strokeWidth="1.5" strokeLinecap="round" fill="url(#crestGold)">
        <path d="M 63 96 C 88 92 99 71 97 47 C 96 38 92 31 88 26" fill="none" strokeWidth="1.6" />
        <ellipse cx="77" cy="91" rx="4.2" ry="2.1" transform="rotate(18 77 91)" />
        <ellipse cx="87" cy="83" rx="4.4" ry="2.1" transform="rotate(38 87 83)" />
        <ellipse cx="94" cy="72" rx="4.4" ry="2.1" transform="rotate(58 94 72)" />
        <ellipse cx="98" cy="59" rx="4.4" ry="2.1" transform="rotate(76 98 59)" />
        <ellipse cx="97" cy="46" rx="4.2" ry="2" transform="rotate(94 97 46)" />
        <ellipse cx="93" cy="34" rx="3.8" ry="1.9" transform="rotate(114 93 34)" />
      </g>

      {/* Heraldic Rampant Winged Griffin Silhouette */}
      <g fill="url(#crestGold)">
        {/* Crest Wing */}
        <path d="M 61 46 C 72 34 83 31 87 34 C 83 40 76 44 70 46 C 79 44 85 45 87 48 C 80 51 73 53 66 53 C 74 53 80 55 81 58 C 73 60 66 59 58 56 Z" />
        {/* Griffin Eagle Head & Beak */}
        <path d="M 52 38 C 52 32 58 30 62 33 C 64 36 62 42 58 45 L 52 46 L 45 41 L 50 38 Z" />
        {/* Lion Torso & Rampant Forelimbs */}
        <path d="M 54 45 L 62 47 C 66 54 66 64 60 72 L 66 84 L 61 85 L 55 74 L 47 83 L 43 81 L 49 70 C 46 64 46 58 49 52 L 38 56 L 36 53 L 48 46 Z" />
        {/* Raised Forepaw */}
        <path d="M 48 48 L 39 42 L 42 39 L 51 44 Z" />
        {/* Heraldic Tail */}
        <path d="M 63 68 C 72 67 78 73 75 81 C 72 80 71 75 64 73 Z" />
      </g>

      {/* Laurel Base Knot */}
      <circle cx="60" cy="96" r="2.3" fill="url(#crestGold)" />
    </svg>
  );
}
