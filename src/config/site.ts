export const siteConfig = {
  brand: {
    name: "ESH DIGITAL",
    arabicName: "إي إس إتش ديجيتال",
    domain: "eshdigital.net",
    email: "hello@eshdigital.net",
    founders: ["Essam", "Saleh", "Hisham"] as const,
    foundersArabic: ["عصام", "صالح", "هشام"] as const,
  },
  channels: {
    facebook: {
      ready: true,
      label: "ESH Digital",
      url: "",
    },
    instagram: {
      ready: false,
      label: "Instagram",
      url: "",
    },
    whatsapp: {
      ready: false,
      label: "WhatsApp Business",
      url: "",
    },
  },
  pricing: {
    corePricingApproved: false,
    paymentPolicy: "50% / 50%",
    optionalMaintenanceMonthlyUSD: {
      min: 50,
      max: 150,
    },
  },
  assets: {
    headerBadge: "/brand/optimized/header-badge.webp",
    headerLockup: "/brand/optimized/header-lockup.webp",
    emblemScreen: "/brand/optimized/emblem-alpha.webp",
    emblemScreenPng: "/brand/optimized/emblem-screen.png",
    lockupScreen: "/brand/optimized/lockup-final.webp",
    logoIconSquare: "/brand/optimized/logo-icon-square.png",
    ogImage: "/brand/optimized/og-en.jpg",
    ogEn: "/brand/optimized/og-en.jpg",
    ogAr: "/brand/optimized/og-ar.jpg",
  },
  locales: {
    defaultLocale: "en" as const,
    supportedLocales: ["en", "ar"] as const,
  },
} as const;

export type Locale = (typeof siteConfig.locales.supportedLocales)[number];
