"use client";

import React, { useRef, useState } from "react";
import type { GalleryItem } from "@/types/cms";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Lightbox } from "@/components/ui/Lightbox";

interface GallerySectionProps {
  items: GalleryItem[];
}

export function GallerySection({ items }: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastOpenedIndex = useRef<number | null>(null);

  const handleOpen = (idx: number) => {
    lastOpenedIndex.current = idx;
    setActiveIndex(idx);
  };

  const handleCloseOrChange = (idx: number | null) => {
    setActiveIndex(idx);
    if (idx === null && lastOpenedIndex.current !== null) {
      const targetBtn = triggerRefs.current[lastOpenedIndex.current];
      window.setTimeout(() => targetBtn?.focus(), 30);
    }
  };

  return (
    <section
      id="gallery"
      data-surface="dark"
      className="section-pad bg-[#3B0A15] px-5 text-[#F2EDEA] sm:px-8"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.0]">
            Inside the hall
          </h2>
          <p className="font-sans text-[15px] text-[#B9A9AC]">
            Select any frame to inspect full size
          </p>
        </div>

        {/* Asymmetric CSS Grid Masonry (gap-free 12-col composition on desktop) */}
        <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {items.map((item, idx) => {
            const desktopSpan =
              idx === 0
                ? "lg:col-span-5 lg:row-span-2"
                : idx === 1
                  ? "lg:col-span-7 lg:row-span-1"
                  : idx === 2
                    ? "lg:col-span-3 lg:row-span-1"
                    : idx === 3
                      ? "lg:col-span-4 lg:row-span-1"
                      : "lg:col-span-12 lg:row-span-1 sm:col-span-2";

            return (
              <button
                key={item.id}
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                type="button"
                data-cursor="Open"
                onClick={() => handleOpen(idx)}
                className={`group relative overflow-hidden rounded-[2px] border border-[rgba(242,237,234,0.14)] text-left ${desktopSpan}`}
              >
                <ImageSlot
                  media={item.media}
                  cursorLabel="Open"
                  showCaptionOverlay={false}
                  className="h-full w-full"
                />
                <div className="absolute inset-x-0 bottom-0 border-t border-[rgba(242,237,234,0.14)] bg-[#3B0A15]/90 p-4">
                  <p className="font-sans text-[12px] text-[#B9A9AC]">
                    {item.conference}
                  </p>
                  <p className="font-display mt-0.5 text-xl font-medium text-[#F2EDEA]">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Lightbox
        items={items}
        activeIndex={activeIndex}
        onChangeIndex={handleCloseOrChange}
      />
    </section>
  );
}
