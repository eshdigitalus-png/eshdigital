import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Privacy Policy — ESH DIGITAL",
  description: "Baseline privacy policy template for ESH DIGITAL.",
};

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-4 border-s-2 border-[#63D9EF] ps-4 text-[13.5px] leading-[1.6] text-[#9FB2CB]">
          Review notice: This is an honest baseline business template prepared for pre-launch review. Have qualified legal counsel finalize jurisdiction-specific clauses before public commercial launch.
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.72] text-[#C2D1E4] border-t border-white/[0.12] pt-8">
          <section>
            <h2 className="font-display text-[20px] font-bold text-[#EFF5FB]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you prepare or send a prototype request, you may provide your name, email address or phone number, business type, website link, and project goals. We do not collect payment card details on this website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-bold text-[#EFF5FB]">
              2. How We Use Your Details
            </h2>
            <p className="mt-2">
              Submitted information is used solely to prepare your consultation, design your free custom prototype concept, and respond to your inquiry. We never sell or rent contact details to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-bold text-[#EFF5FB]">
              3. Contact & Data Requests
            </h2>
            <p className="mt-2">
              To request deletion or correction of any information shared with {siteConfig.brand.name}, email{" "}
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
