import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.resolve("public/brand/optimized");
const LOGO_PATH = path.resolve("public/brand/ESH-Digital.png");

async function buildOgCard({
  outFile,
  isArabic,
  headline,
  subtitle,
  urlLabel,
}) {
  const logoBuf = await sharp(LOGO_PATH)
    .trim({ threshold: 4 })
    .resize({ width: 820, height: 290, fit: "inside", kernel: sharp.kernel.lanczos3 })
    .toBuffer();

  const logoMeta = await sharp(logoBuf).metadata();
  const logoW = logoMeta.width ?? 800;
  const logoH = logoMeta.height ?? 290;
  const logoLeft = Math.round((1200 - logoW) / 2);
  const logoTop = Math.round(78 + (296 - logoH) / 2);

  // Obsidian studio backdrop + subtle cyan orbital halo + blueprint frame
  const bgSvg = Buffer.from(`
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="studio" cx="50%" cy="38%" r="62%">
          <stop offset="0%" stop-color="#143A68" stop-opacity="0.48"/>
          <stop offset="46%" stop-color="#091930" stop-opacity="0.46"/>
          <stop offset="100%" stop-color="#03050A" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="accentLine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#63D9EF" stop-opacity="0"/>
          <stop offset="50%" stop-color="#63D9EF" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#63D9EF" stop-opacity="0"/>
        </linearGradient>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.028)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="1200" height="630" fill="#03050A"/>
      <rect width="1200" height="630" fill="url(#studio)"/>
      <rect width="1200" height="630" fill="url(#grid)"/>

      <!-- Subtle glowing orbital arc -->
      <ellipse cx="600" cy="245" rx="490" ry="185" fill="none" stroke="#63D9EF" stroke-opacity="0.14" stroke-width="1.5"/>
      <ellipse cx="600" cy="245" rx="410" ry="145" fill="none" stroke="#376BB3" stroke-opacity="0.22" stroke-width="1"/>

      <!-- Crisp cinema frame bars -->
      <rect x="44" y="40" width="1112" height="550" rx="22" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1.5"/>
      <line x1="280" y1="398" x2="920" y2="398" stroke="url(#accentLine)" stroke-width="1.5"/>

      <!-- Registration dots -->
      <circle cx="72" cy="68" r="3" fill="#63D9EF"/>
      <circle cx="1128" cy="68" r="3" fill="#63D9EF" fill-opacity="0.45"/>
      <circle cx="72" cy="562" r="3" fill="#63D9EF" fill-opacity="0.45"/>
      <circle cx="1128" cy="562" r="3" fill="#63D9EF"/>

      <!-- URL footer badge -->
      <text x="600" y="556" text-anchor="middle" fill="#63D9EF" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="600" letter-spacing="2.2">${urlLabel}</text>
    </svg>
  `);

  // Render headline & subtitle using Pango (`text` input) so Arabic shaping & bidi are 100% native!
  const headlinePng = await sharp({
    text: {
      text: `<span foreground="#F4F8FD" font_weight="bold" size="${isArabic ? "38000" : "34000"}">${headline}</span>`,
      font: isArabic ? "Segoe UI Bold" : "Segoe UI Bold",
      rgba: true,
      align: "center",
      width: 1020,
    },
  })
    .png()
    .toBuffer();

  const subtitlePng = await sharp({
    text: {
      text: `<span foreground="#B5C7DF" size="18500">${subtitle}</span>`,
      font: "Segoe UI",
      rgba: true,
      align: "center",
      width: 1020,
    },
  })
    .png()
    .toBuffer();

  const hMeta = await sharp(headlinePng).metadata();
  const sMeta = await sharp(subtitlePng).metadata();

  const hLeft = Math.round((1200 - (hMeta.width ?? 600)) / 2);
  const sLeft = Math.round((1200 - (sMeta.width ?? 600)) / 2);

  await sharp(bgSvg)
    .composite([
      { input: logoBuf, top: logoTop, left: logoLeft },
      { input: headlinePng, top: 416, left: hLeft },
      { input: subtitlePng, top: 486, left: sLeft },
    ])
    .jpeg({ quality: 91, mozjpeg: true })
    .toFile(path.join(OUT_DIR, outFile));

  const stat = fs.statSync(path.join(OUT_DIR, outFile));
  console.log(`Created ${outFile}: ${(stat.size / 1024).toFixed(1)} KB`);
}

async function main() {
  await buildOgCard({
    outFile: "og-en.jpg",
    isArabic: false,
    headline: "Your Business. Built to Grow.",
    subtitle: "Websites  ·  E-Commerce  ·  Custom Software  ·  AI Automation",
    urlLabel: "ESHDIGITAL.NET",
  });

  await buildOgCard({
    outFile: "og-ar.jpg",
    isArabic: true,
    headline: "تجارتك تستحق أن تكبر.",
    subtitle: "مواقع إلكترونية  ·  متاجر وجملة  ·  برمجيات مخصصة  ·  ذكاء اصطناعي",
    urlLabel: "ESHDIGITAL.NET/AR",
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
