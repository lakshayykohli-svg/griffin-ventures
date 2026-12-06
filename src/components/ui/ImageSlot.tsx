"use client";

import React from "react";
import type { MediaAsset } from "@/types/cms";
import optimizedManifest from "@/data/optimizedImages.json";
import { withBasePath } from "@/lib/assets";

interface ManifestEntry {
  width: number;
  height: number;
  avif: { width: number; path: string }[];
  webp: { width: number; path: string }[];
}

const manifest = optimizedManifest as Record<string, ManifestEntry>;

interface ImageSlotProps {
  media: MediaAsset;
  className?: string;
  sizes?: string;
  priority?: boolean;
  monochromeOnRest?: boolean;
  showCaptionOverlay?: boolean;
  cursorLabel?: string;
}

/**
 * Renders a pre-optimized AVIF/WebP <picture> when a real asset exists,
 * or a flat wine-toned editorial frame with a one-line shot caption when missing.
 */
export function ImageSlot({
  media,
  className = "",
  sizes = "100vw",
  priority = false,
  monochromeOnRest = false,
  showCaptionOverlay = true,
  cursorLabel,
}: ImageSlotProps) {
  const entry = media.optimizedSlug ? manifest[media.optimizedSlug] : undefined;
  const hasRealImage = Boolean(media.src || entry);

  if (!hasRealImage) {
    return (
      <div
        data-cursor={cursorLabel}
        role="img"
        aria-label={media.alt}
        className={`relative flex h-full w-full items-end overflow-hidden rounded-[2px] bg-[#3B0A15] text-[#F2EDEA] ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 border border-[rgba(242,237,234,0.14)]"
        />
        {showCaptionOverlay && (
          <div className="relative z-10 w-full p-4 sm:p-5">
            <p className="font-sans text-[13px] leading-snug text-[#B9A9AC]">
              {media.shotDescription}
            </p>
          </div>
        )}
      </div>
    );
  }

  const imgClasses = `h-full w-full rounded-[2px] object-cover transition-[filter,transform] duration-500 ${
    monochromeOnRest
      ? "grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0 [@media(hover:none)]:grayscale-0"
      : ""
  }`;

  if (entry) {
    const avifSrcSet = entry.avif
      .map((item) => `${withBasePath(item.path)} ${item.width}w`)
      .join(", ");
    const webpSrcSet = entry.webp
      .map((item) => `${withBasePath(item.path)} ${item.width}w`)
      .join(", ");
    const fallbackSrc =
      withBasePath(entry.webp[entry.webp.length - 1]?.path ?? null) ?? "";

    return (
      <picture
        data-cursor={cursorLabel}
        className={`block h-full w-full overflow-hidden rounded-[2px] ${className}`}
      >
        <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
        <img
          src={fallbackSrc}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          className={imgClasses}
        />
      </picture>
    );
  }

  return (
    <div
      data-cursor={cursorLabel}
      className={`h-full w-full overflow-hidden rounded-[2px] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={media.src ?? ""}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading={priority ? "eager" : "lazy"}
        className={imgClasses}
      />
    </div>
  );
}
