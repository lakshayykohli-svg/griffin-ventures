"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>("");
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Inner dot follows nearly instantaneously
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 42, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 42, mass: 0.25 });

  // Outer ring trails with fluid editorial lag
  const ringX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.55 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reduced.matches) {
      return;
    }

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest("[data-cursor]") as HTMLElement | null;
      const interactiveEl = target.closest("a, button, [role='button'], input, select, textarea");

      if (cursorTarget) {
        const label = cursorTarget.getAttribute("data-cursor") || "";
        setCursorLabel(label);
        setIsHoveringInteractive(true);
      } else if (interactiveEl) {
        setCursorLabel("");
        setIsHoveringInteractive(true);
      } else {
        setCursorLabel("");
        setIsHoveringInteractive(false);
      }
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  const showPill = cursorLabel.length > 0;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      {/* Outer Spring-Lagged Ring / Frosted Crimson Label Pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: showPill ? "auto" : isHoveringInteractive ? 46 : 34,
          height: showPill ? 34 : isHoveringInteractive ? 46 : 34,
          paddingLeft: showPill ? 14 : 0,
          paddingRight: showPill ? 14 : 0,
          backgroundColor: showPill
            ? "rgba(189, 18, 37, 0.92)"
            : isHoveringInteractive
              ? "rgba(189, 18, 37, 0.14)"
              : "rgba(9, 9, 11, 0.04)",
          borderColor: showPill
            ? "rgba(212, 175, 55, 0.55)"
            : isHoveringInteractive
              ? "rgba(189, 18, 37, 0.85)"
              : "rgba(201, 179, 140, 0.45)",
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-md shadow-[0_8px_28px_rgba(189,18,37,0.28)]"
      >
        {showPill && (
          <span className="whitespace-nowrap font-mono text-[10px] font-semibold tracking-[0.2em] text-[#F5F4F0] uppercase">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      {/* Crisp Inner Precision Dot */}
      {!showPill && (
        <motion.div
          style={{
            x: dotX,
            y: dotY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            scale: isHoveringInteractive ? 0.6 : 1,
            backgroundColor: isHoveringInteractive ? "#D4AF37" : "#BD1225",
          }}
          transition={{ duration: 0.15 }}
          className="fixed left-0 top-0 h-2 w-2 rounded-full shadow-[0_0_10px_rgba(189,18,37,0.75)]"
        />
      )}
    </div>
  );
}
