"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { siteConfig, type Locale } from "@/config/site";
import type { LocaleDictionary } from "@/data/locales/types";
import { useSmoothScroll } from "@/components/motion/LenisProvider";

interface FinaleStageProps {
  locale: Locale;
  dict: LocaleDictionary["finale"];
}

export function FinaleStage({ locale, dict }: FinaleStageProps) {
  const isRtl = locale === "ar";
  const { scrollTo } = useSmoothScroll();
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const activeChannels = Object.entries(siteConfig.channels).filter(
    ([, cfg]) => cfg.ready
  );

  return (
    <section
      id="contact"
      data-theme="dark"
      className="relative z-10 min-h-[92svh] flex flex-col justify-between pt-28 pb-12 sm:pt-36 px-5 sm:px-8 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(3,5,10,0.34) 0%, rgba(3,5,10,0.82) 66%, rgba(3,5,10,0.97) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[980px] my-auto flex flex-col items-center">
        {/* Full pristine bilingual ESH DIGITAL lockup — TRUE transparent alpha, ZERO black box over WebGL */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={siteConfig.assets.lockupScreen}
          alt="ESH DIGITAL — إي إس إتش ديجيتال"
          className="w-full max-w-[540px] sm:max-w-[640px] h-auto object-contain mb-6 drop-shadow-[0_0_40px_rgba(99,217,239,0.18)]"
        />

        <h2
          className="font-display font-extrabold text-[#F2F6FC]"
          style={{
            fontSize: "clamp(2.4rem, 5.8vw, 4.8rem)",
            lineHeight: isRtl ? 1.2 : 1.02,
          }}
        >
          {dict.headline}
        </h2>

        <p className="mt-4 max-w-[46ch] text-[17px] sm:text-[18.5px] leading-[1.7] text-[#B0C2D8]">
          {dict.subline}
        </p>

        <button
          type="button"
          onClick={() => scrollTo("#prototype")}
          className="group mt-9 inline-flex items-center gap-2.5 rounded-full px-9 py-4.5 text-[15.5px] font-bold text-[#03050A] shadow-[0_0_50px_rgba(99,217,239,0.32)] transition-all duration-200 hover:scale-[1.03] hover:brightness-110 active:scale-[0.98] cursor-pointer"
          style={{ backgroundColor: "var(--brand-cyan)" }}
        >
          <span>{dict.cta}</span>
          <ArrowIcon className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
        </button>
      </div>

      <footer className="relative z-10 mt-20 mx-auto w-full max-w-[1220px] pt-8 border-t border-white/[0.1] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] text-[#8FA4BE]">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
          <span className="font-bold text-[#F2F6FC]" dir="ltr">
            {siteConfig.brand.domain}
          </span>
          <a
            href={`mailto:${siteConfig.brand.email}`}
            dir="ltr"
            className="text-[#63D9EF] hover:text-white transition-colors"
          >
            {siteConfig.brand.email}
          </a>
          {activeChannels.map(([key, channel]) => (
            <span key={key} className="text-[#DFEAEF]">
              {channel.label}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-5 text-[13px]">
          <Link href="/privacy" className="hover:text-white transition-colors">
            {dict.privacy}
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            {dict.terms}
          </Link>
          <span className="text-[#64748B]">{dict.copyright}</span>
        </div>
      </footer>
    </section>
  );
}
