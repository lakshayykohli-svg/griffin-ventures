"use client";

import React, { useMemo, useRef, useState } from "react";
import type { Conference } from "@/types/cms";
import { getConferenceStatus } from "@/lib/dates";
import { Chip } from "@/components/ui/Chip";
import { Placard } from "@/components/ui/Placard";
import { Drawer } from "@/components/ui/Drawer";

interface ConferencesSectionProps {
  conferences: Conference[];
  onRegisterInterest: (conference: Conference) => void;
}

const FILTERS = ["All", "Upcoming", "Delhi NCR", "Siliguri", "GD Goenka"] as const;

export function ConferencesSection({
  conferences,
  onRegisterInterest,
}: ConferencesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selectedConference, setSelectedConference] = useState<Conference | null>(
    null
  );
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

  const visible = useMemo(() => {
    if (activeFilter === "All") return conferences;
    if (activeFilter === "Upcoming") {
      return conferences.filter(
        (c) => getConferenceStatus(c.startDate, c.endDate) === "upcoming"
      );
    }
    return conferences.filter((c) => c.region === activeFilter);
  }, [activeFilter, conferences]);

  const featuredWeekend =
    conferences.find((c) => c.weekendSchedule && c.weekendSchedule.length > 0)
      ?.weekendSchedule ?? [];

  const handleOpen = (conf: Conference, btnEl: HTMLButtonElement) => {
    triggerBtnRef.current = btnEl;
    setSelectedConference(conf);
  };

  const handleClose = () => {
    setSelectedConference(null);
    window.setTimeout(() => {
      triggerBtnRef.current?.focus();
    }, 30);
  };

  return (
    <section
      id="conferences"
      data-surface="paper"
      className="section-pad border-b border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] px-5 text-[#1C1214] sm:px-8"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.0]">
              Conferences
            </h2>
            <p className="font-editorial-body mt-3 max-w-[54ch] text-[#6B5F62]">
              Select any conference placard to inspect committees, venues, and awards.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter conferences"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => (
              <Chip
                key={filter}
                active={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </Chip>
            ))}
          </div>
        </div>

        {/* Placards Grid */}
        {visible.length === 0 ? (
          <div className="border border-[rgba(28,18,20,0.14)] p-8">
            <p className="font-editorial-body">
              No editions match that filter right now. Select All above to view every edition.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((conf) => (
              <Placard
                key={conf.id}
                conference={conf}
                raised={selectedConference?.id === conf.id}
                onSelect={(btn) => handleOpen(conf, btn)}
              />
            ))}
          </div>
        )}

        {/* Dense Table-Like Schedule Board for Student Delegates */}
        {featuredWeekend.length > 0 && (
          <div className="mt-20 border-t border-[rgba(28,18,20,0.14)] pt-12">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight">
                What a conference weekend looks like
              </h3>
              <span className="font-sans text-[14px] text-[#6B5F62]">
                Two days, structured from roll call to awards
              </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[rgba(28,18,20,0.14)] border border-[rgba(28,18,20,0.14)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              {featuredWeekend.map((dayBlock) => (
                <div key={dayBlock.day} className="p-6 sm:p-8">
                  <p className="font-display text-2xl font-medium text-[#1C1214]">
                    {dayBlock.day}
                  </p>
                  <ul className="mt-4 divide-y divide-[rgba(28,18,20,0.14)] border-t border-[rgba(28,18,20,0.14)]">
                    {dayBlock.items.map((item) => (
                      <li
                        key={item}
                        className="py-3 font-sans text-[15px] text-[#1C1214]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Drawer
        conference={selectedConference}
        onClose={handleClose}
        onRegister={(conf) => {
          handleClose();
          onRegisterInterest(conf);
        }}
      />
    </section>
  );
}
