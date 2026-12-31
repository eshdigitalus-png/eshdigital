import React from "react";
import type { Locale } from "@/config/site";
import { getDictionary } from "@/data/locales";
import { LenisProvider } from "@/components/motion/LenisProvider";
import { CinematicStage } from "@/components/three/CinematicStage";
import { AmbientCursor } from "@/components/ui/AmbientCursor";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { Preloader } from "@/components/sections/Preloader";
import { HeroStage } from "@/components/sections/HeroStage";
import { WorkStage } from "@/components/sections/WorkStage";
import { ServicesStage } from "@/components/sections/ServicesStage";
import { PainToOutcome } from "@/components/sections/PainToOutcome";
import { PrototypeStage } from "@/components/sections/PrototypeStage";
import { FaqStage } from "@/components/sections/FaqStage";
import { FinaleStage } from "@/components/sections/FinaleStage";

interface HomeViewProps {
  locale: Locale;
}

/**
 * Trust-first narrative sequence:
 * 01 Hero (2-second clarity + live real proof window)
 * 02 Real Work (yemenrussia.com real screenshot + Gobah Tech giant showcases)
 * 03 Services Bento (all 5 systems scannable at a glance)
 * 04 Reality Track (horizontal GSAP cinema scroll 01 -> 08)
 * 05 Prototype Studio (split 4-step promise + 3-step composer)
 * 06 FAQ Editorial (sticky search/categories + all 33 honest answers)
 * 07 Finale (full bilingual lockup soaring over living WebGL sculpture)
 */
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
        <HeroStage locale={locale} />
        <WorkStage locale={locale} dict={dict.work} />
        <ServicesStage locale={locale} dict={dict.services} />
        <PainToOutcome locale={locale} dict={dict.reality} />
        <PrototypeStage
          locale={locale}
          dict={dict.prototype}
          audienceLabels={[
            ...dict.hero.audiences.map((a) => ({
              key: a.key,
              label: a.label,
            })),
            {
              key: "wedding",
              label: locale === "ar" ? "دعوات زفاف ومناسبات" : "Wedding Invitations",
            },
          ]}
        />
        <FaqStage locale={locale} dict={dict.faq} />
        <FinaleStage locale={locale} dict={dict.finale} />
      </main>
    </LenisProvider>
  );
}
