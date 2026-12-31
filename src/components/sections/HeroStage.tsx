"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/config/site";
import type { BusinessKey, LocaleDictionary } from "@/data/locales/types";
import { useSmoothScroll } from "@/components/motion/LenisProvider";

interface HeroStageProps {
  locale: Locale;
  dict: LocaleDictionary["hero"];
}

export function HeroStage({ locale, dict }: HeroStageProps) {
  const isRtl = locale === "ar";
  const { scrollTo } = useSmoothScroll();
  const [selectedKey, setSelectedKey] = useState<BusinessKey>(dict.audiences[0].key);
  const sectionRef = useRef<HTMLElement | null>(null);
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const activeAudience =
    dict.audiences.find((a) => a.key === selectedKey) ?? dict.audiences[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        clipPath: "inset(100% 0% 0% 0%)",
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.2,
        clearProps: "transform,clipPath",
      });

      gsap.from("[data-hero-fade]", {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        delay: 0.42,
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-theme="dark"
      className="relative z-10 min-h-[100svh] flex flex-col items-center justify-between px-5 sm:px-8 pt-28 pb-7 text-center overflow-x-clip"
    >
      {/* Quiet center vignette so text reads like cinema titles over the live 3D sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(3,5,10,0.48) 0%, rgba(3,5,10,0.22) 48%, rgba(3,5,10,0.78) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1040px] w-full flex flex-col items-center my-auto">
        {/* Colossal clean keynote headline — ONE unmistakable promise */}
        <h1
          className="font-display font-extrabold text-[#F2F6FC]"
          style={{
            fontSize: isRtl
              ? "clamp(2.85rem, 8.2vw, 7.2rem)"
              : "clamp(3.2rem, 9vw, 8.2rem)",
            lineHeight: isRtl ? 1.18 : 0.95,
          }}
        >
          <span className="line-mask">
            <span data-hero-line className="block">
              {dict.line1}
            </span>
          </span>
          <span className="line-mask mt-1">
            <span
              data-hero-line
              className="block"
              style={{ color: "var(--brand-cyan)" }}
            >
              {dict.line2}
            </span>
          </span>
        </h1>

        {/* ONE crisp human sentence */}
        <p
          data-hero-fade
          className="mt-7 max-w-[54ch] text-[17px] sm:text-[20px] leading-[1.7] text-[#C8D6E8] font-medium"
        >
          {dict.subline}
        </p>

        {/* Clear dual actions */}
        <div
          data-hero-fade
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollTo("#prototype")}
            className="group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-[15px] font-bold text-[#03050A] shadow-[0_0_40px_rgba(99,217,239,0.28)] transition-all duration-200 hover:scale-[1.03] hover:brightness-110 active:scale-[0.98] cursor-pointer"
            style={{ backgroundColor: "var(--brand-cyan)" }}
          >
            <span>{dict.primaryCta}</span>
            <ArrowIcon className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo("#work")}
            className="inline-flex items-center justify-center rounded-full border border-white/22 bg-white/[0.04] backdrop-blur-sm px-7 py-4 text-[14.5px] font-semibold text-[#F2F6FC] transition-all duration-200 hover:border-white/45 hover:bg-white/[0.08] cursor-pointer"
          >
            {dict.secondaryCta}
          </button>
        </div>

        {/* Serene floating audience selector — instant Owner.com relevance without clutter */}
        <div
          data-hero-fade
          className="mt-14 w-full max-w-[700px] border-t border-white/[0.12] pt-6"
        >
          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
            role="tablist"
          >
            {dict.audiences.map((aud) => {
              const active = aud.key === activeAudience.key;
              return (
                <button
                  key={aud.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedKey(aud.key)}
                  className={`rounded-full px-4 py-1.5 text-[13.5px] font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#63D9EF]/18 text-[#63D9EF] ring-1 ring-[#63D9EF]/45"
                      : "text-[#8FA4BE] hover:text-[#F2F6FC]"
                  }`}
                >
                  {aud.label}
                </button>
              );
            })}
          </div>

          <p
            key={activeAudience.key}
            aria-live="polite"
            className="animate-soft-rise mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#DFEAEF]/90 min-h-[30px]"
          >
            {activeAudience.outcome}
          </p>
        </div>
      </div>

      {/* Subtle living capability marquee bridging Hero into the white Reality track */}
      <div
        className="marquee-wrap relative z-10 w-full overflow-hidden border-t border-white/[0.08] mt-14 pt-5"
        aria-hidden="true"
      >
        <div className="marquee-track flex items-center gap-12 text-[13.5px] font-semibold text-[#8FA4BE]/85">
          {[...Array(2)].map((_, copyIdx) => (
            <div key={copyIdx} className="flex items-center gap-12 pe-12 shrink-0">
              {(locale === "ar"
                ? [
                    "مواقع إلكترونية سريعة",
                    "متاجر وكتالوجات جملة",
                    "برمجيات وأنظمة مخصصة",
                    "مساعدات ذكاء اصطناعي",
                    "هوية بصرية ونمو رقمي",
                    "نموذج مجاني قبل الدفع",
                  ]
                : [
                    "Modern Websites",
                    "E-Commerce & B2B",
                    "Custom Software",
                    "AI Assistants",
                    "Brand & Growth",
                    "Free Prototype First",
                  ]
              ).map((label) => (
                <span key={`${copyIdx}-${label}`} className="inline-flex items-center gap-3 whitespace-nowrap">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: "var(--brand-cyan)" }}
                  />
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
