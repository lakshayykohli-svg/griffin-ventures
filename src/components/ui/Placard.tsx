"use client";

import React from "react";
import type { Conference } from "@/types/cms";
import { getConferenceStatus } from "@/lib/dates";

interface PlacardProps {
  conference: Conference;
  raised: boolean;
  onSelect: (triggerEl: HTMLButtonElement) => void;
}

/**
 * The site's single signature visual motif:
 * 3:4 conference placard with 6px top radius, oversized Newsreader code,
 * full name/venue in middle, and solid crimson base band with date and scale.
 */
export function Placard({ conference, raised, onSelect }: PlacardProps) {
  const status = getConferenceStatus(conference.startDate, conference.endDate);
  const isDev = process.env.NODE_ENV === "development";

  return (
    <div className="flex flex-col">
      <button
        type="button"
        data-cursor="Open"
        onClick={(e) => onSelect(e.currentTarget)}
        aria-expanded={raised}
        style={{
          transform: raised ? "translate3d(0, -14px, 0)" : "translate3d(0, 0, 0)",
        }}
        className="flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-t-[6px] rounded-b-none border border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] text-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      >
        {/* Top Zone: Oversized Code + Status */}
        <div className="flex items-start justify-between gap-2 px-6 pt-6">
          <span className="font-display text-[clamp(2.35rem,3.6vw,3.4rem)] font-medium leading-[0.95] text-[#1C1214]">
            {conference.code}
          </span>
          <div className="flex flex-col items-end gap-1">
            <span className="font-sans text-[12px] font-medium capitalize text-[#6B5F62]">
              {status}
            </span>
            {isDev && conference.seed && (
              <span className="border border-[rgba(28,18,20,0.18)] px-1.5 py-0.5 font-sans text-[10px] text-[#6B5F62]">
                Seed
              </span>
            )}
          </div>
        </div>

        {/* Middle Zone: Conference Name, Edition & Venue */}
        <div className="px-6 py-4">
          <h3 className="font-display text-2xl font-medium leading-tight text-[#1C1214]">
            {conference.name}
          </h3>
          <p className="mt-1 font-sans text-[14px] font-medium text-[#1C1214]">
            {conference.edition}
          </p>
          <p className="mt-2 font-sans text-[13px] leading-snug text-[#6B5F62]">
            {conference.venue}
          </p>
          {conference.prizePool && (
            <p className="mt-3 inline-block rounded-[2px] bg-[#3B0A15] px-2.5 py-1 font-sans text-[12px] font-medium text-[#B8975A]">
              {conference.prizePool}
            </p>
          )}
        </div>

        {/* Bottom Crimson Base Band: Date & Delegate Count (chalk on crimson passes AA) */}
        <div className="border-t border-[#BD1225] bg-[#BD1225] px-6 py-4 text-[#F2EDEA]">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-lg font-medium">
              {conference.dateDisplay}
            </span>
            <span className="font-sans text-[13px]">
              {conference.delegateCount}
            </span>
          </div>
        </div>
      </button>

      {/* Mono Committee Codes tucked cleanly beneath the placard */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {conference.committees.slice(0, 5).map((comm) => (
          <span
            key={comm.id}
            className="rounded-[2px] border border-[rgba(28,18,20,0.14)] bg-[#E6D4D5]/45 px-2 py-0.5 font-mono text-[11px] text-[#1C1214]"
          >
            {comm.code}
          </span>
        ))}
        {conference.committees.length > 5 && (
          <span className="rounded-[2px] border border-[rgba(28,18,20,0.14)] px-2 py-0.5 font-mono text-[11px] text-[#6B5F62]">
            +{conference.committees.length - 5}
          </span>
        )}
      </div>
    </div>
  );
}
