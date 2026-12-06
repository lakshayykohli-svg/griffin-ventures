import React from "react";
import Link from "next/link";
import { getConferences, getMetrics, getPartners, getSecretariat } from "@/lib/cmsService";

export default async function AdminPlaceholderPage() {
  const [conferences, metrics, partners, secretariat] = await Promise.all([
    getConferences(),
    getMetrics(),
    getPartners(),
    getSecretariat(),
  ]);

  return (
    <div className="min-h-screen bg-[#F2EDEA] px-5 py-16 text-[#1C1214] sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link href="/" className="border-b border-current pb-0.5 font-sans text-[15px]">
          Back to site
        </Link>
        <h1 className="font-display text-4xl font-medium">
          CMS Phase 2 Staging Summary
        </h1>
        <p className="font-editorial-body max-w-[60ch]">
          Static export is active for Phase 1. Deploying Phase 2 authentication and inline editing requires a server host such as Vercel.
        </p>
        <ul className="divide-y divide-[rgba(28,18,20,0.14)] border-y border-[rgba(28,18,20,0.14)] font-sans text-[15px]">
          <li className="flex justify-between py-3">
            <span>Conferences</span>
            <span>{conferences.length}</span>
          </li>
          <li className="flex justify-between py-3">
            <span>Metrics</span>
            <span>{metrics.length}</span>
          </li>
          <li className="flex justify-between py-3">
            <span>Partners</span>
            <span>{partners.length}</span>
          </li>
          <li className="flex justify-between py-3">
            <span>Secretariat entries</span>
            <span>{secretariat.length}</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
