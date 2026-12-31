import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/data/locales";
import "../globals.css";

const dict = getDictionary("en");

export const viewport: Viewport = {
  themeColor: "#03050A",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(`https://${siteConfig.brand.domain}`),
  title: dict.meta.title,
  description: dict.meta.description,
  applicationName: siteConfig.brand.name,
  keywords: [
    "ESH DIGITAL",
    "web design",
    "e-commerce",
    "B2B catalogs",
    "custom software",
    "AI automation",
    "bilingual websites",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://eshdigital.net",
    languages: {
      en: "https://eshdigital.net",
      ar: "https://eshdigital.net/ar",
      "x-default": "https://eshdigital.net",
    },
  },
  openGraph: {
    title: "ESH DIGITAL — Your Business. Built to Grow.",
    description:
      "Websites, online stores, custom software, and AI automation for growing businesses. See a free custom prototype before you pay.",
    url: "https://eshdigital.net",
    siteName: "ESH DIGITAL",
    images: [
      {
        url: siteConfig.assets.ogEn,
        secureUrl: `https://${siteConfig.brand.domain}${siteConfig.assets.ogEn}`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ESH DIGITAL — Your Business. Built to Grow.",
      },
    ],
    locale: "en_US",
    alternateLocale: ["ar_AR"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ESH DIGITAL — Your Business. Built to Grow.",
    description:
      "Websites, online stores, custom software, and AI automation. See a free custom prototype before you pay.",
    images: [siteConfig.assets.ogEn],
  },
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#03050A] text-[#F2F6FC]">{children}</body>
    </html>
  );
}
