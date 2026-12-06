"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "h1" | "h2" | "h3" | "p" | "span";
}

/**
 * Reliable masked upward reveal across mobile & desktop.
 * Uses amount: "some" so tall multi-line mobile headlines always trigger cleanly.
 */
export function TextReveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const Tag = motion[as];

  return (
    <div ref={ref} className="overflow-hidden">
      <Tag
        initial={reduced ? { y: 0, opacity: 1 } : { y: "36%", opacity: 0 }}
        animate={inView || reduced ? { y: "0%", opacity: 1 } : undefined}
        transition={{
          duration: reduced ? 0.1 : 0.72,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}
