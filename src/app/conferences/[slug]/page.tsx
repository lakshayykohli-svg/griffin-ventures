import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, Calendar, MapPin, ShieldCheck, Users } from "lucide-react";
import { getConferenceBySlug, getConferences } from "@/lib/cmsService";
import { GriffinCrest } from "@/components/ui/GriffinCrest";

export const dynamicParams = false;

export async function generateStaticParams() {
  const conferences = await getConferences();
  return conferences.map((conf) => ({ slug: conf.slug }));
}

export default async function ConferenceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const conference = await getConferenceBySlug(slug);

  if (!conference) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F4F0]">
      {/* Minimal Top Bar */}
      <header className="border-b border-white/10 bg-[#09090B]/90 px-5 py-4 backdrop-blur-xl sm:px-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#C9B38C] uppercase transition-colors hover:text-[#F5F4F0]"
          >
            <ArrowLeft className="h-4 w-4 text-[#BD1225]" />
            <span>Back to Flagship Site</span>
          </Link>
          <div className="flex items-center gap-2.5">
            <GriffinCrest size={28} />
            <span className="font-display text-base tracking-wider uppercase">
              Griffin Ventures
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-14 sm:px-10 sm:py-20">
        {/* Hero Banner */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#D4AF37]/40 bg-[#BD1225] px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase">
                {conference.edition}
              </span>
              <span className="rounded-full border border-white/15 bg-[#121216] px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
                {conference.region} • {conference.status}
              </span>
            </div>

            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              {conference.name}
            </h1>
            <p className="mt-3 font-display text-2xl italic text-[#D4AF37]">
              &ldquo;{conference.tagline}&rdquo;
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#8C8C94] sm:text-base">
              {conference.summary}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-[#121216] p-5 sm:grid-cols-3">
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#8C8C94] uppercase">
                  <MapPin className="h-3.5 w-3.5 text-[#BD1225]" /> Venue
                </p>
                <p className="mt-1 text-sm font-medium">{conference.venue}</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#8C8C94] uppercase">
                  <Calendar className="h-3.5 w-3.5 text-[#BD1225]" /> Schedule
                </p>
                <p className="mt-1 text-sm font-medium">{conference.dateLabel}</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#8C8C94] uppercase">
                  <Users className="h-3.5 w-3.5 text-[#D4AF37]" /> Scale
                </p>
                <p className="mt-1 text-sm font-medium">
                  {conference.delegateCount}
                  {conference.prizePool ? ` • ${conference.prizePool}` : ""}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#121216]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={conference.imageUrl}
                  alt={conference.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
                <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
                  <ShieldCheck className="h-4 w-4 text-[#BD1225]" />
                  Official Edition Dossier
                </span>
                <Link
                  href="/#partner"
                  className="rounded-full bg-[#BD1225] px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-[#F5F4F0] uppercase hover:bg-[#D9162B]"
                >
                  {conference.registrationCtaLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Committees Table */}
        <section className="mt-16 border-t border-white/10 pt-12">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#BD1225] uppercase">
            Chamber Matrix
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium">
            Committees &amp; Agendas
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {conference.committees.map((comm) => (
              <div
                key={comm.id}
                className="rounded-2xl border border-white/10 bg-[#121216] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#BD1225]/20 px-2.5 py-1 font-mono text-xs font-semibold text-[#E01E37]">
                    {comm.acronym}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#C9B38C] uppercase">
                    {comm.mode} • {comm.difficulty}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-medium text-[#F5F4F0]">
                  {comm.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8C8C94]">
                  {comm.agenda}
                </p>
                {comm.awardPool && (
                  <p className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-[#D4AF37]">
                    <Award className="h-3.5 w-3.5" />
                    <span>{comm.awardPool}</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
