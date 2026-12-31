"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { siteConfig } from "@/config/site";
import type { LocaleDictionary } from "@/data/locales/types";

interface PreloaderProps {
  dict: LocaleDictionary["preloader"];
}

let hasPlayedOnce = false;

export function Preloader({ dict }: PreloaderProps) {
  const [visible, setVisible] = useState(!hasPlayedOnce);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const emblemRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (hasPlayedOnce) {
      setVisible(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      hasPlayedOnce = true;
      setVisible(false);
      return;
    }

    hasPlayedOnce = true;

    const curtain = curtainRef.current;
    const bar = barRef.current;
    const emblem = emblemRef.current;
    if (!curtain || !bar || !emblem) {
      setVisible(false);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(emblem, { opacity: 0, scale: 0.92, y: 12 });

      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.to(emblem, { opacity: 1, scale: 1, y: 0, duration: 0.44, ease: "power3.out" }, 0.04)
        .to(bar, { scaleX: 1, duration: 0.72, ease: "power3.inOut" }, 0.1)
        .to(
          curtain,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.54,
            ease: "power3.inOut",
          },
          0.86
        );
    }, curtainRef);

    return () => ctx.revert();
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={curtainRef}
      onClick={() => setVisible(false)}
      role="status"
      aria-label={dict.label}
      className="preloader-curtain fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#000000] px-6 cursor-pointer"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div ref={emblemRef} className="flex flex-col items-center">
        {/* VFX pure-black screen-blend emblem: zero visible border or halo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={siteConfig.assets.emblemScreen}
          alt="ESH DIGITAL"
          className="h-28 sm:h-36 w-auto object-contain"
        />
      </div>

      <div className="mt-6 w-[180px] sm:w-[220px]" dir="ltr">
        <div className="h-[1.5px] w-full bg-white/[0.1] overflow-hidden rounded-full">
          <div
            ref={barRef}
            className="h-full w-full rounded-full"
            style={{ backgroundColor: "var(--brand-cyan)" }}
          />
        </div>
      </div>
    </div>
  );
}
