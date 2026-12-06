"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { SiteSettings } from "@/types/cms";
import { GriffinCrest } from "@/components/ui/GriffinCrest";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { MagneticButton } from "@/components/motion/MagneticButton";

interface NavbarProps {
  settings: SiteSettings;
  onOpenInquiry: (mode?: "host" | "delegate") => void;
}

export function Navbar({ settings, onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [overLightSurface, setOverLightSurface] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollTo, stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Detect whether navbar center sits over a light ivory section
      const lightSections = document.querySelectorAll<HTMLElement>('[data-surface="light"]');
      let isOverLight = false;
      const probeY = 48;

      lightSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          isOverLight = true;
        }
      });

      setOverLightSurface(isOverLight);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      stopScroll();
    } else {
      startScroll();
    }
  }, [mobileMenuOpen, stopScroll, startScroll]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith("#")) {
      scrollTo(href);
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5">
        <nav
          aria-label="Primary navigation"
          className={`flex w-full max-w-6xl items-center justify-between rounded-full border px-3.5 py-2 transition-all duration-500 backdrop-blur-xl sm:px-5 ${
            overLightSurface
              ? "border-[#111113]/12 bg-[#F7F5F0]/88 text-[#111113] shadow-[0_14px_38px_-14px_rgba(17,17,19,0.18)]"
              : scrolled
                ? "border-white/12 bg-[#09090B]/82 text-[#F5F4F0] shadow-[0_18px_42px_-12px_rgba(0,0,0,0.65)]"
                : "border-white/10 bg-[#09090B]/48 text-[#F5F4F0]"
          }`}
        >
          {/* Left: Brand Crest & Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#hero");
            }}
            className="group flex items-center gap-2.5 pr-2"
            data-cursor="HOME"
          >
            <GriffinCrest
              size={34}
              className="shrink-0 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-base font-semibold tracking-[0.12em] uppercase sm:text-lg">
                Griffin Ventures
              </span>
              <span
                className={`font-mono text-[9px] tracking-[0.22em] uppercase ${
                  overLightSurface ? "text-[#111113]/60" : "text-[#C9B38C]"
                }`}
              >
                New Delhi • Est. 2023
              </span>
            </div>
          </a>

          {/* Center: Editorial Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {settings.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`group relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                  overLightSurface
                    ? "text-[#111113]/75 hover:text-[#BD1225]"
                    : "text-[#F5F4F0]/75 hover:text-[#F5F4F0]"
                }`}
              >
                <span>{link.label}</span>
                <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[#BD1225] transition-all duration-300 group-hover:w-4" />
              </a>
            ))}
          </div>

          {/* Right: CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <MagneticButton
                variant="crimson"
                cursorLabel="INQUIRE"
                onClick={() => onOpenInquiry("host")}
                className="!px-4 !py-2 !text-xs uppercase tracking-[0.12em]"
              >
                <span>{settings.primaryCtaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors lg:hidden ${
                overLightSurface
                  ? "border-[#111113]/15 text-[#111113] hover:bg-[#111113]/5"
                  : "border-white/15 text-[#F5F4F0] hover:bg-white/10"
              }`}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Editorial Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#09090B]/98 px-6 pb-8 pt-24 text-[#F5F4F0] backdrop-blur-2xl lg:hidden"
          >
            <div className="grain-overlay pointer-events-none absolute inset-0 opacity-60" />

            <div className="relative z-10 flex flex-col gap-3">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#C9B38C] uppercase">
                Navigation Directory
              </p>
              <div className="mt-2 flex flex-col divide-y divide-white/10 border-y border-white/10">
                {settings.navLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.06 * idx, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center justify-between py-4 font-display text-3xl tracking-wide text-[#F5F4F0] active:text-[#BD1225]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#8C8C94]">0{idx + 1}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="relative z-10 space-y-5">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenInquiry("host");
                  }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#BD1225] px-4 py-3.5 text-xs font-semibold tracking-wide text-[#F5F4F0]"
                >
                  <span>Host a MUN</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenInquiry("delegate");
                  }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-4 py-3.5 text-xs font-medium tracking-wide text-[#F5F4F0]"
                >
                  <span>Register</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.16em] text-[#8C8C94] uppercase">
                <span>{settings.registrationLabel}</span>
                <span className="text-[#C9B38C]">{settings.instagramHandle}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
