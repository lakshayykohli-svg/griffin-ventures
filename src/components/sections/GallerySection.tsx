"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { GalleryItem } from "@/types/cms";
import { TextReveal } from "@/components/motion/TextReveal";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

interface GallerySectionProps {
  items: GalleryItem[];
}

export function GallerySection({ items }: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    if (activeIndex !== null) {
      stopScroll();
    } else {
      startScroll();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      startScroll();
    };
  }, [activeIndex, items.length, stopScroll, startScroll]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative border-t border-white/8 bg-[#121216] px-5 py-24 text-[#F5F4F0] sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-[#BD1225] uppercase">
              The Delegate Experience
            </p>
            <TextReveal as="h2" className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
              Gavel Moments &amp;{" "}
              <span className="italic text-[#D4AF37]">Floor Energy</span>
            </TextReveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8C8C94]">
            Inside our chambers—from midnight crisis updates and SSCBS plenary halls to championship trophy presentations. Select any plate to inspect full-frame.
          </p>
        </div>

        {/* Asymmetric Bento Masonry Grid */}
        <div className="grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {items.map((item, idx) => {
            const spanClass =
              item.aspect === "tall"
                ? "lg:col-span-4 lg:row-span-2"
                : item.aspect === "wide"
                  ? "lg:col-span-8 lg:row-span-1"
                  : "lg:col-span-4 lg:row-span-1";

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                data-cursor="OPEN"
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#09090B] text-left transition-all duration-500 hover:border-[#BD1225]/70 ${spanClass}`}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/25 to-transparent" />

                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-[#09090B]/75 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#C9B38C] uppercase backdrop-blur-md">
                    {item.category}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#09090B]/75 text-[#F5F4F0] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#D4AF37] uppercase">
                    {item.conference}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#F5F4F0]">
                    {item.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Minimal Dark Lightbox with Keyboard & Button Navigation */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#121216] text-[#F5F4F0] transition-colors hover:border-[#BD1225] hover:bg-[#BD1225]"
            >
              <X className="h-4 w-4" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#09090B]"
            >
              <div className="relative h-[58vh] w-full overflow-hidden bg-black sm:h-[68vh]">
                <Image
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 p-6 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-[#D4AF37] uppercase">
                    <span className="tabular-nums">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(items.length).padStart(2, "0")}
                    </span>
                    <span>•</span>
                    <span>{activeItem.conference}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5F4F0]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-[#8C8C94]">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous image"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121216] text-[#F5F4F0] hover:border-[#BD1225] hover:bg-[#BD1225]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                    aria-label="Next image"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121216] text-[#F5F4F0] hover:border-[#BD1225] hover:bg-[#BD1225]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
