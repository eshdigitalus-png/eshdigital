import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/data/locales";
import "../globals.css";

const dict = getDictionary("ar");

export const viewport: Viewport = {
  themeColor: "#03050A",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(`https://${siteConfig.brand.domain}`),
  title: dict.meta.title,
  description: dict.meta.description,
  applicationName: "إي إس إتش ديجيتال — ESH DIGITAL",
  keywords: [
    "إي إس إتش ديجيتال",
    "ESH DIGITAL",
    "تصميم مواقع",
    "متاجر إلكترونية",
    "كتالوجات جملة",
    "برمجيات مخصصة",
    "ذكاء اصطناعي",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://eshdigital.net/ar",
    languages: {
      en: "https://eshdigital.net",
      ar: "https://eshdigital.net/ar",
      "x-default": "https://eshdigital.net",
    },
  },
  openGraph: {
    title: "إي إس إتش ديجيتال — تجارتك تستحق أن تكبر.",
    description:
      "نبني موقعك الإلكتروني ومتجرك ومساعدك الذكي — لتصل لعملاء أكثر وتدير عملك بهدوء. شاهد نموذجك المخصص مجاناً قبل الدفع.",
    url: "https://eshdigital.net/ar",
    siteName: "إي إس إتش ديجيتال · ESH DIGITAL",
    images: [
      {
        url: siteConfig.assets.ogAr,
        secureUrl: `https://${siteConfig.brand.domain}${siteConfig.assets.ogAr}`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "إي إس إتش ديجيتال — تجارتك تستحق أن تكبر.",
      },
    ],
    locale: "ar_AR",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "إي إس إتش ديجيتال — تجارتك تستحق أن تكبر.",
    description:
      "مواقع إلكترونية، متاجر وجملة، برمجيات مخصصة، وذكاء اصطناعي. شاهد نموذجك المخصص مجاناً قبل الدفع.",
    images: [siteConfig.assets.ogAr],
  },
};

export default function ArabicRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#03050A] text-[#F2F6FC]">{children}</body>
    </html>
  );
}
