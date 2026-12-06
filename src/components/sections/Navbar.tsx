"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { SiteSettings } from "@/types/cms";
import { GriffinCrest } from "@/components/ui/GriffinCrest";
import { PrimaryButton } from "@/components/ui/Button";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

interface NavbarProps {
  settings: SiteSettings;
  onOpenInquiry: (mode?: "host" | "delegate") => void;
}

export function Navbar({ settings, onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastYRef = useRef(0);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { scrollTo, stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      if (y > 140 && y > lastYRef.current + 6) {
        setHidden(true);
      } else if (y < lastYRef.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastYRef.current = y;

      // Active section tracking
      let current = "";
      for (const link of settings.navLinks) {
        const el = document.querySelector<HTMLElement>(link.href);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            current = link.href;
          }
        }
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [settings.navLinks]);

  useEffect(() => {
    if (mobileOpen) {
      stopScroll();
      closeBtnRef.current?.focus();
    } else {
      startScroll();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      startScroll();
    };
  }, [mobileOpen, stopScroll, startScroll]);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header
        data-surface={scrolled ? "paper" : "dark"}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:translate-y-0 ${
          hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled
            ? "border-b border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] text-[#1C1214]"
            : "border-b border-[rgba(242,237,234,0.14)] bg-transparent text-[#F2EDEA]"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-3.5 sm:px-8"
        >
          {/* Left: Crest & Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#hero");
            }}
            className="flex items-center gap-3"
          >
            <GriffinCrest size={30} />
            <span className="font-sans text-[15px] font-semibold tracking-tight">
              {settings.brandName}
            </span>
          </a>

          {/* Center: Links */}
          <div className="hidden items-center gap-7 lg:flex">
            {settings.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.href);
                  }}
                  className={`border-b pb-0.5 font-sans text-[15px] transition-colors duration-200 ${
                    isActive
                      ? "border-[#BD1225] font-medium"
                      : "border-transparent hover:border-current"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right: Primary Pill + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <PrimaryButton
                surface={scrolled ? "paper" : "wine"}
                onClick={() => onOpenInquiry("host")}
                className="px-5 py-2 text-[14px]"
              >
                {settings.primaryCtaLabel}
              </PrimaryButton>
            </div>

            <button
              ref={menuBtnRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-current/25 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            data-surface="dark"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#3B0A15] px-6 pb-8 pt-6 text-[#F2EDEA] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[rgba(242,237,234,0.14)] pb-4">
              <div className="flex items-center gap-3">
                <GriffinCrest size={30} />
                <span className="font-sans text-[15px] font-semibold">
                  {settings.brandName}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileOpen(false);
                  menuBtnRef.current?.focus();
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(242,237,234,0.25)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-auto flex flex-col divide-y divide-[rgba(242,237,234,0.14)] border-y border-[rgba(242,237,234,0.14)]">
              {settings.navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.href);
                  }}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.05 * idx,
                    duration: 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="py-4 font-display text-3xl text-[#F2EDEA]"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="space-y-4">
              <PrimaryButton
                surface="wine"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry("host");
                }}
                className="w-full justify-center py-3.5"
              >
                {settings.primaryCtaLabel}
              </PrimaryButton>
              <p className="font-sans text-[13px] text-[#B9A9AC]">
                {settings.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
