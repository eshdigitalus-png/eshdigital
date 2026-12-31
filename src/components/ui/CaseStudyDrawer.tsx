"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { X, ArrowUpRight, Check } from "lucide-react";
import type { Locale } from "@/config/site";
import type { ProjectRecord } from "@/data/projects";
import type { LocaleDictionary } from "@/data/locales/types";

interface CaseStudyDrawerProps {
  project: ProjectRecord | null;
  locale: Locale;
  labels: LocaleDictionary["work"]["drawerLabels"];
  onClose: () => void;
}

export function CaseStudyDrawer({
  project,
  locale,
  labels,
  onClose,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project || typeof document === "undefined") return null;

  const content = locale === "ar" ? project.ar : project.en;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
    >
      {/* Dimmed backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label={labels.close}
        className="absolute inset-0 bg-[#03050A]/72 backdrop-blur-sm cursor-pointer"
      />

      {/* Slide-in Editorial Sheet */}
      <div className="relative z-10 h-full w-full max-w-[660px] bg-[#F3F5F8] text-[#09101C] overflow-y-auto shadow-2xl border-s border-[#09101C]/15">
        {/* Sticky drawer header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#F3F5F8]/95 backdrop-blur-md border-b border-[#09101C]/12 px-6 py-5 sm:px-9">
          <div className="flex items-center gap-3">
            <span
              dir="ltr"
              className="font-mono-index text-[11px] font-semibold"
              style={{ color: "var(--brand-blue-light-ui)" }}
            >
              {project.index}
            </span>
            <span className="font-mono-index text-[10.5px] uppercase text-[#445368]">
              {labels.founderBadge}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 border border-[#09101C]/18 px-3 py-1.5 text-[12px] font-medium text-[#09101C] hover:bg-[#09101C] hover:text-white transition-colors cursor-pointer"
          >
            <span>{labels.close}</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-8 sm:px-9 sm:py-10 space-y-8">
          <div className="border-b border-[#09101C]/12 pb-7">
            <p className="text-[12.5px] font-medium text-[#445368]">{content.tag}</p>
            <h3 className="font-display mt-2 text-[32px] sm:text-[42px] font-bold leading-[1.06] text-[#09101C]">
              {content.title}
            </h3>
            <p className="mt-2.5 text-[16px] text-[#334155]">{content.subtitle}</p>
          </div>

          <div className="space-y-7 divide-y divide-[#09101C]/10">
            <section className="pt-1">
              <h4
                className="font-mono-index text-[11px] font-semibold uppercase mb-2.5"
                style={{ color: "var(--brand-blue-light-ui)" }}
              >
                {labels.nature}
              </h4>
              <p className="text-[15px] leading-[1.7] text-[#334155]">{content.nature}</p>
            </section>

            <section className="pt-6">
              <h4
                className="font-mono-index text-[11px] font-semibold uppercase mb-2.5"
                style={{ color: "var(--brand-blue-light-ui)" }}
              >
                {labels.problem}
              </h4>
              <p className="text-[15px] leading-[1.7] text-[#334155]">{content.problem}</p>
            </section>

            <section className="pt-6">
              <h4
                className="font-mono-index text-[11px] font-semibold uppercase mb-2.5"
                style={{ color: "var(--brand-blue-light-ui)" }}
              >
                {labels.solution}
              </h4>
              <p className="text-[15px] leading-[1.7] text-[#334155]">{content.solution}</p>
            </section>

            <section className="pt-6">
              <h4
                className="font-mono-index text-[11px] font-semibold uppercase mb-3"
                style={{ color: "var(--brand-blue-light-ui)" }}
              >
                {labels.features}
              </h4>
              <ul className="space-y-2.5">
                {content.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-[14.5px] text-[#09101C]">
                    <Check
                      className="h-4 w-4 shrink-0 mt-1"
                      style={{ color: "var(--brand-blue-light-ui)" }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="pt-6">
              <h4
                className="font-mono-index text-[11px] font-semibold uppercase mb-2.5"
                style={{ color: "var(--brand-blue-light-ui)" }}
              >
                {labels.experience}
              </h4>
              <p className="text-[15px] leading-[1.7] text-[#334155]">{content.experience}</p>
            </section>
          </div>

          {project.url && (
            <div className="pt-6 border-t border-[#09101C]/12">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#09101C] px-6 py-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0B4FD6]"
              >
                <span>{content.visitLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
              </a>
              <p dir="ltr" className="mt-2.5 font-mono-index text-[11px] text-[#64748B]">
                {project.url}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
