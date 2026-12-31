import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/data/locales";
import "../globals.css";

const dict = getDictionary("ar");

export const metadata: Metadata = {
  metadataBase: new URL(`https://${siteConfig.brand.domain}`),
  title: dict.meta.title,
  description: dict.meta.description,
  alternates: {
    canonical: "/ar",
    languages: {
      en: "/",
      ar: "/ar",
    },
  },
  openGraph: {
    title: dict.meta.title,
    description: dict.meta.description,
    url: "/ar",
    siteName: siteConfig.brand.name,
    images: [
      {
        url: siteConfig.assets.ogImage,
        width: 1200,
        height: 630,
        alt: "ESH DIGITAL — تجارتك تستحق أن تكبر.",
      },
    ],
    locale: "ar_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: dict.meta.title,
    description: dict.meta.description,
    images: [siteConfig.assets.ogImage],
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
