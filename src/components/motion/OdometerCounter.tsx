"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface OdometerCounterProps {
  value: number;
  suffix?: string;
  label: string;
  className?: string;
}

const STRIP = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * True vertical digit-reel odometer per Section 8.3:
 * - Set in Newsreader Display with fixed 1ch digit cell width (no horizontal jitter).
 * - Staggers right-to-left by 60ms.
 * - 1.4s duration with --ease-out when section hits 40% visibility, once.
 * - aria-label holds the full string; reels are aria-hidden.
 */
export function OdometerCounter({
  value,
  suffix = "",
  label,
  className = "",
}: OdometerCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const chars = useMemo(
    () => new Intl.NumberFormat("en-IN").format(value).split(""),
    [value]
  );

  const digitIndices = useMemo(() => {
    const indices: number[] = [];
    chars.forEach((ch, idx) => {
      if (/\d/.test(ch)) indices.push(idx);
    });
    return indices;
  }, [chars]);

  const totalDigits = digitIndices.length;

  return (
    <span
      ref={ref}
      aria-label={`${new Intl.NumberFormat("en-IN").format(value)}${suffix} ${label}`}
      className={`font-display inline-flex items-baseline leading-none ${className}`}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      <span aria-hidden="true" className="inline-flex items-baseline">
        {chars.map((char, idx) => {
          if (!/\d/.test(char)) {
            return (
              <span key={`sep-${idx}`} className="inline-block px-[0.04em]">
                {char}
              </span>
            );
          }

          const targetDigit = Number(char);
          const posInDigits = digitIndices.indexOf(idx);
          // Stagger right to left by 60ms
          const delayMs = (totalDigits - 1 - posInDigits) * 60;

          return (
            <span
              key={`digit-${idx}`}
              className="relative inline-block h-[1em] w-[1ch] overflow-hidden align-top"
            >
              <span
                className="flex flex-col will-change-transform"
                style={{
                  transform:
                    inView || reduced
                      ? `translate3d(0, -${targetDigit * 10}%, 0)`
                      : "translate3d(0, 0%, 0)",
                  transition: reduced
                    ? "none"
                    : `transform 1400ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
                }}
              >
                {STRIP.map((d) => (
                  <span
                    key={d}
                    className="flex h-[1em] w-[1ch] items-center justify-center leading-none"
                  >
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
        {suffix && <span className="ml-[0.04em]">{suffix}</span>}
      </span>
    </span>
  );
}
