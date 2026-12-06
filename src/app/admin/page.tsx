import React from "react";
import Link from "next/link";
import { ArrowLeft, Database, Layers, Lock, ShieldCheck } from "lucide-react";
import {
  getConferences,
  getGalleryItems,
  getMetrics,
  getPartnerSchools,
  getSecretariat,
  getTestimonials,
} from "@/lib/cmsService";
import { GriffinCrest } from "@/components/ui/GriffinCrest";

export default async function AdminPortalPreviewPage() {
  const [conferences, metrics, partners, secretariat, gallery, testimonials] =
    await Promise.all([
      getConferences(),
      getMetrics(),
      getPartnerSchools(),
      getSecretariat(),
      getGalleryItems(),
      getTestimonials(),
    ]);

  const collections = [
    { name: "Conferences & Editions", count: conferences.length, file: "/src/data/conferences.ts" },
    { name: "Impact Metrics", count: metrics.length, file: "/src/data/site.ts" },
    { name: "Partner Schools & Circuits", count: partners.length, file: "/src/data/site.ts" },
    { name: "Core Secretariat", count: secretariat.length, file: "/src/data/team.ts" },
    { name: "Editorial Gallery", count: gallery.length, file: "/src/data/community.ts" },
    { name: "Testimonials", count: testimonials.length, file: "/src/data/community.ts" },
  ];

  return (
    <div className="min-h-screen bg-[#09090B] px-5 py-12 text-[#F5F4F0] sm:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <GriffinCrest size={40} />
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
                Phase 2 Ready Architecture
              </p>
              <h1 className="font-display text-2xl font-semibold sm:text-3xl">
                Griffin Ventures CMS Portal
              </h1>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121216] px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#F5F4F0] uppercase hover:border-[#BD1225]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#BD1225]" />
            <span>Return to Live Site</span>
          </Link>
        </div>

        <div className="mt-8 rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#4A040E]/45 to-[#121216] p-7">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#BD1225]/25">
              <Lock className="h-5 w-5 text-[#D4AF37]" />
            </div>
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
                Phase 1 Verification Status • Turnkey Decoupled Data Layer
              </span>
              <h2 className="mt-1 font-display text-2xl font-medium">
                Zero UI Refactoring Required for Phase 2 Database Integration
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#F5F4F0]/80">
                All components consume strongly typed schemas from{" "}
                <code className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-xs text-[#D4AF37]">
                  /src/types/cms.ts
                </code>{" "}
                via async repository adapters in{" "}
                <code className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-xs text-[#D4AF37]">
                  /src/lib/cmsService.ts
                </code>
                . In Phase 2, connecting authentication + Prisma/Supabase mutations activates full inline CRUD from this route.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((col) => (
            <div
              key={col.name}
              className="rounded-2xl border border-white/10 bg-[#121216] p-5"
            >
              <div className="flex items-center justify-between">
                <Database className="h-4 w-4 text-[#BD1225]" />
                <span className="rounded-full border border-white/10 bg-[#09090B] px-2.5 py-0.5 font-mono text-[10px] text-[#C9B38C] tabular-nums">
                  {col.count} Records
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">
                {col.name}
              </h3>
              <p className="mt-1 font-mono text-[11px] text-[#8C8C94]">
                Seed: {col.file}
              </p>
              <div className="mt-4 flex items-center gap-1.5 font-mono text-[10px] text-[#D4AF37] uppercase">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Schema Active</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#121216] px-5 py-4 font-mono text-xs text-[#8C8C94]">
          <Layers className="h-4 w-4 shrink-0 text-[#BD1225]" />
          <span>
            Ready for Supabase / PostgreSQL / NextAuth Role-Based Admin Gate in Phase 2.
          </span>
        </div>
      </div>
    </div>
  );
}
