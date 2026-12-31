"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/config/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CircuitRailProps {
  locale: Locale;
}

const RAIL_STOPS = [
  { id: "hero", label: "01" },
  { id: "reality", label: "02" },
  { id: "services", label: "03" },
  { id: "work", label: "04" },
  { id: "prototype", label: "05" },
  { id: "faq", label: "06" },
  { id: "contact", label: "07" },
];

export function CircuitRail({ locale }: CircuitRailProps) {
  const isRtl = locale === "ar";
  const pathRef = useRef<SVGPathElement | null>(null);
  const mobileBarRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightSurface, setIsLightSurface] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pathEl = pathRef.current;
    const barEl = mobileBarRef.current;

    const ctx = gsap.context(() => {
      if (pathEl) {
        const length = pathEl.getTotalLength();
        gsap.set(pathEl, {
          strokeDasharray: length,
          strokeDashoffset: prefersReducedMotion ? 0 : length,
        });

        if (!prefersReducedMotion) {
          gsap.to(pathEl, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.35,
            },
          });
        }
      }

      if (barEl && !prefersReducedMotion) {
        gsap.set(barEl, { scaleX: 0, transformOrigin: isRtl ? "right center" : "left center" });
        gsap.to(barEl, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        });
      }

      RAIL_STOPS.forEach((stop, idx) => {
        const el = document.getElementById(stop.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => {
            setActiveIndex(idx);
            setIsLightSurface(el.dataset.theme === "light");
          },
          onEnterBack: () => {
            setActiveIndex(idx);
            setIsLightSurface(el.dataset.theme === "light");
          },
        });
      });
    });

    return () => ctx.revert();
  }, [isRtl]);

  const railPath =
    "M 18 0 L 18 72 L 10 80 L 10 156 L 18 164 L 18 236 L 10 244 L 10 322 L 18 330 L 18 400";
  const accentColor = isLightSurface ? "var(--brand-blue-light-ui)" : "var(--brand-cyan)";

  return (
    <>
      <div
        className="fixed top-0 inset-x-0 z-50 h-[2px] md:hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          ref={mobileBarRef}
          className="h-full w-full"
          style={{ backgroundColor: accentColor }}
        />
      </div>

      <aside
        className={`fixed top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-3 pointer-events-none ${
          isRtl ? "left-5" : "right-5"
        }`}
        aria-hidden="true"
      >
        <span
          className="font-mono-index text-[10px] font-medium tabular-nums transition-colors duration-300"
          style={{ color: isLightSurface ? "#445368" : "#8EA3BF" }}
        >
          {RAIL_STOPS[activeIndex]?.label ?? "01"}
        </span>

        <div className="relative h-[300px] w-[26px]">
          <svg
            viewBox="0 0 28 400"
            preserveAspectRatio="none"
            fill="none"
            className={`h-full w-full ${isRtl ? "-scale-x-100" : ""}`}
          >
            <path
              d={railPath}
              stroke={isLightSurface ? "rgba(9,16,28,0.14)" : "rgba(255,255,255,0.12)"}
              strokeWidth="1.2"
              strokeLinecap="square"
            />
            <path
              ref={pathRef}
              d={railPath}
              stroke={accentColor}
              strokeWidth="1.5"
              strokeLinecap="square"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col justify-between py-[2px] items-center">
            {RAIL_STOPS.map((stop, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx < activeIndex;
              return (
                <span
                  key={stop.id}
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: isActive ? "6px" : "3.5px",
                    height: isActive ? "6px" : "3.5px",
                    backgroundColor:
                      isActive || isPassed
                        ? accentColor
                        : isLightSurface
                          ? "rgba(9,16,28,0.18)"
                          : "rgba(255,255,255,0.22)",
                  }}
                />
              );
            })}
          </div>
        </div>

        <span
          className="font-mono-index text-[10px] tabular-nums transition-colors duration-300"
          style={{ color: isLightSurface ? "#8EA3BF" : "#4A5B73" }}
        >
          07
        </span>
      </aside>
    </>
  );
}
