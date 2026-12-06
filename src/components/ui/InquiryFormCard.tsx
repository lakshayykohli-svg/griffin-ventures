"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { SiteSettings } from "@/types/cms";
import { submitInquiry } from "@/lib/cmsService";
import { getUpcomingMonthOptions } from "@/lib/dates";
import { Tabs } from "@/components/ui/Tabs";
import { PrimaryButton } from "@/components/ui/Button";

interface InquiryFormCardProps {
  settings: SiteSettings;
  initialMode?: "host" | "delegate";
  preselectedInterest?: string;
  surface?: "paper" | "crimson";
}

type FieldErrors = Record<string, string>;

export function InquiryFormCard({
  settings,
  initialMode = "host",
  preselectedInterest = "",
  surface = "paper",
}: InquiryFormCardProps) {
  const monthOptions = useMemo(() => getUpcomingMonthOptions(8), []);

  const [mode, setMode] = useState<"host" | "delegate">(initialMode);
  const [schoolOrCollege, setSchoolOrCollege] = useState("");
  const [city, setCity] = useState("");
  const [contactName, setContactName] = useState("");
  const [roleOrGrade, setRoleOrGrade] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [expectedDelegates, setExpectedDelegates] = useState("300 to 500 delegates");
  const [preferredMonth, setPreferredMonth] = useState(monthOptions[0] ?? "");
  const [interestType, setInterestType] = useState(
    preselectedInterest || "Delegate"
  );
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  const [sent, setSent] = useState(false);

  const validateField = (field: string, val: string): string => {
    const trimmed = val.trim();
    if (field === "schoolOrCollege" && !trimmed) {
      return mode === "host"
        ? "Enter your school name."
        : "Enter your school or college name.";
    }
    if (field === "city" && !trimmed) {
      return "Enter your city, for example New Delhi or Siliguri.";
    }
    if (field === "contactName" && !trimmed) {
      return "Enter a contact name.";
    }
    if (field === "roleOrGrade" && !trimmed) {
      return mode === "host"
        ? "Enter your role, for example Principal or Faculty coordinator."
        : "Enter your class or academic year.";
    }
    if (field === "email") {
      if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Enter an email like name@school.edu.";
      }
    }
    if (field === "phone") {
      const digits = trimmed.replace(/\D/g, "");
      if (digits.length < 10) {
        return "Enter a 10-digit phone or WhatsApp number.";
      }
    }
    return "";
  };

  const handleBlur = (field: string, value: string) => {
    const msg = validateField(field, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[field] = msg;
      else delete next[field];
      return next;
    });
  };

  const buildWhatsAppHref = () => {
    const summaryLines =
      mode === "host"
        ? [
            `Hello Griffin Ventures Secretariat,`,
            `School: ${schoolOrCollege || "School name TBC"} (${city || "City TBC"})`,
            `Contact: ${contactName || "Coordinator"} (${roleOrGrade || "Role"})`,
            `Expected delegates: ${expectedDelegates}`,
            `Preferred window: ${preferredMonth}`,
            `Email: ${email || "N/A"} | Phone: ${phone || "N/A"}`,
            notes ? `Notes: ${notes}` : "",
          ]
        : [
            `Hello Griffin Ventures,`,
            `Name: ${contactName || "Applicant"}`,
            `School/College: ${schoolOrCollege || "Institution TBC"} (${roleOrGrade || "Grade"}, ${city || "City"})`,
            `Role: ${interestType}`,
            `Email: ${email || "N/A"} | Phone: ${phone || "N/A"}`,
            notes ? `Notes: ${notes}` : "",
          ];
    const encoded = encodeURIComponent(summaryLines.filter(Boolean).join("\n"));
    const cleanPhone = settings.whatsappNumber?.replace(/\D/g, "");
    return cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const nextErrors: FieldErrors = {};
    const fieldsToCheck: [string, string][] = [
      ["schoolOrCollege", schoolOrCollege],
      ["city", city],
      ["contactName", contactName],
      ["roleOrGrade", roleOrGrade],
      ["email", email],
      ["phone", phone],
    ];

    for (const [k, v] of fieldsToCheck) {
      const msg = validateField(k, v);
      if (msg) nextErrors[k] = msg;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSending(true);
    try {
      const res = await submitInquiry({
        mode,
        schoolOrCollege: schoolOrCollege.trim(),
        city: city.trim(),
        contactName: contactName.trim(),
        roleOrGrade: roleOrGrade.trim(),
        email: email.trim(),
        phone: phone.trim(),
        expectedDelegates: mode === "host" ? expectedDelegates : undefined,
        preferredMonth: mode === "host" ? preferredMonth : undefined,
        interestType: mode === "delegate" ? interestType : undefined,
        notes: notes.trim() || undefined,
      });

      if (res.ok) {
        setSent(true);
      } else {
        setServerError(
          res.error ||
            "That didn't send. Try again, or email info@griffinventures.in."
        );
      }
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="border border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] p-8 text-[#1C1214]"
      >
        <h3 className="font-display text-3xl font-medium">
          {mode === "host" ? "Proposal requested" : "Registration inquiry sent"}
        </h3>
        <p className="font-editorial-body mt-3 text-[#1C1214]">
          Request sent. The Secretariat replies within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setNotes("");
          }}
          className="mt-6 border-b border-current pb-0.5 font-sans text-[14px] font-medium hover:border-b-2"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  const labelClass =
    "mb-1.5 block font-sans text-[13px] font-medium text-[#1C1214]";
  const inputClass =
    "w-full rounded-[8px] border border-[rgba(28,18,20,0.22)] bg-[#F2EDEA] px-3.5 py-2.5 font-sans text-[15px] text-[#1C1214] placeholder:text-[#6B5F62]";

  return (
    <div className="border border-[rgba(28,18,20,0.14)] bg-[#F2EDEA] p-6 text-[#1C1214] sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(28,18,20,0.14)] pb-5">
        <Tabs
          layoutId={`inquiryTabs-${surface}`}
          activeId={mode}
          onChange={(next) => {
            setMode(next);
            setErrors({});
            setServerError("");
          }}
          options={[
            { id: "host", label: "Host a MUN" },
            { id: "delegate", label: "Delegate or ambassador" },
          ]}
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`name-${surface}`} className={labelClass}>
              {mode === "host" ? "Coordinator name" : "Your full name"}
            </label>
            <input
              id={`name-${surface}`}
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              onBlur={(e) => handleBlur("contactName", e.target.value)}
              placeholder="Full name"
              className={inputClass}
            />
            {errors.contactName && (
              <p className="mt-1 font-sans text-[12px] text-[#BD1225]">
                {errors.contactName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`school-${surface}`} className={labelClass}>
              {mode === "host" ? "School name" : "School or college"}
            </label>
            <input
              id={`school-${surface}`}
              type="text"
              value={schoolOrCollege}
              onChange={(e) => setSchoolOrCollege(e.target.value)}
              onBlur={(e) => handleBlur("schoolOrCollege", e.target.value)}
              placeholder="GD Goenka Public School, Paschim Vihar"
              className={inputClass}
            />
            {errors.schoolOrCollege && (
              <p className="mt-1 font-sans text-[12px] text-[#BD1225]">
                {errors.schoolOrCollege}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`role-${surface}`} className={labelClass}>
              {mode === "host" ? "Role" : "Grade or year"}
            </label>
            <input
              id={`role-${surface}`}
              type="text"
              value={roleOrGrade}
              onChange={(e) => setRoleOrGrade(e.target.value)}
              onBlur={(e) => handleBlur("roleOrGrade", e.target.value)}
              placeholder={
                mode === "host" ? "Principal or Faculty coordinator" : "Class 11"
              }
              className={inputClass}
            />
            {errors.roleOrGrade && (
              <p className="mt-1 font-sans text-[12px] text-[#BD1225]">
                {errors.roleOrGrade}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`city-${surface}`} className={labelClass}>
              City
            </label>
            <input
              id={`city-${surface}`}
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onBlur={(e) => handleBlur("city", e.target.value)}
              placeholder="New Delhi or Siliguri"
              className={inputClass}
            />
            {errors.city && (
              <p className="mt-1 font-sans text-[12px] text-[#BD1225]">
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`email-${surface}`} className={labelClass}>
              Email
            </label>
            <input
              id={`email-${surface}`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={(e) => handleBlur("email", e.target.value)}
              placeholder="name@school.edu"
              className={inputClass}
            />
            {errors.email && (
              <p className="mt-1 font-sans text-[12px] text-[#BD1225]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`phone-${surface}`} className={labelClass}>
              Phone or WhatsApp
            </label>
            <input
              id={`phone-${surface}`}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={(e) => handleBlur("phone", e.target.value)}
              placeholder="10-digit number"
              className={inputClass}
            />
            {errors.phone && (
              <p className="mt-1 font-sans text-[12px] text-[#BD1225]">
                {errors.phone}
              </p>
            )}
          </div>

          {mode === "host" ? (
            <>
              <div>
                <label htmlFor={`delegates-${surface}`} className={labelClass}>
                  Expected delegates
                </label>
                <select
                  id={`delegates-${surface}`}
                  value={expectedDelegates}
                  onChange={(e) => setExpectedDelegates(e.target.value)}
                  className={inputClass}
                >
                  <option value="150 to 300 delegates">150 to 300 delegates</option>
                  <option value="300 to 500 delegates">300 to 500 delegates</option>
                  <option value="500 to 800 delegates">500 to 800 delegates</option>
                  <option value="Over 800 delegates">Over 800 delegates</option>
                </select>
              </div>

              <div>
                <label htmlFor={`month-${surface}`} className={labelClass}>
                  Preferred month
                </label>
                <select
                  id={`month-${surface}`}
                  value={preferredMonth}
                  onChange={(e) => setPreferredMonth(e.target.value)}
                  className={inputClass}
                >
                  {monthOptions.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </>
          ) : (
            <div className="sm:col-span-2">
              <label htmlFor={`interest-${surface}`} className={labelClass}>
                What you want to do
              </label>
              <select
                id={`interest-${surface}`}
                value={interestType}
                onChange={(e) => setInterestType(e.target.value)}
                className={inputClass}
              >
                <option value="Delegate">Delegate</option>
                <option value="Campus ambassador">Campus ambassador</option>
                <option value="Volunteer">Volunteer</option>
              </select>
            </div>
          )}
        </div>

        <div>
          <label htmlFor={`notes-${surface}`} className={labelClass}>
            Notes (optional)
          </label>
          <textarea
            id={`notes-${surface}`}
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              mode === "host"
                ? "Tentative dates, grades attending, or past school editions."
                : "Preferred committee code or conference edition."
            }
            className={`${inputClass} resize-none`}
          />
        </div>

        {serverError && (
          <div
            role="alert"
            className="border border-[#BD1225] bg-[#E6D4D5] p-3.5 font-sans text-[14px] text-[#1C1214]"
          >
            {serverError}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <PrimaryButton type="submit" surface="paper" disabled={sending}>
            {sending
              ? "Sending..."
              : mode === "host"
                ? "Request a proposal"
                : "Register interest"}
          </PrimaryButton>

          <a
            href={buildWhatsAppHref()}
            target="_blank"
            rel="noreferrer"
            className="border-b border-current pb-0.5 font-sans text-[14px] font-medium text-[#1C1214] hover:border-b-2"
          >
            Message us on WhatsApp
          </a>
        </div>
      </form>
    </div>
  );
}
