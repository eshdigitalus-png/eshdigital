"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/config/site";
import type { LocaleDictionary } from "@/data/locales/types";
import { useSmoothScroll } from "@/components/motion/LenisProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface PainToOutcomeProps {
  locale: Locale;
  dict: LocaleDictionary["reality"];
}

/**
 * True GSAP ScrollTrigger horizontal cinema track (ease: "none" per official
 * gsap-scrolltrigger skill) on desktop, paired with ScrollTrigger.batch() vertical
 * stagger cards on mobile (< 768px). Mirrored natively for RTL (/ar).
 */
export function PainToOutcome({ locale, dict }: PainToOutcomeProps) {
  const isRtl = locale === "ar";
  const { scrollTo } = useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const prevIdxRef = useRef(0);

  const total = dict.shifts.length;
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktop, mobile } = context.conditions ?? {};

        if (desktop) {
          const getDistance = () => {
            const overflow = Math.max(0, track.scrollWidth - window.innerWidth + 96);
            return isRtl ? overflow : -overflow;
          };

          // ease: "none" required for 1:1 scroll-to-position horizontal tracking
          const horizontalTween = gsap.to(track, {
            x: getDistance,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              pin,
              start: "top top",
              end: () => `+=${Math.max(1200, Math.abs(getDistance()) * 1.15)}`,
              scrub: 0.65,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (beamRef.current) {
                  gsap.set(beamRef.current, { scaleX: self.progress });
                }
                const next = Math.min(total - 1, Math.round(self.progress * (total - 1)));
                if (next !== prevIdxRef.current) {
                  prevIdxRef.current = next;
                  setActiveIndex(next);
                }
              },
            },
          });

          triggerRef.current = horizontalTween.scrollTrigger ?? null;
        }

        if (mobile) {
          const cards = section.querySelectorAll<HTMLElement>("[data-mobile-shift]");
          ScrollTrigger.batch(cards, {
            start: "top 88%",
            onEnter: (batch) =>
              gsap.fromTo(
                batch,
                { opacity: 0, y: 22 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.55,
                  stagger: 0.08,
                  ease: "power3.out",
                  clearProps: "transform",
                }
              ),
            once: true,
          });
        }
      }
    );

    return () => {
      triggerRef.current = null;
      mm.revert();
    };
  }, [isRtl, total]);

  const jumpTo = (idx: number) => {
    const st = triggerRef.current;
    if (!st) return;
    const progress = idx / Math.max(1, total - 1);
    scrollTo(st.start + (st.end - st.start) * progress);
  };

  return (
    <section
      id="reality"
      ref={sectionRef}
      data-theme="light"
      className="relative z-20 bg-[#F6F8FB] text-[#09101C] overflow-x-clip"
    >
      {/* Desktop: Horizontal Kinetic Cinema Track */}
      <div
        ref={pinRef}
        className="hidden md:flex min-h-[100svh] flex-col justify-between py-24 overflow-hidden"
      >
        <div className="mx-auto w-full max-w-[1320px] px-8 flex items-end justify-between gap-8">
          <div>
            <p
              className="text-[13.5px] font-bold mb-3"
              style={{ color: "var(--brand-blue-light-ui)" }}
            >
              {dict.label}
            </p>
            <h2
              className="font-display font-extrabold text-[#09101C] max-w-[18ch]"
              style={{
                fontSize: "clamp(2.2rem, 4.4vw, 3.8rem)",
                lineHeight: isRtl ? 1.2 : 1.04,
              }}
            >
              {dict.headline}
            </h2>
          </div>

          <p
            dir="ltr"
            className="font-display text-[36px] font-extrabold tabular-nums text-[#09101C] shrink-0"
          >
            {String(activeIndex + 1).padStart(2, "0")}
            <span className="text-[#94A3B8] text-[22px] font-semibold"> / 0{total}</span>
          </p>
        </div>

        {/* Continuous horizontal sliding frames */}
        <div className="my-auto py-8">
          <div
            ref={trackRef}
            className="flex gap-7 px-8 lg:px-16 w-max"
            style={{ willChange: "transform" }}
          >
            {dict.shifts.map((shift, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={shift.index}
                  className={`w-[72vw] max-w-[540px] shrink-0 rounded-[28px] p-9 transition-colors duration-300 border ${
                    isActive
                      ? "bg-white border-[#0B53D9]/30 shadow-[0_24px_70px_rgba(11,83,217,0.1)]"
                      : "bg-white/75 border-[#09101C]/[0.07] shadow-[0_10px_32px_rgba(9,16,28,0.04)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      dir="ltr"
                      className="text-[13px] font-extrabold tabular-nums"
                      style={{ color: "var(--brand-blue-light-ui)" }}
                    >
                      {shift.index}
                    </span>
                    <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#64748B]">
                      <span>{dict.beforeLabel}</span>
                      <DirArrow className="h-3.5 w-3.5 text-[#0B53D9]" />
                      <span style={{ color: "var(--brand-blue-light-ui)" }}>
                        {dict.afterLabel}
                      </span>
                    </span>
                  </div>

                  <p className="mt-7 text-[19px] font-semibold text-[#94A3B8] line-through decoration-[#94A3B8]/60">
                    {shift.before}
                  </p>

                  <h3 className="font-display mt-4 text-[28px] lg:text-[32px] font-extrabold leading-[1.2] text-[#09101C]">
                    {shift.after}
                  </h3>

                  <p className="mt-4 text-[16px] leading-[1.7] text-[#475569]">
                    {shift.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Continuous flowing energy rail + clickable jump dots */}
        <div className="mx-auto w-full max-w-[1320px] px-8">
          <div className="h-[3px] w-full rounded-full bg-[#09101C]/[0.08] overflow-hidden">
            <div
              ref={beamRef}
              className={`h-full w-full rounded-full ${isRtl ? "origin-right" : "origin-left"}`}
              style={{
                background: "linear-gradient(90deg, #0B53D9 0%, #63D9EF 100%)",
                transform: "scaleX(0.08)",
                willChange: "transform",
              }}
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-2">
            {dict.shifts.map((s, idx) => (
              <button
                key={s.index}
                type="button"
                onClick={() => jumpTo(idx)}
                className="text-[12px] font-bold tabular-nums px-2 py-1 rounded-md transition-colors cursor-pointer"
                style={{
                  color: idx === activeIndex ? "var(--brand-blue-light-ui)" : "#94A3B8",
                }}
              >
                {s.index}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: Airy vertical cards with ScrollTrigger.batch() reveals */}
      <div className="md:hidden px-5 py-20">
        <div className="text-center mb-12">
          <p
            className="text-[13px] font-bold mb-2.5"
            style={{ color: "var(--brand-blue-light-ui)" }}
          >
            {dict.label}
          </p>
          <h2 className="font-display text-[32px] font-extrabold leading-[1.2] text-[#09101C]">
            {dict.headline}
          </h2>
        </div>

        <div className="space-y-4">
          {dict.shifts.map((s) => (
            <div
              key={s.index}
              data-mobile-shift
              className="rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(9,16,28,0.04)] border border-[#09101C]/[0.06]"
            >
              <div className="flex items-center justify-between text-[12px] font-bold">
                <span className="text-[#94A3B8] line-through">{s.before}</span>
                <span
                  dir="ltr"
                  className="tabular-nums shrink-0 ms-2"
                  style={{ color: "var(--brand-blue-light-ui)" }}
                >
                  {s.index}
                </span>
              </div>
              <h3 className="font-display mt-3 text-[21px] font-extrabold leading-[1.3] text-[#09101C]">
                {s.after}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-[#475569]">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
