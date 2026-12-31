"use client";

import React, { useState } from "react";
import { ArrowUpLeft, ArrowUpRight, ExternalLink, CheckCircle2, Code2, Network, Layers } from "lucide-react";
import type { Locale } from "@/config/site";
import { getVerifiedProjects, type ProjectRecord } from "@/data/projects";
import type { LocaleDictionary } from "@/data/locales/types";
import { CaseStudyDrawer } from "@/components/ui/CaseStudyDrawer";
import { TiltCard } from "@/components/ui/TiltCard";

interface WorkStageProps {
  locale: Locale;
  dict: LocaleDictionary["work"];
}

/**
 * Full-width alternating editorial trust showcases — placed RIGHT AFTER THE HERO
 * so business owners immediately see real verified work built by our founder.
 */
function WorkFrame({ project, locale }: { project: ProjectRecord; locale: Locale }) {
  const isYemen = project.id === "yemeni-community-moscow";

  if (isYemen) {
    return (
      <div className="rounded-[24px] bg-[#0B1220] p-3 sm:p-4 shadow-[0_28px_70px_rgba(9,16,28,0.18)]">
        <div className="flex items-center justify-between px-2.5 pb-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#63D9EF]" />
          </div>
          <span className="text-[12px] font-medium text-[#93A6C1]" dir="ltr">
            yemenrussia.com/ar
          </span>
        </div>
        <div className="overflow-hidden rounded-[16px] bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/work/yemenrussia.webp"
            alt={locale === "ar" ? "لقطة حقيقية من موقع الجالية اليمنية في موسكو" : "Live screenshot of Yemeni Community in Moscow"}
            width={1200}
            height={1068}
            loading="lazy"
            className="w-full h-[260px] sm:h-[380px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
          />
        </div>
      </div>
    );
  }

  // Gobah Tech — honest high-craft platform preview card reflecting real software & network engineering identity
  return (
    <div
      className="rounded-[24px] p-3 sm:p-4 shadow-[0_28px_70px_rgba(9,16,28,0.18)]"
      style={{
        background: "linear-gradient(155deg, #071224 0%, #030710 100%)",
      }}
    >
      <div className="flex items-center justify-between px-2.5 pb-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#63D9EF]" />
        </div>
        <span className="text-[12px] font-medium text-[#93A6C1]" dir="ltr">
          gobah-tech.ru/ar
        </span>
      </div>

      <div className="rounded-[16px] border border-white/[0.1] bg-[#040914] p-7 sm:p-10 min-h-[260px] sm:min-h-[380px] flex flex-col justify-between relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -end-20 h-64 w-64 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(99,217,239,0.22) 0%, transparent 68%)",
          }}
        />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#63D9EF]/30 bg-[#63D9EF]/10 px-3.5 py-1 text-[12px] font-semibold text-[#63D9EF]">
            {locale === "ar" ? "هندسة برمجيات وشبكات" : "Software & Network Engineering"}
          </span>
          <h4 className="font-display mt-5 text-[30px] sm:text-[42px] font-extrabold text-[#F2F6FC] leading-[1.15]">
            Gobah Tech
          </h4>
          <p className="mt-2 text-[16px] sm:text-[18px] text-[#A3B5CC] max-w-[36ch]">
            {locale === "ar"
              ? "منصة عصام جوبح الشخصية لاستعراض الخدمات التقنية، الخبرات، والمشاريع المنفّذة."
              : "Personal software & network engineering platform presenting services, background, and prior work."}
          </p>
        </div>

        <div className="relative z-10 mt-8 grid grid-cols-3 gap-3">
          {[
            { icon: Code2, label: locale === "ar" ? "تطوير برمجي" : "Software" },
            { icon: Network, label: locale === "ar" ? "هندسة شبكات" : "Networks" },
            { icon: Layers, label: locale === "ar" ? "معرض أعمال" : "Portfolio" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-3.5 flex flex-col items-start gap-2"
            >
              <Icon className="h-4.5 w-4.5 text-[#63D9EF]" aria-hidden="true" />
              <span className="text-[12.5px] font-semibold text-[#DFEAEF]">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function WorkStage({ locale, dict }: WorkStageProps) {
  const isRtl = locale === "ar";
  const verifiedProjects = getVerifiedProjects();
  // Display Yemeni Community first (live real screenshot front-and-center for immediate trust!)
  const ordered = [...verifiedProjects].sort((a, b) =>
    a.id === "yemeni-community-moscow" ? -1 : b.id === "yemeni-community-moscow" ? 1 : 0
  );

  const [selected, setSelected] = useState<ProjectRecord | null>(null);
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="work"
      data-theme="light"
      className="relative z-20 bg-[#F6F8FB] text-[#09101C] py-24 sm:py-32 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Sharp editorial heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#09101C]/10">
          <div>
            <p
              className="text-[13.5px] font-bold mb-2.5"
              style={{ color: "var(--brand-blue-light-ui)" }}
            >
              {isRtl ? "دليل حقيقي على الجودة" : "Verified Founder Work"}
            </p>
            <h2
              className="font-display font-extrabold text-[#09101C]"
              style={{
                fontSize: "clamp(2.25rem, 4.8vw, 4rem)",
                lineHeight: isRtl ? 1.2 : 1.04,
              }}
            >
              {dict.headline}
            </h2>
          </div>

          <p className="max-w-[44ch] text-[16px] leading-[1.7] text-[#475569]">
            {dict.subline}
          </p>
        </div>

        {/* Alternating giant showcases */}
        <div className="mt-16 space-y-20 sm:space-y-28">
          {ordered.map((project, idx) => {
            const c = locale === "ar" ? project.ar : project.en;
            const reverse = idx % 2 === 1;

            return (
              <div
                key={project.id}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Giant Visual Frame (7 cols) */}
                <div className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
                  <TiltCard className="rounded-[24px]" intensity={4}>
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="block w-full text-start cursor-pointer"
                      aria-label={c.title}
                    >
                      <WorkFrame project={project} locale={locale} />
                    </button>
                  </TiltCard>
                </div>

                {/* Crisp Editorial Story (5 cols) */}
                <div className={`lg:col-span-5 text-start ${reverse ? "lg:order-1" : ""}`}>
                  <span
                    className="inline-flex items-center gap-2 text-[13px] font-bold"
                    style={{ color: "var(--brand-blue-light-ui)" }}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {isRtl ? "مشروع منشور للمؤسس" : "Verified Live Build"}
                  </span>

                  <h3 className="font-display mt-3 text-[30px] sm:text-[40px] font-extrabold text-[#09101C] leading-[1.16]">
                    {c.title}
                  </h3>

                  <p className="mt-3 text-[16.5px] leading-[1.72] text-[#475569]">
                    {c.nature}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-[14.5px] font-semibold text-[#09101C]">
                    {c.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: "var(--brand-blue-light-ui)" }}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#09101C] px-6 py-3.5 text-[14px] font-bold text-white transition-colors hover:bg-[#0B53D9] cursor-pointer"
                    >
                      <span>{dict.inspectLabel}</span>
                      <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[14px] font-bold text-[#475569] hover:text-[#0B53D9] transition-colors"
                      >
                        <span dir="ltr">{project.url.replace("https://", "").replace("/ar", "")}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <CaseStudyDrawer
        project={selected}
        locale={locale}
        labels={dict.drawerLabels}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
