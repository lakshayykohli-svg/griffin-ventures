"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/types/cms";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
}

/**
 * Dark editorial lightbox with keyboard arrows, Escape close,
 * touch swipe, focus trap, and neighbor-only image preloading.
 */
export function Lightbox({ items, activeIndex, onChangeIndex }: LightboxProps) {
  const { stopScroll, startScroll } = useSmoothScroll();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (isOpen) {
      stopScroll();
      window.setTimeout(() => closeRef.current?.focus(), 25);
    } else {
      startScroll();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "Escape") {
        onChangeIndex(null);
      } else if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      startScroll();
    };
  }, [isOpen, activeIndex, items.length, onChangeIndex, stopScroll, startScroll]);

  // Preload neighbor images only when real src exists
  useEffect(() => {
    if (activeIndex === null) return;
    const neighbors = [
      items[(activeIndex - 1 + items.length) % items.length],
      items[(activeIndex + 1) % items.length],
    ];
    neighbors.forEach((item) => {
      if (item?.media.src) {
        const img = new Image();
        img.src = item.media.src;
      }
    });
  }, [activeIndex, items]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || activeIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 48) {
      if (diff > 0) {
        onChangeIndex((activeIndex + 1) % items.length);
      } else {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <div
          ref={dialogRef}
          data-surface="dark"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#1C1214]/96 p-4 text-[#F2EDEA] sm:p-8"
        >
          <div className="flex items-center justify-between">
            <span className="font-sans text-[14px] text-[#B9A9AC]">
              {activeIndex + 1} of {items.length}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => onChangeIndex(null)}
              aria-label="Close lightbox"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(242,237,234,0.28)] text-[#F2EDEA] hover:border-[#BD1225] hover:bg-[#BD1225]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="mx-auto my-auto flex w-full max-w-5xl flex-col gap-5"
          >
            <div className="aspect-[16/10] max-h-[68vh] w-full overflow-hidden border border-[rgba(242,237,234,0.14)]">
              <ImageSlot media={activeItem.media} className="h-full w-full" />
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-sans text-[13px] text-[#B9A9AC]">
                  {activeItem.conference}
                </p>
                <h3 className="font-display mt-1 text-2xl font-medium text-[#F2EDEA]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 font-sans text-[14px] text-[#B9A9AC]">
                  {activeItem.media.shotDescription}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous photograph"
                  onClick={() =>
                    onChangeIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(242,237,234,0.28)] hover:border-[#BD1225] hover:bg-[#BD1225]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(242,237,234,0.28)] hover:border-[#BD1225] hover:bg-[#BD1225]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>

          <div className="h-4" aria-hidden="true" />
        </div>
      )}
    </AnimatePresence>
  );
}
