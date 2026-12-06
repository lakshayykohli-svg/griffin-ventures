"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface OdometerCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function DigitReel({
  targetDigit,
  delayMs,
  active,
  reducedMotion,
}: {
  targetDigit: number;
  delayMs: number;
  active: boolean;
  reducedMotion: boolean;
}) {
  // Double strip 0-9 x 2 so digits smoothly roll vertically through numbers before landing cleanly
  const strip = useMemo(() => [...DIGITS, ...DIGITS], []);
  const targetIndex = active ? 10 + targetDigit : 0;

  return (
    <span
      className="relative inline-block h-[1.06em] w-[0.64em] overflow-hidden align-top tabular-nums"
      aria-hidden="true"
    >
      <span
        className="flex flex-col will-change-transform"
        style={{
          transform: reducedMotion
            ? `translate3d(0, -${targetDigit * 5}%, 0)`
            : `translate3d(0, -${targetIndex * 5}%, 0)`,
          transition: reducedMotion
            ? "none"
            : `transform 1350ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
        }}
      >
        {strip.map((d, idx) => (
          <span
            key={idx}
            className="flex h-[1.06em] items-center justify-center leading-none"
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * True vertical digit-reel odometer counter (never text-increment).
 * Formats commas cleanly and rolls each digit 0-9 vertically on scroll entry.
 */
export function OdometerCounter({
  value,
  suffix = "",
  prefix = "",
  className = "",
}: OdometerCounterProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.35 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const formattedChars = useMemo(() => {
    return new Intl.NumberFormat("en-US").format(value).split("");
  }, [value]);

  let digitCounter = 0;

  return (
    <span
      ref={containerRef}
      className={`inline-flex items-baseline tabular-nums leading-none ${className}`}
      aria-label={`${prefix}${new Intl.NumberFormat("en-US").format(value)}${suffix}`}
    >
      {prefix && <span className="mr-0.5">{prefix}</span>}

      {formattedChars.map((char, idx) => {
        if (/\d/.test(char)) {
          const digit = Number(char);
          const delay = digitCounter * 95;
          digitCounter += 1;
          return (
            <DigitReel
              key={`d-${idx}`}
              targetDigit={digit}
              delayMs={delay}
              active={inView}
              reducedMotion={reducedMotion}
            />
          );
        }
        return (
          <span key={`sep-${idx}`} className="inline-block px-[0.04em] opacity-80">
            {char}
          </span>
        );
      })}

      {suffix && (
        <span className="ml-0.5 text-[var(--brand-crimson-radiant)]">{suffix}</span>
      )}
    </span>
  );
}
