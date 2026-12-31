"use client";

import React, { useMemo, useState } from "react";
import { Search, Plus, Minus, X } from "lucide-react";
import type { Locale } from "@/config/site";
import { faqCategories, type FaqCategoryId } from "@/data/faqs";
import type { LocaleDictionary } from "@/data/locales/types";

interface FaqStageProps {
  locale: Locale;
  dict: LocaleDictionary["faq"];
}

export function FaqStage({ locale, dict }: FaqStageProps) {
  const isRtl = locale === "ar";
  const [activeTab, setActiveTab] = useState<FaqCategoryId | "all">("trust");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>("trust-1");

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = faqCategories.flatMap((cat) =>
      cat.items.map((item) => ({
        ...item,
        catId: cat.id,
        catLabel: cat.label[locale],
      }))
    );

    if (q) {
      return pool.filter(
        (item) =>
          item.question[locale].toLowerCase().includes(q) ||
          item.answer[locale].toLowerCase().includes(q)
      );
    }
    if (activeTab === "all") return pool;
    return pool.filter((item) => item.catId === activeTab);
  }, [activeTab, locale, query]);

  return (
    <section
      id="faq"
      data-theme="light"
      className="relative z-20 bg-[#F6F8FB] text-[#09101C] py-28 sm:py-36 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Sticky Start Column: Title, Search, Vertical Categories */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 text-start">
          <p
            className="text-[13.5px] font-bold mb-2.5"
            style={{ color: "var(--brand-blue-light-ui)" }}
          >
            {dict.label}
          </p>
          <h2
            className="font-display font-extrabold text-[#09101C]"
            style={{
              fontSize: "clamp(2rem, 3.8vw, 3.1rem)",
              lineHeight: isRtl ? 1.2 : 1.08,
            }}
          >
            {dict.headline}
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.7] text-[#475569]">
            {dict.subline}
          </p>

          <div className="mt-7 relative">
            <Search className="h-4.5 w-4.5 text-[#64748B] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.searchPlaceholder}
              className="w-full rounded-2xl border border-[#09101C]/12 bg-white ps-11 pe-11 py-3 text-[14.5px] text-[#09101C] placeholder:text-[#94A3B8] shadow-[0_4px_18px_rgba(9,16,28,0.03)] focus:border-[#0B53D9] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label={dict.clearSearch}
                onClick={() => setQuery("")}
                className="absolute top-1/2 -translate-y-1/2 end-4 text-[#64748B] hover:text-[#09101C] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="mt-6 flex flex-wrap lg:flex-col gap-2"
            role="tablist"
          >
            {faqCategories.map((cat) => {
              const active = !query.trim() && activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setQuery("");
                    setActiveTab(cat.id);
                    setOpenId(cat.items[0]?.id ?? null);
                  }}
                  className={`rounded-xl px-4 py-2.5 text-start text-[14px] font-bold transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? "bg-[#09101C] text-white"
                      : "bg-white text-[#475569] border border-[#09101C]/[0.07] hover:text-[#09101C]"
                  }`}
                >
                  <span>{cat.label[locale]}</span>
                  <span className="text-[12px] opacity-65 tabular-nums" dir="ltr">
                    {cat.items.length}
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              role="tab"
              aria-selected={!query.trim() && activeTab === "all"}
              onClick={() => {
                setQuery("");
                setActiveTab("all");
              }}
              className={`rounded-xl px-4 py-2.5 text-start text-[14px] font-bold transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                !query.trim() && activeTab === "all"
                  ? "bg-[#09101C] text-white"
                  : "bg-white text-[#475569] border border-[#09101C]/[0.07] hover:text-[#09101C]"
              }`}
            >
              <span>{dict.allTab}</span>
              <span className="text-[12px] opacity-65 tabular-nums" dir="ltr">
                33
              </span>
            </button>
          </div>
        </div>

        {/* End Column: Spacious white accordion */}
        <div className="lg:col-span-8">
          <div className="rounded-[26px] bg-white border border-[#09101C]/[0.07] shadow-[0_12px_40px_rgba(9,16,28,0.04)] divide-y divide-[#09101C]/[0.07] px-5 sm:px-9">
            {filteredItems.length === 0 ? (
              <div className="py-14 text-center text-[15.5px] text-[#475569]">
                {dict.noResults}
              </div>
            ) : (
              filteredItems.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-start cursor-pointer"
                    >
                      <span className="font-display text-[17.5px] sm:text-[19.5px] font-bold leading-[1.4] text-[#09101C]">
                        {item.question[locale]}
                      </span>
                      <span
                        className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: isOpen
                            ? "rgba(11,83,217,0.1)"
                            : "rgba(9,16,28,0.04)",
                          color: isOpen ? "var(--brand-blue-light-ui)" : "#475569",
                        }}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-6 pe-6 max-w-[68ch]">
                        <p className="text-[15.5px] leading-[1.8] text-[#475569]">
                          {item.answer[locale]}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <p className="mt-6 text-[13.5px] leading-[1.7] text-[#64748B]">
            {dict.policyNote}
          </p>
        </div>
      </div>
    </section>
  );
}
