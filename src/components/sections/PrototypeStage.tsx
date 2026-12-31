"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, Mail, RotateCcw, Check } from "lucide-react";
import { siteConfig, type Locale } from "@/config/site";
import type { LocaleDictionary } from "@/data/locales/types";

interface PrototypeStageProps {
  locale: Locale;
  dict: LocaleDictionary["prototype"];
  audienceLabels: { key: string; label: string }[];
}

interface FormState {
  businessType: string;
  goal: string;
  language: string;
  currentLink: string;
  name: string;
  contact: string;
  notes: string;
}

export function PrototypeStage({ locale, dict, audienceLabels }: PrototypeStageProps) {
  const isRtl = locale === "ar";
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const NextArrow = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const UpArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  const [form, setForm] = useState<FormState>({
    businessType: audienceLabels[0]?.label ?? "",
    goal: "",
    language: dict.composer.languages[2]?.value ?? "Both (EN + AR)",
    currentLink: "",
    name: "",
    contact: "",
    notes: "",
  });

  const update = (field: keyof FormState, value: string) => {
    setError("");
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    setError("");
    if (step === 1 && !form.goal.trim()) {
      setError(dict.composer.validationError);
      return;
    }
    setStep((prev) => (prev === 1 ? 2 : 3));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.contact.trim()) {
      setError(dict.composer.validationError);
      return;
    }

    setSubmitting(true);
    try {
      await fetch("/api/prototype", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });
    } catch {
      // Honest client handoff remains ready
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const mailSubject = encodeURIComponent(
    `Prototype Request — ${form.businessType} (${form.name})`
  );
  const mailBody = encodeURIComponent(
    [
      `Name: ${form.name}`,
      `Contact: ${form.contact}`,
      `Business: ${form.businessType}`,
      `Language: ${form.language}`,
      `Link: ${form.currentLink || "-"}`,
      `Goal: ${form.goal}`,
      `Notes: ${form.notes || "-"}`,
    ].join("\n")
  );
  const mailtoHref = `mailto:${siteConfig.brand.email}?subject=${mailSubject}&body=${mailBody}`;

  return (
    <section
      id="prototype"
      data-theme="dark"
      className="relative z-10 py-28 sm:py-36 px-5 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(3,5,10,0.9) 0%, rgba(3,5,10,0.72) 50%, rgba(3,5,10,0.92) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Start Column: Headline + vertical 4-step strip */}
        <div className="lg:col-span-5 text-start lg:sticky lg:top-28">
          <p
            className="text-[13.5px] font-bold mb-3"
            style={{ color: "var(--brand-cyan)" }}
          >
            {dict.label}
          </p>
          <h2
            className="font-display font-extrabold text-[#F2F6FC]"
            style={{
              fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)",
              lineHeight: isRtl ? 1.2 : 1.04,
            }}
          >
            {dict.headline}
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.7] text-[#A3B5CC] max-w-[42ch]">
            {dict.subline}
          </p>

          <div className="mt-9 space-y-4">
            {dict.timeline.map((t) => (
              <div key={t.index} className="flex items-center gap-4">
                <span
                  dir="ltr"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#63D9EF]/35 bg-[#63D9EF]/10 text-[12px] font-bold text-[#63D9EF] tabular-nums"
                >
                  {t.index}
                </span>
                <p className="text-[15.5px] font-bold text-[#F2F6FC]">{t.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* End Column: Sleek glass 3-step request card */}
        <div className="lg:col-span-7 cinema-glass rounded-[28px] p-7 sm:p-11 shadow-[0_30px_90px_rgba(0,0,0,0.5)]">
          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className="flex items-center justify-between gap-4 mb-8">
                <div>
                  <p className="text-[13px] font-bold text-[#63D9EF]">
                    {dict.composer.stepLabel} {step} / 3
                  </p>
                  <h3 className="font-display mt-1 text-[24px] sm:text-[28px] font-extrabold text-[#F2F6FC]">
                    {step === 1
                      ? dict.composer.step1Title
                      : step === 2
                        ? dict.composer.step2Title
                        : dict.composer.step3Title}
                  </h3>
                </div>
                <div className="flex gap-1.5">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className="h-1.5 rounded-full transition-all duration-300"
                      style={{
                        width: n === step ? "28px" : "8px",
                        backgroundColor:
                          n <= step ? "var(--brand-cyan)" : "rgba(255,255,255,0.16)",
                      }}
                    />
                  ))}
                </div>
              </div>

              {step === 1 && (
                <div className="space-y-7">
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#9FB4CE] mb-3">
                      {dict.composer.businessLabel}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {audienceLabels.map((a) => {
                        const active = form.businessType === a.label;
                        return (
                          <button
                            key={a.key}
                            type="button"
                            onClick={() => update("businessType", a.label)}
                            className={`rounded-full px-5 py-2.5 text-[14px] font-semibold transition-all cursor-pointer ${
                              active
                                ? "bg-[#63D9EF] text-[#03050A]"
                                : "border border-white/[0.14] bg-white/[0.03] text-[#C2D1E4] hover:border-white/35"
                            }`}
                          >
                            {a.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="p-goal"
                      className="block text-[13.5px] font-semibold text-[#9FB4CE] mb-2.5"
                    >
                      {dict.composer.goalLabel} *
                    </label>
                    <input
                      id="p-goal"
                      type="text"
                      value={form.goal}
                      onChange={(e) => update("goal", e.target.value)}
                      placeholder={dict.composer.goalPlaceholder}
                      className="w-full rounded-xl border border-white/[0.14] bg-white/[0.04] px-4 py-3.5 text-[15.5px] text-[#F2F6FC] placeholder:text-[#64748B] focus:border-[#63D9EF] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-7">
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#9FB4CE] mb-3">
                      {dict.composer.languageLabel}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {dict.composer.languages.map((lang) => {
                        const active = form.language === lang.value;
                        return (
                          <button
                            key={lang.value}
                            type="button"
                            onClick={() => update("language", lang.value)}
                            className={`rounded-full px-5 py-2.5 text-[14px] font-semibold transition-all cursor-pointer ${
                              active
                                ? "bg-[#63D9EF] text-[#03050A]"
                                : "border border-white/[0.14] bg-white/[0.03] text-[#C2D1E4] hover:border-white/35"
                            }`}
                          >
                            {lang.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="p-link"
                      className="block text-[13.5px] font-semibold text-[#9FB4CE] mb-2.5"
                    >
                      {dict.composer.linkLabel}
                    </label>
                    <input
                      id="p-link"
                      type="text"
                      dir="ltr"
                      value={form.currentLink}
                      onChange={(e) => update("currentLink", e.target.value)}
                      placeholder={dict.composer.linkPlaceholder}
                      className="w-full rounded-xl border border-white/[0.14] bg-white/[0.04] px-4 py-3.5 text-[15.5px] text-[#F2F6FC] placeholder:text-[#64748B] focus:border-[#63D9EF] focus:outline-none text-start"
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="p-name"
                        className="block text-[13.5px] font-semibold text-[#9FB4CE] mb-2"
                      >
                        {dict.composer.nameLabel} *
                      </label>
                      <input
                        id="p-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder={dict.composer.namePlaceholder}
                        className="w-full rounded-xl border border-white/[0.14] bg-white/[0.04] px-4 py-3.5 text-[15.5px] text-[#F2F6FC] placeholder:text-[#64748B] focus:border-[#63D9EF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="p-contact"
                        className="block text-[13.5px] font-semibold text-[#9FB4CE] mb-2"
                      >
                        {dict.composer.contactLabel} *
                      </label>
                      <input
                        id="p-contact"
                        type="text"
                        dir="ltr"
                        value={form.contact}
                        onChange={(e) => update("contact", e.target.value)}
                        placeholder={dict.composer.contactPlaceholder}
                        className="w-full rounded-xl border border-white/[0.14] bg-white/[0.04] px-4 py-3.5 text-[15.5px] text-[#F2F6FC] placeholder:text-[#64748B] focus:border-[#63D9EF] focus:outline-none text-start"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="p-notes"
                      className="block text-[13.5px] font-semibold text-[#9FB4CE] mb-2"
                    >
                      {dict.composer.notesLabel}
                    </label>
                    <input
                      id="p-notes"
                      type="text"
                      value={form.notes}
                      onChange={(e) => update("notes", e.target.value)}
                      placeholder={dict.composer.notesPlaceholder}
                      className="w-full rounded-xl border border-white/[0.14] bg-white/[0.04] px-4 py-3.5 text-[15.5px] text-[#F2F6FC] placeholder:text-[#64748B] focus:border-[#63D9EF] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {error && (
                <p
                  className="mt-4 text-[14px] font-semibold text-[#FCA5A5]"
                  role="alert"
                  aria-live="polite"
                >
                  {error}
                </p>
              )}

              <div className="mt-9 flex items-center justify-between gap-4">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
                    className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#9FB4CE] hover:text-white transition-colors cursor-pointer"
                  >
                    <BackArrow className="h-4 w-4" />
                    <span>{dict.composer.back}</span>
                  </button>
                ) : (
                  <span />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[14.5px] font-bold text-[#03050A] hover:brightness-110 transition-all cursor-pointer"
                    style={{ backgroundColor: "var(--brand-cyan)" }}
                  >
                    <span>{dict.composer.next}</span>
                    <NextArrow className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[14.5px] font-bold text-[#03050A] hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
                    style={{ backgroundColor: "var(--brand-cyan)" }}
                  >
                    <span>
                      {submitting ? dict.composer.submitting : dict.composer.submit}
                    </span>
                    <UpArrow className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>
          ) : (
            <div className="text-center py-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#63D9EF]/18 text-[#63D9EF] mb-5">
                <Check className="h-7 w-7" />
              </div>
              <h3 className="font-display text-[28px] font-extrabold text-[#F2F6FC]">
                {dict.composer.confirmTitle}
              </h3>
              <p className="mt-3 max-w-[46ch] mx-auto text-[15.5px] leading-[1.7] text-[#A3B5CC]">
                {dict.composer.confirmBody}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-[14.5px] font-bold text-[#03050A] hover:brightness-110"
                  style={{ backgroundColor: "var(--brand-cyan)" }}
                >
                  <Mail className="h-4 w-4" />
                  <span>{dict.composer.emailFallbackLabel}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setStep(1);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-[14px] font-semibold text-[#F2F6FC] hover:border-white/40 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{dict.composer.resetLabel}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
