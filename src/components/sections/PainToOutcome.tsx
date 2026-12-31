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

export function PainToOutcome({ locale, dict }: PainToOutcomeProps) {
  const isRtl = locale === "ar";
  const { scrollTo } = useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const pinnedRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const prevIdxRef = useRef(0);

  const total = dict.shifts.length;
  const active = dict.shifts[activeIndex] ?? dict.shifts[0];
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const section = sectionRef.current;
    const pinned = pinnedRef.current;
    if (!section || !pinned) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const st = ScrollTrigger.create({
        trigger: section,
        pin: pinned,
        start: "top top",
        end: "+=260%",
        scrub: 0.3,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(total - 1, Math.floor(self.progress * total));
          if (idx !== prevIdxRef.current) {
            prevIdxRef.current = idx;
            setActiveIndex(idx);
          }
        },
      });
      triggerRef.current = st;
    });

    return () => {
      triggerRef.current = null;
      mm.revert();
    };
  }, [total]);

  const jumpTo = (idx: number) => {
    prevIdxRef.current = idx;
    setActiveIndex(idx);
    const st = triggerRef.current;
    if (st) {
      scrollTo(st.start + (st.end - st.start) * ((idx + 0.22) / total));
    }
  };

  return (
    <section
      id="reality"
      ref={sectionRef}
      data-theme="light"
      className="relative z-20 bg-[#F6F8FB] text-[#09101C]"
    >
      {/* Desktop: Museum-quiet pinned single-story focus */}
      <div
        ref={pinnedRef}
        className="hidden md:flex min-h-[100svh] flex-col items-center justify-center px-8 py-20"
      >
        <div className="mx-auto max-w-[1060px] w-full text-center">
          <p
            className="text-[13.5px] font-bold mb-4"
            style={{ color: "var(--brand-blue-light-ui)" }}
          >
            {dict.label}
          </p>

          <h2
            className="font-display font-extrabold text-[#09101C] mx-auto max-w-[18ch]"
            style={{
              fontSize: "clamp(2.4rem, 5vw, 4.4rem)",
              lineHeight: isRtl ? 1.2 : 1.02,
            }}
          >
            {dict.headline}
          </h2>

          {/* Single serene Before → After transformation moment */}
          <div
            key={active.index}
            className="animate-soft-rise mt-16 mx-auto max-w-[920px] flex flex-col items-center"
          >
            <div className="flex items-center gap-3 text-[13.5px] font-semibold text-[#64748B]">
              <span>{dict.beforeLabel}</span>
              <span className="h-px w-8 bg-[#CBD5E1]" />
              <span className="tabular-nums text-[#09101C]" dir="ltr">
                {active.index} / 0{total}
              </span>
              <span className="h-px w-8 bg-[#CBD5E1]" />
              <span style={{ color: "var(--brand-blue-light-ui)" }}>
                {dict.afterLabel}
              </span>
            </div>

            <p className="mt-8 text-[24px] lg:text-[28px] font-semibold text-[#94A3B8] line-through decoration-[#94A3B8]/60">
              {active.before}
            </p>

            <div
              className="my-6 inline-flex h-12 w-12 items-center justify-center rounded-full"
              style={{
                backgroundColor: "rgba(11, 83, 217, 0.08)",
                color: "var(--brand-blue-light-ui)",
              }}
            >
              <DirArrow className="h-5 w-5" />
            </div>

            <h3
              className="font-display font-extrabold text-[#09101C] max-w-[20ch]"
              style={{
                fontSize: "clamp(2.1rem, 4.2vw, 3.6rem)",
                lineHeight: isRtl ? 1.22 : 1.06,
              }}
            >
              {active.after}
            </h3>

            <p className="mt-5 max-w-[46ch] text-[18px] leading-[1.7] text-[#475569]">
              {active.detail}
            </p>
          </div>

          {/* Calm centered indicator dots (clickable!) */}
          <div className="mt-14 flex items-center justify-center gap-2.5">
            {dict.shifts.map((s, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={s.index}
                  type="button"
                  aria-label={`${s.index}: ${s.after}`}
                  onClick={() => jumpTo(idx)}
                  className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: isActive ? "36px" : "8px",
                    backgroundColor: isActive
                      ? "var(--brand-blue-light-ui)"
                      : "rgba(9, 16, 28, 0.14)",
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile: Airy vertical story cards */}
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
