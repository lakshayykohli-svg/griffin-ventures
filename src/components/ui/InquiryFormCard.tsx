"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Building2, CheckCircle2, GraduationCap, Loader2, Send } from "lucide-react";
import { submitInquiry } from "@/lib/cmsService";

interface InquiryFormCardProps {
  initialMode?: "host" | "delegate";
  preselectedConference?: string;
  onSuccessClose?: () => void;
}

export function InquiryFormCard({
  initialMode = "host",
  preselectedConference = "",
  onSuccessClose,
}: InquiryFormCardProps) {
  const [mode, setMode] = useState<"host" | "delegate">(initialMode);
  const [schoolOrCollege, setSchoolOrCollege] = useState("");
  const [city, setCity] = useState("");
  const [contactName, setContactName] = useState("");
  const [roleOrGrade, setRoleOrGrade] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [expectedDelegates, setExpectedDelegates] = useState("300 – 500 Delegates");
  const [preferredMonth, setPreferredMonth] = useState("October – November 2026");
  const [conferenceInterest, setConferenceInterest] = useState(
    preselectedConference || "The Griffin Youth Summit (Chapter 4)"
  );
  const [notes, setNotes] = useState("");

  const [error, setError] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (preselectedConference) {
      setConferenceInterest(preselectedConference);
    }
  }, [preselectedConference]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!schoolOrCollege.trim() || !contactName.trim() || !email.trim() || !phone.trim() || !city.trim()) {
      setError("Please complete all required institution, city, and contact fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid institutional or personal email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitInquiry({
        mode,
        schoolOrCollege: schoolOrCollege.trim(),
        city: city.trim(),
        contactName: contactName.trim(),
        roleOrGrade: roleOrGrade.trim() || (mode === "host" ? "MUN Coordinator" : "Delegate"),
        email: email.trim(),
        phone: phone.trim(),
        expectedDelegates: mode === "host" ? expectedDelegates : undefined,
        preferredMonth: mode === "host" ? preferredMonth : undefined,
        conferenceInterest: mode === "delegate" ? conferenceInterest : undefined,
        notes: notes.trim() || undefined,
      });

      if (res.success) {
        setSubmittedRef(res.referenceId);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-3xl border border-[#D4AF37]/35 bg-[#121216] p-8 text-center text-[#F5F4F0] sm:p-10"
      >
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#BD1225]/25">
          <CheckCircle2 className="h-7 w-7 text-[#D4AF37]" />
        </div>
        <span className="font-mono text-[11px] tracking-[0.22em] text-[#D4AF37] uppercase">
          Dossier Logged • Reference {submittedRef}
        </span>
        <h3 className="mt-2 font-display text-3xl font-semibold">
          {mode === "host" ? "Institutional Brief Received" : "Application Registered"}
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#8C8C94]">
          Thank you, <span className="text-[#F5F4F0]">{contactName}</span>. Our{" "}
          {mode === "host"
            ? "Institutional Outreach Secretariat"
            : "Delegate Affairs Desk"}{" "}
          will connect with you within 24 hours with a tailored roadmap for{" "}
          <span className="text-[#F5F4F0]">{schoolOrCollege}</span>.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setSchoolOrCollege("");
              setContactName("");
              setNotes("");
            }}
            className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] tracking-[0.14em] text-[#F5F4F0] uppercase hover:border-[#BD1225]"
          >
            Submit Another Inquiry
          </button>
          {onSuccessClose && (
            <button
              type="button"
              onClick={onSuccessClose}
              className="rounded-full bg-[#BD1225] px-5 py-2.5 font-mono text-[11px] tracking-[0.14em] text-[#F5F4F0] uppercase"
            >
              Return to Site
            </button>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/12 bg-[#121216]/95 p-4 text-[#F5F4F0] shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:p-8">
      {/* Dual Audience Mode Tabs */}
      <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-[#09090B] p-1 sm:mb-6 sm:gap-2 sm:p-1.5">
        <button
          type="button"
          onClick={() => {
            setMode("host");
            setError("");
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-[11px] font-medium tracking-wide transition-all sm:gap-2 sm:px-4 sm:text-xs ${
            mode === "host"
              ? "bg-[#BD1225] text-[#F5F4F0] shadow-md"
              : "text-[#8C8C94] hover:text-[#F5F4F0]"
          }`}
        >
          <Building2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Host a MUN</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("delegate");
            setError("");
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-[11px] font-medium tracking-wide transition-all sm:gap-2 sm:px-4 sm:text-xs ${
            mode === "delegate"
              ? "bg-[#BD1225] text-[#F5F4F0] shadow-md"
              : "text-[#8C8C94] hover:text-[#F5F4F0]"
          }`}
        >
          <GraduationCap className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Delegate</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
              {mode === "host" ? "School / Institution Name *" : "School / College Name *"}
            </label>
            <input
              type="text"
              value={schoolOrCollege}
              onChange={(e) => setSchoolOrCollege(e.target.value)}
              placeholder={
                mode === "host"
                  ? "e.g., GD Goenka Public School"
                  : "e.g., Shaheed Sukhdev College"
              }
              className="w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#8C8C94]/50 focus:border-[#BD1225] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
              City / Region *
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g., New Delhi / Siliguri"
              className="w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#8C8C94]/50 focus:border-[#BD1225] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
              {mode === "host" ? "Coordinator / Principal Name *" : "Applicant Full Name *"}
            </label>
            <input
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Full Name"
              className="w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#8C8C94]/50 focus:border-[#BD1225] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
              {mode === "host" ? "Designation / Role" : "Grade / Academic Year"}
            </label>
            <input
              type="text"
              value={roleOrGrade}
              onChange={(e) => setRoleOrGrade(e.target.value)}
              placeholder={
                mode === "host"
                  ? "Principal / Faculty Advisor / Head Boy"
                  : "Class XI / 2nd Year B.A."
              }
              className="w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#8C8C94]/50 focus:border-[#BD1225] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
              Email Address *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@institution.edu.in"
              className="w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#8C8C94]/50 focus:border-[#BD1225] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
              WhatsApp / Phone *
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#8C8C94]/50 focus:border-[#BD1225] focus:outline-none"
            />
          </div>

          {mode === "host" ? (
            <>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
                  Expected Delegates
                </label>
                <select
                  value={expectedDelegates}
                  onChange={(e) => setExpectedDelegates(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F4F0] focus:border-[#BD1225] focus:outline-none"
                >
                  <option>150 – 300 Delegates (Intra-School)</option>
                  <option>300 – 500 Delegates</option>
                  <option>500 – 800+ Delegates (Inter-School)</option>
                  <option>1,000+ Flagship Scale</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
                  Preferred Window
                </label>
                <select
                  value={preferredMonth}
                  onChange={(e) => setPreferredMonth(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F4F0] focus:border-[#BD1225] focus:outline-none"
                >
                  <option>July – August 2026</option>
                  <option>October – November 2026</option>
                  <option>January – February 2027</option>
                  <option>Flexible / Exploratory Call</option>
                </select>
              </div>
            </>
          ) : (
            <div className="sm:col-span-2">
              <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
                Conference / Track Interest
              </label>
              <select
                value={conferenceInterest}
                onChange={(e) => setConferenceInterest(e.target.value)}
                className="w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F4F0] focus:border-[#BD1225] focus:outline-none"
              >
                <option>The Griffin Youth Summit (Chapter 4)</option>
                <option>Griffin Global Youth Forum &apos;26 — Siliguri Chapter</option>
                <option>Goenka MUN — 4th Edition</option>
                <option>GDGPV MUN — 2nd Edition</option>
                <option>DIPS MUN &apos;26</option>
                <option>Campus Ambassador Fellowship</option>
              </select>
            </div>
          )}
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#C9B38C] uppercase">
            {mode === "host" ? "Campus Context / Custom Tracks" : "Prior MUN Experience or Portfolio"}
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              mode === "host"
                ? "Tell us about your auditorium dates, grades participating, or if this is your school's inaugural edition."
                : "Share your preferred committees (e.g., UNSC, AIPPM, Spotlight Syndicate) or school delegation details."
            }
            className="w-full resize-none rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#8C8C94]/50 focus:border-[#BD1225] focus:outline-none"
          />
        </div>

        {error && (
          <p className="rounded-xl border border-[#BD1225]/50 bg-[#BD1225]/15 px-3.5 py-2 text-xs text-[#F5F4F0]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          data-cursor="SUBMIT"
          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#BD1225] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#F5F4F0] shadow-[0_14px_34px_-10px_rgba(189,18,37,0.75)] transition-all hover:bg-[#D9162B] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Dispatching Brief...</span>
            </>
          ) : (
            <>
              <span>
                {mode === "host"
                  ? "Request Institutional Partnership Proposal"
                  : "Submit Delegate / Ambassador Brief"}
              </span>
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
