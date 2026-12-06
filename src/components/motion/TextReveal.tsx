"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "h1" | "h2" | "blockquote" | "p";
}

/**
 * Masked clip-path reveal reserved strictly for Hero headline,
 * Founder pull quote, and Final CTA headline (per Section 7).
 */
export function TextReveal({
  children,
  delay = 0,
  className = "",
  as = "h2",
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const Tag = motion[as];

  return (
    <div ref={containerRef} className="overflow-hidden">
      <Tag
        initial={
          reduced
            ? { y: "0%", opacity: 1 }
            : { y: "100%", clipPath: "inset(0 0 100% 0)" }
        }
        animate={
          inView || reduced
            ? { y: "0%", clipPath: "inset(0 0 0% 0)" }
            : undefined
        }
        transition={{
          duration: reduced ? 0.1 : 0.85,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}
