"use client";

import React, { useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Globe, Code2 } from "lucide-react";
import type { Locale } from "@/config/site";
import { getVerifiedProjects, type ProjectRecord } from "@/data/projects";
import type { LocaleDictionary } from "@/data/locales/types";
import { CaseStudyDrawer } from "@/components/ui/CaseStudyDrawer";
import { TiltCard } from "@/components/ui/TiltCard";

interface WorkStageProps {
  locale: Locale;
  dict: LocaleDictionary["work"];
}

function ProjectVisualPreview({ id, locale }: { id: string; locale: Locale }) {
  const isGobah = id === "gobah-tech";
  return (
    <div
      className="relative h-[220px] sm:h-[260px] rounded-2xl overflow-hidden flex items-center justify-center p-6"
      style={{
        background: isGobah
          ? "radial-gradient(circle at 30% 25%, #163A6E 0%, #07101F 60%, #03050A 100%)"
          : "radial-gradient(circle at 70% 28%, #0E4A6B 0%, #061426 58%, #03050A 100%)",
      }}
    >
      {/* Subtle blueprint line accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(99,217,239,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,217,239,0.22) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Sleek floating preview frame */}
      <div className="relative z-10 w-full max-w-[340px] rounded-xl border border-white/[0.16] bg-[#040914]/80 backdrop-blur-md p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-white/[0.1] pb-3 mb-4">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-[#63D9EF]" />
          </div>
          {isGobah ? (
            <Code2 className="h-4 w-4 text-[#63D9EF]" />
          ) : (
            <Globe className="h-4 w-4 text-[#63D9EF]" />
          )}
        </div>

        <p className="font-display text-[20px] font-extrabold text-[#F2F6FC]">
          {isGobah
            ? "Gobah Tech"
            : locale === "ar"
              ? "الجالية اليمنية في موسكو"
              : "Yemeni Community in Moscow"}
        </p>
        <div className="mt-3 space-y-2">
          <div className="h-2 w-4/5 rounded-full bg-[#63D9EF]/45" />
          <div className="h-2 w-3/5 rounded-full bg-white/15" />
        </div>
        <div className="mt-4 flex gap-2">
          <span className="h-6 flex-1 rounded-md bg-white/[0.06] border border-white/[0.08]" />
          <span className="h-6 flex-1 rounded-md bg-[#63D9EF]/18 border border-[#63D9EF]/30" />
        </div>
      </div>
    </div>
  );
}

export function WorkStage({ locale, dict }: WorkStageProps) {
  const isRtl = locale === "ar";
  const verifiedProjects = getVerifiedProjects();
  const [selected, setSelected] = useState<ProjectRecord | null>(null);
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="work"
      data-theme="light"
      className="relative z-20 bg-[#F6F8FB] text-[#09101C] py-28 sm:py-36 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* Clean centered heading */}
        <div className="text-center max-w-[740px] mx-auto">
          <p
            className="text-[13.5px] font-bold mb-3"
            style={{ color: "var(--brand-blue-light-ui)" }}
          >
            {dict.label}
          </p>
          <h2
            className="font-display font-extrabold text-[#09101C]"
            style={{
              fontSize: "clamp(2.35rem, 5vw, 4.2rem)",
              lineHeight: isRtl ? 1.2 : 1.02,
            }}
          >
            {dict.headline}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.7] text-[#475569]">
            {dict.subline}
          </p>
        </div>

        {/* Two dramatic 3D-tilting visual showcase cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {verifiedProjects.map((project) => {
            const c = locale === "ar" ? project.ar : project.en;
            return (
              <TiltCard key={project.id} className="rounded-[28px]" intensity={5}>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="group w-full h-full rounded-[28px] bg-white p-5 sm:p-6 text-start border border-[#09101C]/[0.07] shadow-[0_14px_45px_rgba(9,16,28,0.05)] transition-shadow duration-300 hover:shadow-[0_26px_70px_rgba(11,83,217,0.14)] cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <ProjectVisualPreview id={project.id} locale={locale} />
                    <div className="px-2 pt-6">
                      <h3 className="font-display text-[26px] sm:text-[30px] font-extrabold text-[#09101C] group-hover:text-[#0B53D9] transition-colors">
                        {c.title}
                      </h3>
                      <p className="mt-2 text-[15.5px] leading-[1.65] text-[#475569]">
                        {c.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="px-2 pt-6 pb-2 flex items-center justify-between">
                    <span
                      className="inline-flex items-center gap-2 text-[14.5px] font-bold"
                      style={{ color: "var(--brand-blue-light-ui)" }}
                    >
                      <span>{dict.inspectLabel}</span>
                      <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </TiltCard>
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
