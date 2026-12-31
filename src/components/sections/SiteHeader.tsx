"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/config/site";
import type { LocaleDictionary } from "@/data/locales/types";
import { BrandMark } from "@/components/ui/BrandMark";
import { useSmoothScroll } from "@/components/motion/LenisProvider";

interface SiteHeaderProps {
  locale: Locale;
  dict: LocaleDictionary;
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const isRtl = locale === "ar";
  const { scrollTo } = useSmoothScroll();
  const [surface, setSurface] = useState<"dark" | "light">("dark");
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  const altLocaleHref = locale === "en" ? `/ar${activeHash}` : `/${activeHash}`;
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    const updateSurface = () => {
      setIsScrolled(window.scrollY > 28);
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("section[data-theme]")
      );
      const probeY = 120;
      let detected: "dark" | "light" = "dark";
      let hash = "";

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          detected = sec.dataset.theme === "light" ? "light" : "dark";
          if (sec.id && sec.id !== "hero") hash = `#${sec.id}`;
          break;
        }
      }
      setSurface(detected);
      setActiveHash(hash);
    };

    updateSurface();
    window.addEventListener("scroll", updateSurface, { passive: true });
    window.addEventListener("resize", updateSurface, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateSurface);
      window.removeEventListener("resize", updateSurface);
    };
  }, []);

  const navItems = [
    { label: dict.nav.services, target: "#services" },
    { label: dict.nav.work, target: "#work" },
    { label: dict.nav.process, target: "#prototype" },
    { label: dict.nav.faq, target: "#faq" },
  ];

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(target);
  };

  const isLight = surface === "light";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isLight
            ? "bg-[#F6F8FB]/90 backdrop-blur-lg border-b border-[#09101C]/8"
            : "bg-[#03050A]/75 backdrop-blur-lg border-b border-white/[0.07]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          onClick={(e) => handleNav(e, "#hero")}
          className="flex items-center shrink-0 focus-visible:outline-offset-4"
        >
          <BrandMark tone={isLight ? "light" : "dark"} />
        </a>

        <nav
          className="hidden md:flex items-center gap-8"
          aria-label={locale === "en" ? "Primary navigation" : "التنقل الرئيسي"}
        >
          {navItems.map((item) => (
            <a
              key={item.target}
              href={item.target}
              onClick={(e) => handleNav(e, item.target)}
              className={`text-[14px] font-medium transition-colors duration-200 ${
                isLight
                  ? "text-[#475569] hover:text-[#09101C]"
                  : "text-[#A3B5CC] hover:text-[#F2F6FC]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href={altLocaleHref}
            scroll={false}
            aria-label={dict.nav.switchAria}
            className={`text-[13.5px] font-semibold px-2 py-1 transition-colors duration-200 ${
              isLight
                ? "text-[#475569] hover:text-[#09101C]"
                : "text-[#93A6C1] hover:text-[#63D9EF]"
            }`}
          >
            {dict.nav.switchLabel}
          </Link>

          <a
            href="#prototype"
            onClick={(e) => handleNav(e, "#prototype")}
            className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13.5px] font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
            style={{
              backgroundColor: isLight ? "#09101C" : "var(--brand-cyan)",
              color: isLight ? "#FFFFFF" : "#03050A",
            }}
          >
            <span>{dict.nav.cta}</span>
            <ArrowIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2.5">
          <Link
            href={altLocaleHref}
            scroll={false}
            aria-label={dict.nav.switchAria}
            className={`text-[13px] font-semibold px-2.5 py-1.5 rounded-full border ${
              isLight
                ? "border-[#09101C]/15 text-[#09101C]"
                : "border-white/[0.16] text-[#F2F6FC]"
            }`}
          >
            {locale === "en" ? "ع" : "EN"}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? dict.nav.menuClose : dict.nav.menuOpen}
            aria-expanded={menuOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              isLight
                ? "border-[#09101C]/15 text-[#09101C]"
                : "border-white/[0.16] text-[#F2F6FC]"
            }`}
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className={`md:hidden border-b px-6 pb-6 pt-3 backdrop-blur-xl ${
            isLight
              ? "bg-[#F6F8FB]/98 border-[#09101C]/10"
              : "bg-[#03050A]/98 border-white/[0.08]"
          }`}
        >
          <nav className="flex flex-col divide-y divide-current/10">
            {navItems.map((item) => (
              <a
                key={item.target}
                href={item.target}
                onClick={(e) => handleNav(e, item.target)}
                className={`py-4 text-[17px] font-semibold ${
                  isLight ? "text-[#09101C]" : "text-[#F2F6FC]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#prototype"
            onClick={(e) => handleNav(e, "#prototype")}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full py-4 text-[15px] font-bold text-[#03050A]"
            style={{ backgroundColor: "var(--brand-cyan)" }}
          >
            <span>{dict.nav.cta}</span>
            <ArrowIcon className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
