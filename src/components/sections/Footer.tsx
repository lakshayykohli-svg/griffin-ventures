"use client";

import React from "react";
import type { SiteSettings } from "@/types/cms";
import { GriffinCrest } from "@/components/ui/GriffinCrest";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer
      data-surface="dark"
      className="border-t border-[rgba(242,237,234,0.14)] bg-[#3B0A15] pt-16 text-[#F2EDEA]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-[rgba(242,237,234,0.14)] pb-14 lg:grid-cols-12">
          {/* Contact & Registration */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-3">
              <GriffinCrest size={38} />
              <div>
                <p className="font-sans text-[15px] font-semibold text-[#F2EDEA]">
                  {settings.brandName}
                </p>
                <p className="font-sans text-[13px] text-[#B9A9AC]">
                  {settings.tagline}
                </p>
              </div>
            </div>

            <p className="max-w-sm font-sans text-[14px] leading-relaxed text-[#B9A9AC]">
              {settings.registrationText}. {settings.headquarters}.
            </p>

            <p className="font-sans text-[15px]">
              <a
                href={`mailto:${settings.email}`}
                className="border-b border-current pb-0.5 hover:border-b-2"
              >
                {settings.email}
              </a>
            </p>
          </div>

          {/* Quick Links & Socials */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-3">
            <div>
              <p className="mb-3 font-sans text-[13px] font-medium text-[#B9A9AC]">
                Sections
              </p>
              <ul className="space-y-2 font-sans text-[15px]">
                {settings.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className="border-b border-transparent pb-0.5 transition-colors hover:border-current"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 font-sans text-[13px] font-medium text-[#B9A9AC]">
                Follow
              </p>
              <ul className="space-y-2 font-sans text-[15px]">
                <li>
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-transparent pb-0.5 hover:border-current"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-transparent pb-0.5 hover:border-current"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={settings.linktreeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-transparent pb-0.5 hover:border-current"
                  >
                    Linktree
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* 4-Tile Instagram Grid */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-baseline justify-between">
              <p className="font-sans text-[13px] font-medium text-[#B9A9AC]">
                {settings.instagramHandle}
              </p>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="border-b border-current pb-0.5 font-sans text-[13px] hover:border-b-2"
              >
                Open Instagram
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {settings.instagramTiles.map((tile) => (
                <a
                  key={tile.id}
                  href={tile.href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Open"
                  className="group relative aspect-square overflow-hidden rounded-[2px] border border-[rgba(242,237,234,0.14)]"
                >
                  <ImageSlot
                    media={tile.media}
                    showCaptionOverlay={false}
                    className="h-full w-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 border-t border-[rgba(242,237,234,0.14)] bg-[#3B0A15]/95 p-2">
                    <p className="font-sans text-[12px] font-medium text-[#F2EDEA]">
                      {tile.edition}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright (Admin hidden until Phase 2) */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 font-sans text-[13px] text-[#B9A9AC]">
          <p>
            © {new Date().getFullYear()} {settings.brandName}. Since {settings.foundedYear}.
          </p>
          <p>{settings.headquarters}</p>
        </div>
      </div>

      {/* Edge-to-Edge Measured Wordmark via SVG textLength */}
      <div className="group w-full overflow-hidden border-t border-[rgba(242,237,234,0.14)] px-3 pb-4 pt-6 sm:px-8">
        <svg
          viewBox="0 0 1320 148"
          className="w-full"
          role="img"
          aria-label="Griffin Ventures"
        >
          <text
            x="0"
            y="120"
            textLength="1320"
            lengthAdjust="spacingAndGlyphs"
            className="font-display font-medium fill-[#F2EDEA] opacity-30 transition-opacity duration-700 group-hover:opacity-75"
            style={{ fontSize: "128px", letterSpacing: "-0.02em" }}
          >
            GRIFFIN VENTURES
          </text>
        </svg>
      </div>
    </footer>
  );
}
