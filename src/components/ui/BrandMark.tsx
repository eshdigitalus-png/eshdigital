"use client";

import React from "react";
import { siteConfig } from "@/config/site";

interface BrandMarkProps {
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Header lockup powered by the user's crisp transparent `ESH-Digital.png`
 * (optimized to retina WebP `header-lockup.webp`).
 * Adapts smoothly over light sections with a sleek obsidian capsule so the
 * bright white/cyan wordmark stays 100% sharp and readable on every band.
 */
export function BrandMark({ tone = "dark", className = "" }: BrandMarkProps) {
  const isLight = tone === "light";

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center select-none transition-all duration-300 ${
        isLight
          ? "rounded-xl bg-[#050A14] px-3 py-1.5 shadow-[0_6px_18px_rgba(9,16,28,0.16)] ring-1 ring-[#09101C]/10"
          : "px-0 py-0 bg-transparent"
      } ${className}`}
      aria-label="ESH DIGITAL"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={siteConfig.assets.headerLockup}
        alt="ESH DIGITAL — إي إس إتش ديجيتال"
        className={`w-auto object-contain transition-all duration-300 ${
          isLight ? "h-8 sm:h-9" : "h-10 sm:h-11"
        }`}
      />
    </span>
  );
}
