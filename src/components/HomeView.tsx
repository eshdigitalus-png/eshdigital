import React from "react";
import type { Locale } from "@/config/site";
import { getDictionary } from "@/data/locales";
import { LenisProvider } from "@/components/motion/LenisProvider";
import { CinematicStage } from "@/components/three/CinematicStage";
import { AmbientCursor } from "@/components/ui/AmbientCursor";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { Preloader } from "@/components/sections/Preloader";
import { HeroStage } from "@/components/sections/HeroStage";
import { PainToOutcome } from "@/components/sections/PainToOutcome";
import { ServicesStage } from "@/components/sections/ServicesStage";
import { WorkStage } from "@/components/sections/WorkStage";
import { PrototypeStage } from "@/components/sections/PrototypeStage";
import { FaqStage } from "@/components/sections/FaqStage";
import { FinaleStage } from "@/components/sections/FinaleStage";

interface HomeViewProps {
  locale: Locale;
}

export function HomeView({ locale }: HomeViewProps) {
  const dict = getDictionary(locale);

  return (
    <LenisProvider>
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[200] focus:rounded-full focus:bg-[#63D9EF] focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#03050A]"
      >
        {locale === "ar" ? "الانتقال إلى المحتوى" : "Skip to content"}
      </a>
      <CinematicStage locale={locale} />
      <AmbientCursor />
      <Preloader dict={dict.preloader} />
      <SiteHeader locale={locale} dict={dict} />
      <main className="relative z-10">
        <HeroStage locale={locale} dict={dict.hero} />
        <PainToOutcome locale={locale} dict={dict.reality} />
        <ServicesStage locale={locale} dict={dict.services} />
        <WorkStage locale={locale} dict={dict.work} />
        <PrototypeStage
          locale={locale}
          dict={dict.prototype}
          audienceLabels={dict.hero.audiences.map((a) => ({
            key: a.key,
            label: a.label,
          }))}
        />
        <FaqStage locale={locale} dict={dict.faq} />
        <FinaleStage locale={locale} dict={dict.finale} />
      </main>
    </LenisProvider>
  );
}
