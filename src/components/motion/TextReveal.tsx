"use client";

import React from "react";
import { motion } from "framer-motion";

interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "h1" | "h2" | "h3" | "p" | "span";
}

/**
 * Masked upward clip-path reveal for editorial display lines and headers.
 */
export function TextReveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: TextRevealProps) {
  const Tag = motion[as];

  return (
    <div className="overflow-hidden">
      <Tag
        initial={{ y: "105%", opacity: 0.05, clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ y: "0%", opacity: 1, clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.85,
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
