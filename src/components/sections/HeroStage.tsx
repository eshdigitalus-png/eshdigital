"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpLeft, ArrowUpRight, ArrowDown } from "lucide-react";
import type { Locale } from "@/config/site";
import { useSmoothScroll } from "@/components/motion/LenisProvider";
import { TiltCard } from "@/components/ui/TiltCard";

interface HeroStageProps {
  locale: Locale;
}

const LIVE_PREVIEWS = [
  {
    src: "/work/yemenrussia.webp",
    domain: "yemenrussia.com",
    arTitle: "الجالية اليمنية في موسكو",
    enTitle: "Yemeni Community in Moscow",
  },
  {
    src: "/work/ygcarss.webp",
    domain: "ygcarss.com",
    arTitle: "شركة اليمن والخليج لتأجير السيارات",
    enTitle: "Yemen & Gulf Car Rental",
  },
  {
    src: "/work/alyasserfarms.webp",
    domain: "alyasserfarms.com",
    arTitle: "مزارع آل ياسر",
    enTitle: "Al Yasser Farms",
  },
];

export function HeroStage({ locale }: HeroStageProps) {
  const isRtl = locale === "ar";
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [previewIdx, setPreviewIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const active = LIVE_PREVIEWS[previewIdx];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-h-line]", {
        clipPath: "inset(100% 0% 0% 0%)",
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.16,
        clearProps: "transform,clipPath",
      });
      gsap.from("[data-h-fade]", {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.34,
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Gentle auto-cycle through the 3 real live screenshots (pauses on hover & reduced motion)
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setPreviewIdx((prev) => (prev + 1) % LIVE_PREVIEWS.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-theme="dark"
      className="relative z-10 min-h-[100svh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-5 sm:px-8 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isRtl
            ? "linear-gradient(270deg, rgba(3,5,10,0.92) 0%, rgba(3,5,10,0.72) 48%, rgba(3,5,10,0.18) 100%)"
            : "linear-gradient(90deg, rgba(3,5,10,0.92) 0%, rgba(3,5,10,0.72) 48%, rgba(3,5,10,0.18) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Start Column: Pure crystal-clear promise */}
        <div className="lg:col-span-6 text-start">
          <h1
            className="font-display font-extrabold text-[#F2F6FC]"
            style={{
              fontSize: isRtl
                ? "clamp(2.65rem, 5.6vw, 5.2rem)"
                : "clamp(2.8rem, 6vw, 5.5rem)",
              lineHeight: isRtl ? 1.18 : 0.98,
            }}
          >
            <span className="line-mask">
              <span data-h-line className="block">
                {isRtl ? "نبني مواقع وتطبيقات" : "We build digital systems"}
              </span>
            </span>
            <span className="line-mask mt-1">
              <span
                data-h-line
                className="block"
                style={{ color: "var(--brand-cyan)" }}
              >
                {isRtl ? "تُكبِّر تجارتك." : "that grow your business."}
              </span>
            </span>
          </h1>

          <p
            data-h-fade
            className="mt-6 max-w-[44ch] text-[17.5px] sm:text-[19px] leading-[1.7] text-[#B8C8DC] font-medium"
          >
            {isRtl
              ? "موقعك، متجرك، ومساعدك الذكي — شاهد نموذجاً مخصصاً مجاناً قبل أن تدفع."
              : "Websites, online stores, and AI assistants — preview a free custom prototype before you pay."}
          </p>

          <div
            data-h-fade
            className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo("#prototype")}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-[15px] font-bold text-[#03050A] shadow-[0_0_40px_rgba(99,217,239,0.28)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              style={{ backgroundColor: "var(--brand-cyan)" }}
            >
              <span>{isRtl ? "اطلب نموذجك المجاني" : "Get a Free Prototype"}</span>
              <ArrowIcon className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("#work")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-4 text-[14.5px] font-semibold text-[#F2F6FC] transition-colors duration-200 hover:border-white/45 hover:bg-white/[0.08] cursor-pointer"
            >
              <span>{isRtl ? "شاهد 4 مشاريع حقيقية" : "See 4 Live Projects"}</span>
              <ArrowDown className="h-4 w-4 opacity-75" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* End Column: Living real-screenshot showcase cycling through 3 live sites */}
        <div
          data-h-fade
          className="lg:col-span-6 flex justify-center lg:justify-end"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <TiltCard className="w-full max-w-[540px] rounded-[26px]" intensity={6}>
            <div className="rounded-[26px] border border-white/[0.14] bg-[#060C18]/72 backdrop-blur-xl p-3.5 shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
              <div className="flex items-center justify-between px-2.5 pb-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#63D9EF]" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#63D9EF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#63D9EF] animate-soft-pulse" aria-hidden="true" />
                  {isRtl ? "مشاريع حقيقية منشورة" : "Live Published Work"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => scrollTo("#work")}
                className="group block w-full text-start overflow-hidden rounded-[18px] bg-[#0B1220] cursor-pointer"
                aria-label={isRtl ? active.arTitle : active.enTitle}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={active.src}
                  src={active.src}
                  alt={isRtl ? active.arTitle : active.enTitle}
                  width={1200}
                  height={750}
                  className="animate-soft-rise w-full h-[230px] sm:h-[300px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>

              <div className="flex items-center justify-between gap-3 px-2.5 pt-3.5 pb-1">
                <div className="min-w-0">
                  <p className="font-display text-[16.5px] font-bold text-[#F2F6FC] truncate">
                    {isRtl ? active.arTitle : active.enTitle}
                  </p>
                  <p className="text-[12.5px] text-[#8FA4BE]" dir="ltr">
                    {active.domain}
                  </p>
                </div>

                {/* Clickable preview selector dots */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {LIVE_PREVIEWS.map((p, idx) => (
                    <button
                      key={p.domain}
                      type="button"
                      aria-label={isRtl ? p.arTitle : p.enTitle}
                      onClick={() => setPreviewIdx(idx)}
                      className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                      style={{
                        width: idx === previewIdx ? "22px" : "8px",
                        backgroundColor:
                          idx === previewIdx ? "var(--brand-cyan)" : "rgba(255,255,255,0.22)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
