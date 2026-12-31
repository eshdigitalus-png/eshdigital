"use client";

import React, { useState } from "react";
import { Check, Sparkles, ArrowUpLeft, ArrowUpRight, Globe, ShoppingBag, BarChart3, MessageSquare, Palette } from "lucide-react";
import type { Locale } from "@/config/site";
import type { LocaleDictionary, ServiceKey } from "@/data/locales/types";
import { useSmoothScroll } from "@/components/motion/LenisProvider";
import { TiltCard } from "@/components/ui/TiltCard";

interface ServicesStageProps {
  locale: Locale;
  dict: LocaleDictionary["services"];
}

const SERVICE_ICONS: Record<ServiceKey, React.ComponentType<{ className?: string }>> = {
  web: Globe,
  ecommerce: ShoppingBag,
  software: BarChart3,
  ai: MessageSquare,
  creative: Palette,
};

/**
 * Pure-language interactive glowing showcase card for each system.
 * Zero English jargon leaks onto /ar.
 */
function VisualShowcase({
  serviceKey,
  visuals,
}: {
  serviceKey: ServiceKey;
  visuals: LocaleDictionary["services"]["visuals"];
}) {
  switch (serviceKey) {
    case "web":
      return (
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#63D9EF]" />
          </div>
          <div className="rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#0A1A31]/90 to-[#050912]/90 p-7 sm:p-9">
            <p className="font-display text-[28px] sm:text-[34px] font-extrabold text-[#F2F6FC] leading-[1.2]">
              {visuals.webTitle}
            </p>
            <p className="mt-3 text-[16px] text-[#9FB4CE] leading-[1.65]">
              {visuals.webSubtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {visuals.webTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#63D9EF]/30 bg-[#63D9EF]/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#63D9EF]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    case "ecommerce":
      return (
        <div className="space-y-3.5 sheen-sweep rounded-2xl">
          {visuals.storeItems.map((item, idx) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.1] bg-white/[0.04] px-5 py-4 transition-all duration-300 hover:border-[#63D9EF]/45 hover:bg-white/[0.07]"
            >
              <div className="flex items-center gap-4">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl shrink-0"
                  style={{
                    background:
                      idx === 1
                        ? "linear-gradient(135deg, rgba(99,217,239,0.28), rgba(55,107,179,0.25))"
                        : "rgba(255,255,255,0.06)",
                  }}
                >
                  <ShoppingBag className="h-5 w-5 text-[#63D9EF]" />
                </span>
                <span className="font-display text-[17px] font-bold text-[#F2F6FC]">
                  {item.name}
                </span>
              </div>
              <span className="rounded-full bg-[#63D9EF]/14 px-3 py-1 text-[12px] font-semibold text-[#63D9EF] shrink-0">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      );

    case "software":
      return (
        <div className="space-y-6">
          <p className="text-[14px] font-bold text-[#63D9EF]">{visuals.softwareLabel}</p>
          <div className="flex items-end gap-3 h-[156px] rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
            {[42, 68, 52, 82, 64, 94, 78, 98].map((h, i) => (
              <div
                key={i}
                className="animate-bar-breath flex-1 rounded-t-lg"
                style={{
                  height: `${h}%`,
                  animationDelay: `${i * 0.25}s`,
                  background:
                    i >= 5
                      ? "linear-gradient(to top, rgba(55,107,179,0.6), rgba(99,217,239,0.95))"
                      : "rgba(55,107,179,0.38)",
                }}
              />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {visuals.softwareStats.map((label) => (
              <div
                key={label}
                className="rounded-xl border border-white/[0.08] bg-white/[0.03] py-3 text-center text-[13.5px] font-semibold text-[#DFEAEF]"
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      );

    case "ai":
      return (
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#63D9EF]/15 px-3.5 py-1.5 text-[12px] font-bold text-[#63D9EF]">
            <Sparkles className="h-3.5 w-3.5 animate-soft-pulse" />
            <span>{visuals.aiBadge}</span>
          </div>

          <div className="rounded-2xl bg-white/[0.06] border border-white/[0.08] px-5 py-4 max-w-[85%] ms-auto">
            <p className="text-[15px] leading-[1.6] text-[#DFEAEF]">{visuals.aiUserMsg}</p>
          </div>

          <div
            className="rounded-2xl px-5 py-4 max-w-[90%] me-auto border border-[#63D9EF]/35"
            style={{
              background:
                "linear-gradient(135deg, rgba(10,26,49,0.92), rgba(20,58,92,0.65))",
            }}
          >
            <p className="text-[15px] leading-[1.65] font-medium text-[#F2F6FC]">
              {visuals.aiBotMsg}
            </p>
          </div>
        </div>
      );

    case "creative":
      return (
        <div className="space-y-6">
          <p className="font-display text-[30px] sm:text-[36px] font-extrabold text-[#F2F6FC]">
            {visuals.brandTitle}
          </p>
          <div className="grid grid-cols-4 gap-3">
            {["#03050A", "#0A1A31", "#376BB3", "#63D9EF"].map((hex) => (
              <div
                key={hex}
                className="h-20 rounded-2xl border border-white/15"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {visuals.brandTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[13px] font-semibold text-[#DFEAEF]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      );
  }
}

export function ServicesStage({ locale, dict }: ServicesStageProps) {
  const isRtl = locale === "ar";
  const { scrollTo } = useSmoothScroll();
  const [activeKey, setActiveKey] = useState<ServiceKey>(dict.systems[0].key);
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const active =
    dict.systems.find((s) => s.key === activeKey) ?? dict.systems[0];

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
            "linear-gradient(to bottom, rgba(3,5,10,0.86) 0%, rgba(3,5,10,0.52) 50%, rgba(3,5,10,0.86) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1220px]">
        {/* Clean centered heading */}
        <div className="text-center max-w-[760px] mx-auto">
          <p
            className="text-[13.5px] font-bold mb-3"
            style={{ color: "var(--brand-cyan)" }}
          >
            {dict.label}
          </p>
          <h2
            className="font-display font-extrabold text-[#F2F6FC]"
            style={{
              fontSize: "clamp(2.35rem, 5vw, 4.2rem)",
              lineHeight: isRtl ? 1.2 : 1.02,
            }}
          >
            {dict.headline}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.7] text-[#A3B5CC]">
            {dict.subline}
          </p>
        </div>

        {/* Clean calm selector tabs — click any system to see the live showcase */}
        <div
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          role="tablist"
        >
          {dict.systems.map((sys) => {
            const Icon = SERVICE_ICONS[sys.key];
            const isSelected = sys.key === active.key;
            return (
              <button
                key={sys.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveKey(sys.key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? "bg-[#63D9EF] text-[#03050A] shadow-[0_0_28px_rgba(99,217,239,0.28)]"
                    : "border border-white/[0.14] bg-white/[0.03] text-[#C2D1E4] hover:border-white/35 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{sys.title}</span>
              </button>
            );
          })}
        </div>

        {/* Single breathtaking luminous showcase plate with physical 3D tilt */}
        <TiltCard className="mt-10 rounded-[28px]" intensity={4.5}>
          <div
            key={active.key}
            className="animate-soft-rise cinema-glass rounded-[28px] p-7 sm:p-11 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
          >
            <div className="lg:col-span-5 text-start">
              <span
                dir="ltr"
                className="text-[14px] font-bold tabular-nums text-[#63D9EF]"
              >
                {active.index} / 05
              </span>
              <h3 className="font-display mt-3 text-[28px] sm:text-[36px] font-extrabold text-[#F2F6FC] leading-[1.22]">
                {active.title}
              </h3>
              <p className="mt-4 text-[16.5px] leading-[1.72] text-[#B8C8DC]">
                {active.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {active.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[15px] font-semibold text-[#EFF5FB]"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#63D9EF]/18 text-[#63D9EF]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => scrollTo("#prototype")}
                className="mt-8 inline-flex items-center gap-2 text-[14.5px] font-bold text-[#63D9EF] hover:text-white transition-colors cursor-pointer"
              >
                <span>{locale === "en" ? "Preview this for my business" : "اطلب نموذجاً مشابهاً لنشاطك"}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <VisualShowcase serviceKey={active.key} visuals={dict.visuals} />
            </div>
          </div>
        </TiltCard>

        <p className="mt-8 text-center text-[14px] text-[#8FA4BE]">
          {dict.ongoingNote}
        </p>
      </div>
    </section>
  );
}
