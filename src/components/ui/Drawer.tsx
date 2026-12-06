"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Conference } from "@/types/cms";
import { getConferenceStatus } from "@/lib/dates";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { PrimaryButton, SecondaryLink } from "@/components/ui/Button";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

interface DrawerProps {
  conference: Conference | null;
  onClose: () => void;
  onRegister: (conference: Conference) => void;
}

/**
 * 560px desktop slide-over conference drawer (full-screen mobile).
 * Traps keyboard focus and closes cleanly on Escape.
 */
export function Drawer({ conference, onClose, onRegister }: DrawerProps) {
  const { stopScroll, startScroll } = useSmoothScroll();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (conference) {
      stopScroll();
      window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 30);
    } else {
      startScroll();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (!conference) return;
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
  }, [conference, onClose, stopScroll, startScroll]);

  return (
    <AnimatePresence>
      {conference && (
        <div
          className="fixed inset-0 z-[85] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`${conference.name} details`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1C1214]/70"
          />

          <motion.div
            ref={panelRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full flex-col overflow-y-auto border-l border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] text-[#1C1214] sm:w-[560px]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(28,18,20,0.14)] p-6">
              <div>
                <p className="font-sans text-[13px] text-[#6B5F62]">
                  {conference.edition}, {conference.region} (
                  {getConferenceStatus(conference.startDate, conference.endDate)})
                </p>
                <h2 className="font-display mt-1 text-3xl font-medium leading-tight">
                  {conference.name}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close conference panel"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(28,18,20,0.14)] text-[#1C1214] transition-colors hover:border-[#BD1225] hover:bg-[#BD1225] hover:text-[#F2EDEA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-8 p-6">
              {/* Key Facts Grid */}
              <dl className="grid grid-cols-2 gap-4 border-b border-[rgba(28,18,20,0.14)] pb-6 font-sans text-[14px]">
                <div>
                  <dt className="text-[#6B5F62]">Date</dt>
                  <dd className="mt-0.5 font-medium">{conference.dateDisplay}</dd>
                </div>
                <div>
                  <dt className="text-[#6B5F62]">Venue</dt>
                  <dd className="mt-0.5 font-medium">{conference.venue}</dd>
                </div>
                <div>
                  <dt className="text-[#6B5F62]">Delegation scale</dt>
                  <dd className="mt-0.5 font-medium">{conference.delegateCount}</dd>
                </div>
                {conference.feeDisplay && (
                  <div>
                    <dt className="text-[#6B5F62]">Fee</dt>
                    <dd className="mt-0.5 font-medium">{conference.feeDisplay}</dd>
                  </div>
                )}
                {conference.prizePool && (
                  <div className="col-span-2">
                    <dt className="text-[#6B5F62]">Awards</dt>
                    <dd className="mt-0.5 font-medium text-[#B8975A]">
                      {conference.prizePool}
                    </dd>
                  </div>
                )}
              </dl>

              {/* Overview */}
              <p className="font-editorial-body text-[#1C1214]">
                {conference.summary}
              </p>

              {/* Photo Strip */}
              {conference.gallery.length > 0 && (
                <div className="grid grid-cols-1 gap-3">
                  {conference.gallery.map((media, idx) => (
                    <div key={idx} className="aspect-[16/10] w-full">
                      <ImageSlot media={media} className="h-full w-full" />
                    </div>
                  ))}
                </div>
              )}

              {/* Committees */}
              <div>
                <h3 className="font-display text-2xl font-medium">
                  Committees ({conference.committees.length})
                </h3>
                <div className="mt-4 divide-y divide-[rgba(28,18,20,0.14)] border-y border-[rgba(28,18,20,0.14)]">
                  {conference.committees.map((c) => (
                    <div key={c.id} className="py-3.5">
                      <div className="flex items-baseline gap-2.5">
                        <span className="rounded-[2px] bg-[#E6D4D5] px-2 py-0.5 font-mono text-[11px] text-[#1C1214]">
                          {c.code}
                        </span>
                        <span className="font-sans text-[15px] font-medium">
                          {c.name}
                        </span>
                      </div>
                      <p className="mt-1 font-sans text-[13px] text-[#6B5F62]">
                        {c.oneLineDescription}
                      </p>
                      {c.awardNote && (
                        <p className="mt-1 font-sans text-[13px] font-medium text-[#B8975A]">
                          {c.awardNote}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Executive Board Highlights */}
              <div>
                <h3 className="font-display text-2xl font-medium">
                  Executive Board
                </h3>
                <div className="mt-3 space-y-2">
                  {conference.executiveBoard.map((eb, idx) => (
                    <div
                      key={idx}
                      className="border border-[rgba(28,18,20,0.14)] bg-[#E6D4D5]/30 p-3.5"
                    >
                      <p className="font-sans text-[13px] font-semibold">
                        {eb.role}: {eb.committee}
                      </p>
                      <p className="mt-0.5 font-sans text-[13px] text-[#6B5F62]">
                        {eb.credential}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Bottom Bar */}
            <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] px-6 py-4">
              <div className="flex items-center gap-5">
                <Link
                  href={`/conferences/${conference.slug}`}
                  onClick={onClose}
                  className="border-b border-current pb-0.5 font-sans text-[14px] font-medium hover:border-b-2"
                >
                  Open full page
                </Link>
                {conference.brochureUrl && (
                  <SecondaryLink href={conference.brochureUrl} surface="paper">
                    Download brochure
                  </SecondaryLink>
                )}
              </div>

              <PrimaryButton
                surface="paper"
                onClick={() => onRegister(conference)}
              >
                {conference.registrationOpen
                  ? `Register for ${conference.code}`
                  : "Request a proposal"}
              </PrimaryButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
