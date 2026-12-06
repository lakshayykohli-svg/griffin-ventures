"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, Phone, Shield } from "lucide-react";
import type { SiteSettings } from "@/types/cms";
import { GriffinCrest } from "@/components/ui/GriffinCrest";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#09090B] pt-20 text-[#F5F4F0]">
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-10">
        {/* Top Architectural Grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 lg:grid-cols-12">
          {/* Brand Summary & Contact */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex items-center gap-3">
              <GriffinCrest size={48} showTextRing />
              <div>
                <p className="font-display text-2xl font-semibold tracking-wider uppercase">
                  {settings.brandName}
                </p>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
                  &ldquo;{settings.tagline}&rdquo;
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#8C8C94]">
              {settings.registrationLabel}. Youth-led diplomatic summits, turnkey institutional school MUNs, and leadership conferences across India since {settings.sinceYear}.
            </p>

            <div className="space-y-2.5 text-xs text-[#F5F4F0]/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#BD1225]" />
                <span>{settings.headquarters}</span>
              </p>
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#D4AF37]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#BD1225]" />
                <span>{settings.email}</span>
              </a>
              <p className="flex items-center gap-2.5 font-mono text-[11px]">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#BD1225]" />
                <span>{settings.phone}</span>
              </p>
            </div>
          </div>

          {/* Quick Directory */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-3">
            <div>
              <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-[#C9B38C] uppercase">
                Circuit Map
              </p>
              <ul className="space-y-2.5 text-sm text-[#F5F4F0]/75">
                {settings.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className="transition-colors hover:text-[#BD1225]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-[#C9B38C] uppercase">
                Connect
              </p>
              <ul className="space-y-2.5 text-sm text-[#F5F4F0]/75">
                <li>
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D4AF37]"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D4AF37]"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={settings.linktreeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D4AF37]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    <span>Official Linktree</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Instagram Live-Grid Showcase (@griffin.ventures) */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Instagram className="h-4 w-4 text-[#BD1225]" />
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#F5F4F0] uppercase">
                  {settings.instagramHandle}
                </span>
              </div>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[10px] tracking-[0.16em] text-[#D4AF37] uppercase hover:underline"
              >
                Follow Feed →
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {settings.instagramPreviewTiles.map((tile) => (
                <a
                  key={tile.id}
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="INSTAGRAM"
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#121216]"
                >
                  <Image
                    src={tile.imageUrl}
                    alt={tile.caption}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <p className="font-mono text-[9px] tracking-[0.14em] text-[#D4AF37] uppercase">
                      {tile.editionTag}
                    </p>
                    <p className="line-clamp-1 text-[11px] font-medium text-[#F5F4F0]">
                      {tile.caption}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Legal Strip & Phase 2 Reserved CMS Portal Link */}
        <div className="flex flex-col items-start justify-between gap-4 py-6 font-mono text-[10px] tracking-[0.16em] text-[#8C8C94] uppercase sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Griffin Ventures • Delivering What We Promise Since &apos;23
          </p>
          <div className="flex items-center gap-5">
            <span>{settings.ratingLabel}</span>
            <Link
              href={settings.adminPortalRoute}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[#C9B38C] transition-colors hover:border-[#BD1225] hover:text-[#F5F4F0]"
            >
              <Shield className="h-3 w-3 text-[#BD1225]" />
              <span>CMS Portal (Phase 2)</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Monumental Brand Typography */}
      <div className="relative z-10 w-full overflow-hidden border-t border-white/[0.06] pt-5 pb-4 sm:pt-4 sm:pb-2">
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap text-center font-display text-[clamp(2.1rem,9.8vw,12.2rem)] font-semibold leading-[0.86] tracking-[-0.03em] text-transparent bg-clip-text bg-gradient-to-b from-[#F5F4F0]/45 via-[#E01E37]/55 to-[#121216] transition-all duration-700 hover:from-[#F5F4F0]/70 hover:via-[#E01E37]/75"
        >
          GRIFFIN VENTURES
        </p>
      </div>
    </footer>
  );
}
