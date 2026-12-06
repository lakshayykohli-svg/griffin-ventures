import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getConference, getConferences } from "@/lib/cmsService";
import { getConferenceStatus } from "@/lib/dates";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { PrimaryButton, SecondaryLink } from "@/components/ui/Button";

export const dynamicParams = false;

export async function generateStaticParams() {
  const conferences = await getConferences();
  return conferences.map((conf) => ({ slug: conf.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const conference = await getConference(slug);
  if (!conference) {
    return { title: "Conference | Griffin Ventures" };
  }
  return {
    title: `${conference.name}, ${conference.edition} | Griffin Ventures`,
    description: conference.summary,
    openGraph: {
      title: `${conference.name}, ${conference.edition}`,
      description: conference.summary,
      type: "website",
    },
  };
}

export default async function ConferenceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const conference = await getConference(slug);

  if (!conference) {
    notFound();
  }

  const computedStatus = getConferenceStatus(conference.startDate, conference.endDate);

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${conference.name}, ${conference.edition}`,
    startDate: conference.startDate,
    endDate: conference.endDate,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: conference.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: conference.city,
        addressCountry: "IN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "Griffin Ventures",
      url: "https://lakshayykohli-svg.github.io/griffin-ventures/",
    },
    description: conference.summary,
  };

  return (
    <div className="min-h-screen bg-[#F2EDEA] text-[#1C1214]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />

      <header className="border-b border-[rgba(28,18,20,0.14)] px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between">
          <Link
            href="/"
            className="border-b border-current pb-0.5 font-sans text-[15px] font-medium hover:border-b-2"
          >
            Back to Griffin Ventures
          </Link>
          <span className="font-mono text-[13px] uppercase text-[#6B5F62]">
            {conference.code}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
        <p className="font-sans text-[14px] text-[#6B5F62]">
          {conference.edition}, {conference.region} ({computedStatus})
        </p>
        <h1 className="font-display mt-2 text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-none">
          {conference.name}
        </h1>
        <p className="font-editorial-body mt-5 max-w-[62ch] text-[#1C1214]">
          {conference.summary}
        </p>

        <dl className="mt-8 grid grid-cols-1 gap-6 border-y border-[rgba(28,18,20,0.14)] py-6 font-sans text-[15px] sm:grid-cols-4">
          <div>
            <dt className="text-[13px] text-[#6B5F62]">Date</dt>
            <dd className="mt-1 font-medium">{conference.dateDisplay}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-[#6B5F62]">Venue</dt>
            <dd className="mt-1 font-medium">{conference.venue}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-[#6B5F62]">Scale</dt>
            <dd className="mt-1 font-medium">{conference.delegateCount}</dd>
          </div>
          {conference.prizePool ? (
            <div>
              <dt className="text-[13px] text-[#6B5F62]">Awards</dt>
              <dd className="mt-1 font-medium text-[#B8975A]">
                {conference.prizePool}
              </dd>
            </div>
          ) : (
            conference.feeDisplay && (
              <div>
                <dt className="text-[13px] text-[#6B5F62]">Fee</dt>
                <dd className="mt-1 font-medium">{conference.feeDisplay}</dd>
              </div>
            )
          )}
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <PrimaryButton surface="paper" href="/#enquiry">
            {conference.registrationOpen
              ? `Register for ${conference.code}`
              : "Request a proposal"}
          </PrimaryButton>
          {conference.brochureUrl && (
            <SecondaryLink href={conference.brochureUrl} surface="paper">
              Download brochure
            </SecondaryLink>
          )}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-medium">
              Committees ({conference.committees.length})
            </h2>
            <div className="mt-5 divide-y divide-[rgba(28,18,20,0.14)] border-y border-[rgba(28,18,20,0.14)]">
              {conference.committees.map((c) => (
                <div key={c.id} className="py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="rounded-[2px] bg-[#E6D4D5] px-2 py-0.5 font-mono text-[12px] text-[#1C1214]">
                      {c.code}
                    </span>
                    <h3 className="font-sans text-[16px] font-semibold text-[#1C1214]">
                      {c.name}
                    </h3>
                  </div>
                  <p className="mt-1.5 font-sans text-[14px] text-[#6B5F62]">
                    {c.oneLineDescription}
                  </p>
                  {c.awardNote && (
                    <p className="mt-1.5 font-sans text-[13px] font-medium text-[#B8975A]">
                      {c.awardNote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {conference.gallery[0] && (
              <div className="aspect-[4/3]">
                <ImageSlot media={conference.gallery[0]} className="h-full w-full" />
              </div>
            )}

            <div className="border border-[rgba(28,18,20,0.14)] bg-[#E6D4D5]/30 p-6">
              <h2 className="font-display text-2xl font-medium">
                Executive Board
              </h2>
              <div className="mt-4 space-y-3">
                {conference.executiveBoard.map((eb, idx) => (
                  <div key={idx}>
                    <p className="font-sans text-[14px] font-semibold">
                      {eb.role}: {eb.committee}
                    </p>
                    <p className="font-sans text-[14px] text-[#6B5F62]">
                      {eb.credential}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
