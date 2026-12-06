"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GriffinCrest } from "@/components/ui/GriffinCrest";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [splitReady, setSplitReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 920; // Fast intentional ~0.92s counter + 0.3s split reveal

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setSplitReady(true);
        window.setTimeout(() => setVisible(false), 580);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <div
        className="pointer-events-none fixed inset-0 z-[9990] flex flex-col overflow-hidden"
        aria-hidden="true"
      >
        {/* Top Curtain Half */}
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: splitReady ? "-102%" : 0 }}
          transition={{ duration: 0.62, ease: [0.77, 0, 0.175, 1] }}
          className="relative flex-1 bg-[#09090B] border-b border-[rgba(189,18,37,0.55)]"
        >
          <div className="grain-overlay absolute inset-0 opacity-60" />
        </motion.div>

        {/* Bottom Curtain Half */}
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: splitReady ? "102%" : 0 }}
          transition={{ duration: 0.62, ease: [0.77, 0, 0.175, 1] }}
          className="relative flex-1 bg-[#09090B] border-t border-[rgba(212,175,55,0.28)]"
        >
          <div className="grain-overlay absolute inset-0 opacity-60" />
        </motion.div>

        {/* Center Crest, Hairline Progress & Counter */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{
            opacity: splitReady ? 0 : 1,
            scale: splitReady ? 0.94 : 1,
          }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6"
        >
          <div className="relative mb-5">
            <div className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(189,18,37,0.38)_0%,transparent_70%)] blur-xl" />
            <GriffinCrest size={76} showTextRing />
          </div>

          <p className="mb-4 font-display text-xl tracking-[0.22em] text-[#F5F4F0] uppercase sm:text-2xl">
            Griffin Ventures
          </p>

          <div className="w-48 sm:w-56">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[#C9B38C] uppercase">
              <span>New Delhi</span>
              <span className="tabular-nums text-[#F5F4F0]">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
            <div className="h-[1px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#5C0305] via-[#BD1225] to-[#D4AF37] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
