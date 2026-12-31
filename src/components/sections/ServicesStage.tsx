"use client";

import React from "react";
import {
  Globe,
  ShoppingBag,
  BarChart3,
  Palette,
  Sparkles,
  Check,
} from "lucide-react";
import type { Locale } from "@/config/site";
import type { LocaleDictionary } from "@/data/locales/types";
import { TiltCard } from "@/components/ui/TiltCard";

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
  const [web, ecommerce, software, ai, creative] = dict.systems;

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
        </div>

        <p className="mt-8 text-[14px] text-[#8FA4BE]">{dict.ongoingNote}</p>
      </div>
    </section>
  );
}
