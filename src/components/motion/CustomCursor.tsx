"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Fine-pointer desktop cursor:
 * 6px ink dot + 36px spring ring.
 * Expands into a 72px crimson disc with a one-word Schibsted Grotesk label
 * ONLY over media, placards, and drag areas (`[data-cursor]`).
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  const dotX = useSpring(mx, { stiffness: 950, damping: 42, mass: 0.2 });
  const dotY = useSpring(my, { stiffness: 950, damping: 42, mass: 0.2 });

  const ringX = useSpring(mx, { stiffness: 240, damping: 26, mass: 0.55 });
  const ringY = useSpring(my, { stiffness: 240, damping: 26, mass: 0.55 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!fine.matches || reduced.matches) {
      return;
    }

    setEnabled(true);
    document.body.classList.add("gv-cursor-on");

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      setLabel(cursorTarget?.getAttribute("data-cursor") ?? "");
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("gv-cursor-on");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [mx, my, visible]);

  if (!enabled || !visible) return null;

  const isDisc = label.length > 0;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      {/* 36px Spring Ring -> 72px Crimson Label Disc over media/placards/drag areas */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isDisc ? 72 : 36,
          height: isDisc ? 72 : 36,
          backgroundColor: isDisc ? "#BD1225" : "transparent",
          borderColor: isDisc ? "#BD1225" : "rgba(28, 18, 20, 0.45)",
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border"
      >
        {isDisc && (
          <span className="font-sans text-[13px] font-medium text-[#F2EDEA]">
            {label}
          </span>
        )}
      </motion.div>

      {/* 6px Ink Dot */}
      {!isDisc && (
        <motion.div
          style={{
            x: dotX,
            y: dotY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#1C1214] ring-1 ring-[#F2EDEA]/70"
        />
      )}
    </div>
  );
}
