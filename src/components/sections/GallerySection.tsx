"use client";

import React, { useEffect, useRef, useState } from "react";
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
  const touchStartX = useRef<number | null>(null);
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

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || activeIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 48) {
      if (diff > 0) {
        setActiveIndex((activeIndex + 1) % items.length);
      } else {
        setActiveIndex((activeIndex - 1 + items.length) % items.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="gallery"
      className="relative border-t border-white/8 bg-[#121216] px-4 py-16 text-[#F5F4F0] sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:mb-12 sm:gap-6 sm:pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-[10px] tracking-[0.22em] text-[#BD1225] uppercase sm:mb-3 sm:text-[11px] sm:tracking-[0.24em]">
              The Delegate Experience
            </p>
            <TextReveal as="h2" className="font-display text-3xl font-medium tracking-tight sm:text-5xl">
              Gavel Moments &amp;{" "}
              <span className="italic text-[#D4AF37]">Floor Energy</span>
            </TextReveal>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#8C8C94] sm:text-sm">
            Inside our chambers—from midnight crisis updates and SSCBS plenary halls to championship trophy presentations. Tap any plate to inspect full-frame.
          </p>
        </div>

        {/* 2-col curated mosaic on mobile -> 12-col asymmetric bento on desktop */}
        <div className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[230px] sm:gap-4 lg:grid-cols-12">
          {items.map((item, idx) => {
            const mobileSpan =
              idx === 0 || idx === 3 ? "col-span-2" : "col-span-1";
            const desktopSpan =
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
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileTap={{ scale: 0.985 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
                data-cursor="OPEN"
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#09090B] text-left transition-all duration-500 hover:border-[#BD1225]/70 sm:rounded-3xl ${mobileSpan} ${desktopSpan}`}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/30 to-transparent" />

                <div className="absolute left-3 right-3 top-3 flex items-center justify-between sm:left-4 sm:right-4 sm:top-4">
                  <span className="rounded-full border border-white/15 bg-[#09090B]/75 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#C9B38C] uppercase backdrop-blur-md sm:px-3 sm:py-1 sm:text-[10px]">
                    {item.category}
                  </span>
                  <span className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#09090B]/75 text-[#F5F4F0] opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:flex">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-5 sm:left-5 sm:right-5">
                  <p className="truncate font-mono text-[9px] tracking-[0.14em] text-[#D4AF37] uppercase sm:text-[10px] sm:tracking-[0.18em]">
                    {item.conference}
                  </p>
                  <h3 className="mt-0.5 line-clamp-2 font-display text-lg font-medium leading-tight text-[#F5F4F0] sm:mt-1 sm:text-2xl">
                    {item.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Responsive Lightbox with Touch Swipe + Keyboard Nav */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/94 p-3 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#121216] text-[#F5F4F0] transition-colors hover:border-[#BD1225] hover:bg-[#BD1225] sm:right-5 sm:top-5 sm:h-11 sm:w-11"
            >
              <X className="h-4 w-4" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#09090B] sm:rounded-3xl"
            >
              <div className="relative h-[48vh] w-full overflow-hidden bg-black sm:h-[68vh]">
                <Image
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-[#D4AF37] uppercase sm:tracking-[0.18em]">
                    <span className="tabular-nums">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(items.length).padStart(2, "0")}
                    </span>
                    <span>•</span>
                    <span>{activeItem.conference}</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F4F0] sm:text-2xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#8C8C94] sm:text-sm">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
                  <span className="font-mono text-[10px] text-[#8C8C94] uppercase sm:hidden">
                    Swipe photo
                  </span>
                  <div className="flex items-center gap-2">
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
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
