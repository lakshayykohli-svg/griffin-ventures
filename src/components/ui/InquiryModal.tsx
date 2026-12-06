"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { InquiryFormCard } from "@/components/ui/InquiryFormCard";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

interface InquiryModalProps {
  open: boolean;
  mode: "host" | "delegate";
  preselectedConference?: string;
  onClose: () => void;
}

export function InquiryModal({
  open,
  mode,
  preselectedConference,
  onClose,
}: InquiryModalProps) {
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    if (open) {
      stopScroll();
    } else {
      startScroll();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      startScroll();
    };
  }, [open, onClose, stopScroll, startScroll]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center overflow-y-auto p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Griffin Ventures Partnership & Registration Inquiry"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 my-auto w-full max-w-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close inquiry modal"
              className="absolute -top-3 right-2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#09090B] text-[#F5F4F0] shadow-lg transition-colors hover:border-[#BD1225] hover:bg-[#BD1225]"
            >
              <X className="h-4 w-4" />
            </button>

            <InquiryFormCard
              initialMode={mode}
              preselectedConference={preselectedConference}
              onSuccessClose={onClose}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
