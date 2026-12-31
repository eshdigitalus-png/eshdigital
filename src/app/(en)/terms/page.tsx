import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Terms of Service — ESH DIGITAL",
  description: "Baseline terms of service template for ESH DIGITAL.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#03050A] text-[#EFF5FB] px-5 sm:px-8 py-16 sm:py-24">
      <div className="mx-auto max-w-[780px]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono-index text-[11px] uppercase text-[#63D9EF] hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to {siteConfig.brand.domain}</span>
        </Link>

        <h1 className="font-display mt-8 text-[36px] sm:text-[52px] font-bold leading-[1.02]">
          Terms of Service
        </h1>
        <p className="mt-4 border-s-2 border-[#63D9EF] ps-4 text-[13.5px] leading-[1.6] text-[#9FB2CB]">
          Review notice: This is an honest baseline business template prepared for pre-launch review. Have qualified legal counsel finalize governing law and contract clauses before public commercial launch.
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.72] text-[#C2D1E4] border-t border-white/[0.12] pt-8">
          <section>
            <h2 className="font-display text-[20px] font-bold text-[#EFF5FB]">
              1. Free Consultation & Concept Prototype
            </h2>
            <p className="mt-2">
              Initial consultations and custom direction prototypes are provided without obligation to help prospective clients evaluate fit prior to signing a written project agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-bold text-[#EFF5FB]">
              2. Project Scope & Payment Terms
            </h2>
            <p className="mt-2">
              All paid engagements are governed by a written scope document agreed before development begins. Our standard initial payment policy is 50% upfront to start and 50% upon final delivery. Core package pricing is custom-scoped per project.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-bold text-[#EFF5FB]">
              3. Ownership & Optional Maintenance
            </h2>
            <p className="mt-2">
              Upon full settlement of final invoices, the client owns the delivered website, custom content, and domain registered under their account. Optional ongoing support and maintenance (~$50–$150/month depending on scope) are never mandatory.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-bold text-[#EFF5FB]">
              4. Contact
            </h2>
            <p className="mt-2">
              Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${siteConfig.brand.email}`}
                className="text-[#63D9EF] underline"
              >
                {siteConfig.brand.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
