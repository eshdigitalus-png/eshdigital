"use client";

import React, { useState } from "react";
import {
  Globe,
  ShoppingBag,
  BarChart3,
  Palette,
  Sparkles,
  Check,
  Heart,
  MapPin,
  Calendar,
  ArrowUpLeft,
  ArrowUpRight,
} from "lucide-react";
import type { Locale } from "@/config/site";
import type { LocaleDictionary } from "@/data/locales/types";
import { TiltCard } from "@/components/ui/TiltCard";
import { useSmoothScroll } from "@/components/motion/LenisProvider";

interface ServicesStageProps {
  locale: Locale;
  dict: LocaleDictionary["services"];
}

/**
 * Brand-new Architectural Bento Grid — every single service visible at a glance
 * (zero hidden tabs, zero cluttered chrome, subtle live GPU motion inside each tile).
 */
export function ServicesStage({ locale, dict }: ServicesStageProps) {
  const isRtl = locale === "ar";
  const { scrollTo } = useSmoothScroll();
  const [web, ecommerce, software, ai, creative] = dict.systems;
  const [inviteTheme, setInviteTheme] = useState<"dark" | "ivory">("dark");
  const [rsvpDone, setRsvpDone] = useState(false);
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const isIvory = inviteTheme === "ivory";

  return (
    <section
      id="services"
      data-theme="dark"
      className="relative z-10 py-28 sm:py-36 px-5 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(3,5,10,0.88) 0%, rgba(3,5,10,0.58) 50%, rgba(3,5,10,0.88) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        <div className="max-w-[700px] text-start mb-12">
          <p
            className="text-[13.5px] font-bold mb-2.5"
            style={{ color: "var(--brand-cyan)" }}
          >
            {dict.label}
          </p>
          <h2
            className="font-display font-extrabold text-[#F2F6FC]"
            style={{
              fontSize: "clamp(2.25rem, 4.8vw, 4rem)",
              lineHeight: isRtl ? 1.2 : 1.04,
            }}
          >
            {dict.headline}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.7] text-[#A3B5CC]">
            {dict.subline}
          </p>
        </div>

        {/* Row 1: 7 + 5 Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 01 Websites */}
          <TiltCard className="lg:col-span-7 rounded-[26px]" intensity={4}>
            <div className="cinema-glass rounded-[26px] p-7 sm:p-9 h-full flex flex-col justify-between gap-7">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#63D9EF]/14 text-[#63D9EF]">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-5 text-[26px] sm:text-[32px] font-extrabold text-[#F2F6FC]">
                  {web.title}
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.68] text-[#A9BCD4] max-w-[48ch]">
                  {web.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {web.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-semibold text-[#DFEAEF]"
                  >
                    <Check className="h-3.5 w-3.5 text-[#63D9EF]" aria-hidden="true" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>

          {/* 02 E-Commerce & B2B */}
          <TiltCard className="lg:col-span-5 rounded-[26px]" intensity={4}>
            <div className="cinema-glass sheen-sweep rounded-[26px] p-7 sm:p-9 h-full flex flex-col justify-between gap-6">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#63D9EF]/14 text-[#63D9EF]">
                  <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-5 text-[24px] sm:text-[28px] font-extrabold text-[#F2F6FC]">
                  {ecommerce.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[#A9BCD4]">
                  {ecommerce.summary}
                </p>
              </div>
              <div className="space-y-2">
                {dict.visuals.storeItems.slice(0, 2).map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-[13.5px]"
                  >
                    <span className="font-semibold text-[#F2F6FC]">{item.name}</span>
                    <span className="text-[12px] font-bold text-[#63D9EF]">{item.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>

          {/* Row 2: 4 + 4 + 4 Bento */}
          {/* 03 Software */}
          <TiltCard className="lg:col-span-4 rounded-[26px]" intensity={4}>
            <div className="cinema-glass rounded-[26px] p-7 h-full flex flex-col justify-between gap-6">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#63D9EF]/14 text-[#63D9EF]">
                  <BarChart3 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-4 text-[22px] font-extrabold text-[#F2F6FC]">
                  {software.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#A9BCD4]">
                  {software.summary}
                </p>
              </div>
              <div className="flex items-end gap-2 h-[74px]" aria-hidden="true">
                {[38, 62, 48, 84, 68, 96].map((h, i) => (
                  <div
                    key={i}
                    className="animate-bar-breath flex-1 rounded-t-md"
                    style={{
                      height: `${h}%`,
                      animationDelay: `${i * 0.25}s`,
                      background:
                        i >= 4
                          ? "linear-gradient(to top, rgba(55,107,179,0.6), rgba(99,217,239,0.95))"
                          : "rgba(55,107,179,0.38)",
                    }}
                  />
                ))}
              </div>
            </div>
          </TiltCard>

          {/* 04 AI & Automation */}
          <TiltCard className="lg:col-span-4 rounded-[26px]" intensity={4}>
            <div className="cinema-glass rounded-[26px] p-7 h-full flex flex-col justify-between gap-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#63D9EF]/15 px-3 py-1 text-[12px] font-bold text-[#63D9EF]">
                  <Sparkles className="h-3.5 w-3.5 animate-soft-pulse" aria-hidden="true" />
                  {dict.visuals.aiBadge}
                </span>
                <h3 className="font-display mt-4 text-[22px] font-extrabold text-[#F2F6FC]">
                  {ai.title}
                </h3>
              </div>
              <div className="space-y-2.5 text-[13.5px]">
                <div className="rounded-xl bg-white/[0.06] px-3.5 py-2.5 text-[#DFEAEF]">
                  {dict.visuals.aiUserMsg}
                </div>
                <div className="rounded-xl border border-[#63D9EF]/30 bg-[#0A1A31]/80 px-3.5 py-2.5 text-[#F2F6FC] font-medium">
                  {dict.visuals.aiBotMsg}
                </div>
              </div>
            </div>
          </TiltCard>

          {/* 05 Creative & Growth */}
          <TiltCard className="lg:col-span-4 rounded-[26px]" intensity={4}>
            <div className="cinema-glass rounded-[26px] p-7 h-full flex flex-col justify-between gap-6">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#63D9EF]/14 text-[#63D9EF]">
                  <Palette className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-4 text-[22px] font-extrabold text-[#F2F6FC]">
                  {creative.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#A9BCD4]">
                  {creative.summary}
                </p>
              </div>
              <div className="grid grid-cols-4 gap-2" aria-hidden="true">
                {["#03050A", "#0A1A31", "#376BB3", "#63D9EF"].map((hex) => (
                  <span
                    key={hex}
                    className="h-9 rounded-lg border border-white/15"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </TiltCard>
          {/* Row 3: Full-Width Luxury Creative Service — Digital Wedding & Event Invitations */}
          <TiltCard className="lg:col-span-12 rounded-[28px]" intensity={3}>
            <div
              className="rounded-[28px] border p-7 sm:p-11 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative overflow-hidden"
              style={{
                borderColor: "rgba(230, 198, 135, 0.28)",
                background:
                  "linear-gradient(135deg, rgba(19, 15, 22, 0.94) 0%, rgba(7, 11, 20, 0.92) 55%, rgba(13, 18, 30, 0.95) 100%)",
              }}
            >
              {/* Subtle warm champagne glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -start-20 h-72 w-72 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(230, 198, 135, 0.16) 0%, transparent 68%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -end-20 h-72 w-72 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(99, 217, 239, 0.1) 0%, transparent 68%)",
                }}
              />

              {/* Start Column: Copy + Features + CTA */}
              <div className="relative z-10 lg:col-span-6 text-start">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-bold"
                  style={{
                    backgroundColor: "rgba(230, 198, 135, 0.14)",
                    color: "#F0D59C",
                    border: "1px solid rgba(230, 198, 135, 0.3)",
                  }}
                >
                  <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dict.wedding.badge}</span>
                </span>

                <h3 className="font-display mt-5 text-[28px] sm:text-[38px] font-extrabold text-[#FBF7EE] leading-[1.2]">
                  {dict.wedding.title}
                </h3>

                <p className="mt-4 text-[16.5px] leading-[1.75] text-[#CBC3B5] max-w-[50ch]">
                  {dict.wedding.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {dict.wedding.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 text-[14px] font-semibold text-[#F5EFE3]"
                    >
                      <Check
                        className="h-4 w-4 shrink-0"
                        style={{ color: "#E6C687" }}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollTo("#prototype")}
                  className="group mt-8 inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[14.5px] font-bold text-[#14100A] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                  style={{
                    background: "linear-gradient(135deg, #F3D9A4 0%, #D9B36C 100%)",
                  }}
                >
                  <span>{dict.wedding.cta}</span>
                  <ArrowIcon
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* End Column: Interactive Luxury Digital Wedding Invitation Card */}
              <div className="relative z-10 lg:col-span-6 flex flex-col items-center">
                {/* Theme switcher for the live card */}
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-[11.5px] font-medium text-[#A9A091] me-1">
                    {dict.wedding.sampleTag}:
                  </span>
                  <button
                    type="button"
                    onClick={() => setInviteTheme("dark")}
                    className={`rounded-full px-3 py-1 text-[11.5px] font-bold transition-colors cursor-pointer ${
                      !isIvory
                        ? "bg-[#E6C687] text-[#14100A]"
                        : "border border-white/15 text-[#CBC3B5] hover:text-white"
                    }`}
                  >
                    {dict.wedding.themeDark}
                  </button>
                  <button
                    type="button"
                    onClick={() => setInviteTheme("ivory")}
                    className={`rounded-full px-3 py-1 text-[11.5px] font-bold transition-colors cursor-pointer ${
                      isIvory
                        ? "bg-[#FBF7EE] text-[#1F1A12]"
                        : "border border-white/15 text-[#CBC3B5] hover:text-white"
                    }`}
                  >
                    {dict.wedding.themeIvory}
                  </button>
                </div>

                {/* Live Invitation Preview Frame */}
                <div
                  className="w-full max-w-[360px] rounded-[28px] p-3 shadow-[0_28px_80px_rgba(0,0,0,0.55)] transition-colors duration-500"
                  style={{
                    backgroundColor: isIvory ? "#F7F1E5" : "#0D0B10",
                    border: isIvory
                      ? "1px solid rgba(154, 120, 56, 0.35)"
                      : "1px solid rgba(230, 198, 135, 0.32)",
                  }}
                >
                  <div
                    className="rounded-[22px] px-6 py-7 text-center relative overflow-hidden"
                    style={{
                      border: isIvory
                        ? "1px solid rgba(154, 120, 56, 0.28)"
                        : "1px solid rgba(230, 198, 135, 0.22)",
                    }}
                  >
                    {/* Fine ornamental heart crest */}
                    <div className="flex items-center justify-center gap-3 mb-4" aria-hidden="true">
                      <span
                        className="h-px w-8"
                        style={{
                          backgroundColor: isIvory
                            ? "rgba(154, 120, 56, 0.45)"
                            : "rgba(230, 198, 135, 0.45)",
                        }}
                      />
                      <Heart
                        className="h-4 w-4"
                        style={{ color: isIvory ? "#9A7838" : "#E6C687" }}
                      />
                      <span
                        className="h-px w-8"
                        style={{
                          backgroundColor: isIvory
                            ? "rgba(154, 120, 56, 0.45)"
                            : "rgba(230, 198, 135, 0.45)",
                        }}
                      />
                    </div>

                    <p
                      className="text-[12px] font-medium leading-[1.6]"
                      style={{ color: isIvory ? "#6F624D" : "#B8AD99" }}
                    >
                      {dict.wedding.inviteLine}
                    </p>

                    <h4
                      className="font-display mt-3 text-[28px] sm:text-[32px] font-extrabold leading-[1.2]"
                      style={{ color: isIvory ? "#1F1A12" : "#FBF7EE" }}
                    >
                      {dict.wedding.coupleNames}
                    </h4>

                    <div
                      className="mt-4 space-y-1.5 text-[12.5px] font-semibold"
                      style={{ color: isIvory ? "#4E4332" : "#DED3BE" }}
                    >
                      <p className="inline-flex items-center justify-center gap-1.5">
                        <Calendar
                          className="h-3.5 w-3.5"
                          style={{ color: isIvory ? "#9A7838" : "#E6C687" }}
                          aria-hidden="true"
                        />
                        <span>{dict.wedding.dateLine}</span>
                      </p>
                      <p className="flex items-center justify-center gap-1.5">
                        <MapPin
                          className="h-3.5 w-3.5"
                          style={{ color: isIvory ? "#9A7838" : "#E6C687" }}
                          aria-hidden="true"
                        />
                        <span>{dict.wedding.venueLine}</span>
                      </p>
                    </div>

                    {/* Calm illustrative countdown trio */}
                    <div className="mt-5 grid grid-cols-3 gap-2">
                      {[
                        { num: "24", label: dict.wedding.countdownLabels[0] },
                        { num: "08", label: dict.wedding.countdownLabels[1] },
                        { num: "45", label: dict.wedding.countdownLabels[2] },
                      ].map((slot) => (
                        <div
                          key={slot.label}
                          className="rounded-xl py-2.5 px-2"
                          style={{
                            backgroundColor: isIvory
                              ? "rgba(154, 120, 56, 0.08)"
                              : "rgba(230, 198, 135, 0.08)",
                            border: isIvory
                              ? "1px solid rgba(154, 120, 56, 0.16)"
                              : "1px solid rgba(230, 198, 135, 0.16)",
                          }}
                        >
                          <p
                            dir="ltr"
                            className="font-display text-[19px] font-extrabold tabular-nums leading-none"
                            style={{ color: isIvory ? "#1F1A12" : "#F3D9A4" }}
                          >
                            {slot.num}
                          </p>
                          <p
                            className="mt-1 text-[10.5px] font-medium"
                            style={{ color: isIvory ? "#6F624D" : "#B8AD99" }}
                          >
                            {slot.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Interactive RSVP demo button */}
                    <button
                      type="button"
                      onClick={() => setRsvpDone((prev) => !prev)}
                      className="mt-5 w-full rounded-full py-2.5 text-[13px] font-bold transition-transform active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-1.5"
                      style={{
                        backgroundColor: rsvpDone
                          ? isIvory
                            ? "#1E5B3E"
                            : "#216A49"
                          : isIvory
                            ? "#1F1A12"
                            : "#E6C687",
                        color: rsvpDone ? "#FFFFFF" : isIvory ? "#FBF7EE" : "#14100A",
                      }}
                    >
                      {rsvpDone && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>
                        {rsvpDone ? dict.wedding.rsvpConfirmed : dict.wedding.rsvpIdle}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>

        <p className="mt-8 text-[14px] text-[#8FA4BE]">{dict.ongoingNote}</p>
      </div>
    </section>
  );
}
