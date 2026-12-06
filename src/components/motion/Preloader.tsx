"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GriffinCrest } from "@/components/ui/GriffinCrest";

const SESSION_KEY = "gv_preloader_seen";

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [visible, setVisible] = useState(false);
  const [splitting, setSplitting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";

    if (reduced || alreadySeen) {
      onComplete?.();
      return;
    }

    setVisible(true);
    const start = performance.now();
    const duration = 780;
    let rafId = 0;

    const finish = () => {
      window.sessionStorage.setItem(SESSION_KEY, "1");
      setSplitting(true);
      onComplete?.();
      window.setTimeout(() => {
        setVisible(false);
      }, 360);
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cancelAnimationFrame(rafId);
        setProgress(100);
        finish();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onComplete]);

  const handleSkip = () => {
    window.sessionStorage.setItem(SESSION_KEY, "1");
    setSplitting(true);
    onComplete?.();
    window.setTimeout(() => setVisible(false), 300);
  };

  if (!visible) return null;

  return (
    <div
      onClick={handleSkip}
      role="status"
      aria-label="Loading Griffin Ventures"
      className="fixed inset-0 z-[9990] flex cursor-pointer flex-col overflow-hidden"
    >
      {/* Top Curtain Half */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: splitting ? "-102%" : 0 }}
        transition={{ duration: 0.36, ease: [0.65, 0, 0.35, 1] }}
        className="flex-1 border-b border-[rgba(242,237,234,0.14)] bg-[#3B0A15]"
      />

      {/* Bottom Curtain Half */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: splitting ? "102%" : 0 }}
        transition={{ duration: 0.36, ease: [0.65, 0, 0.35, 1] }}
        className="flex-1 bg-[#3B0A15]"
      />

      {/* Crest, Progress Rule, and Newsreader Counter */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: splitting ? 0 : 1 }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6"
      >
        <GriffinCrest size={64} />

        <div className="mt-6 w-48">
          <div className="mb-2 flex items-baseline justify-between">
            <span className="font-sans text-[13px] text-[#B9A9AC]">
              Griffin Ventures
            </span>
            <span className="font-display text-2xl text-[#F2EDEA]">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>
          <div className="h-px w-full bg-[rgba(242,237,234,0.18)]">
            <div
              className="h-full bg-[#BD1225] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <span className="mt-4 font-sans text-[12px] text-[#B9A9AC]">
          Click anywhere to skip
        </span>
      </motion.div>
    </div>
  );
}
