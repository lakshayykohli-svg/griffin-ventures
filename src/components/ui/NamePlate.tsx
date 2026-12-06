"use client";

import React from "react";
import type { TeamMember } from "@/types/cms";
import { ImageSlot } from "@/components/ui/ImageSlot";

interface NamePlateProps {
  member: TeamMember;
  onSelect: (btnEl: HTMLButtonElement) => void;
}

/**
 * Horizontal sibling to the conference placard:
 * Portrait above (monochrome until hover/focus, full color on touch),
 * small role label, large Newsreader name.
 */
export function NamePlate({ member, onSelect }: NamePlateProps) {
  return (
    <button
      type="button"
      data-cursor="Open"
      onClick={(e) => onSelect(e.currentTarget)}
      className="group flex w-[280px] shrink-0 flex-col border border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] text-left transition-colors duration-200 hover:border-[#BD1225] sm:w-[310px]"
    >
      <div className="aspect-[4/5] w-full overflow-hidden border-b border-[rgba(28,18,20,0.14)]">
        <ImageSlot
          media={member.media}
          monochromeOnRest
          cursorLabel="Open"
          className="h-full w-full"
        />
      </div>

      <div className="w-full p-5">
        <p className="font-sans text-[13px] text-[#6B5F62]">{member.role}</p>
        <h3 className="font-display mt-1 text-2xl font-medium leading-tight text-[#1C1214]">
          {member.name}
        </h3>
      </div>
    </button>
  );
}
