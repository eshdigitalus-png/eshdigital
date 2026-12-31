import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const BRAND_DIR = path.resolve("public/brand");
const OUT_DIR = path.join(BRAND_DIR, "optimized");
const APP_DIR = path.resolve("src/app");

fs.mkdirSync(OUT_DIR, { recursive: true });

function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
    }
    h *= 60;
  }
  return { h, s, l };
}

async function extractPalette(srcPath) {
  const { data } = await sharp(srcPath)
    .extract({ left: 160, top: 520, width: 1720, height: 920 })
    .resize(400, null)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const cyanSamples = [];
  const blueSamples = [];
  const deepSamples = [];
  const iceSamples = [];

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const { h, s, l } = rgbToHsl(r, g, b);

    // Peak vivid Electric Cyan (182° - 202°, high saturation)
    if (h >= 182 && h <= 202 && s >= 0.72 && l >= 0.48 && l <= 0.74) {
      cyanSamples.push([r, g, b]);
    }
    // Vivid Cosmic Blue midtone (208° - 236°, strong saturation)
    else if (h >= 208 && h <= 236 && s >= 0.55 && l >= 0.34 && l <= 0.62) {
      blueSamples.push([r, g, b]);
    }
    // Deep Navy studio ambient
    else if (h >= 200 && h <= 238 && l >= 0.05 && l <= 0.16 && s >= 0.32) {
      deepSamples.push([r, g, b]);
    }
    // Crisp Ice highlight
    else if (h >= 185 && h <= 220 && l >= 0.85 && l <= 0.96 && b >= r) {
      iceSamples.push([r, g, b]);
    }
  }

  const avg = (arr, fallback) => {
    if (!arr.length) return fallback;
    const sum = arr.reduce((acc, p) => [acc[0] + p[0], acc[1] + p[1], acc[2] + p[2]], [0, 0, 0]);
    return sum.map((v) => Math.round(v / arr.length));
  };

  const cyan = avg(cyanSamples, [38, 198, 232]);
  const blue = avg(blueSamples, [41, 107, 214]);
  const deep = avg(deepSamples, [9, 25, 52]);
  const ice = avg(iceSamples, [224, 240, 248]);

  return {
    cyan: rgbToHex(...cyan),
    cyanRgb: cyan,
    blue: rgbToHex(...blue),
    blueRgb: blue,
    deep: rgbToHex(...deep),
    deepRgb: deep,
    ice: rgbToHex(...ice),
    iceRgb: ice,
    sampleCounts: {
      cyan: cyanSamples.length,
      blue: blueSamples.length,
      deep: deepSamples.length,
      ice: iceSamples.length,
    },
  };
}

/**
 * Cleanly remove dark obsidian background AND the faint outer radial vignette ring
 * baked into the original JPEGs, using luminance/chroma thresholding + soft edge fade
 * so the emblem & lockup float with zero halo on #03050A dark obsidian surfaces.
 */
async function removeDarkBackgroundClean(
  inputBuffer,
  { bgCut = 42, fullCut = 112, borderFadePx = 36 } = {}
) {
  const { data, info } = await sharp(inputBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const out = Buffer.from(data);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const r = out[i];
      const g = out[i + 1];
      const b = out[i + 2];

      const maxCh = Math.max(r, g, b);
      const minCh = Math.min(r, g, b);
      const chroma = maxCh - minCh;
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

      // Combined signal strongly favors saturated cyan/blue/gold sparks and bright chrome
      // while completely discarding the low-saturation dark-navy JPEG vignette halo.
      const signal = Math.max(lum * 1.15, chroma * 1.45, maxCh * 0.92);

      let alpha = 1;
      if (signal <= bgCut) {
        alpha = 0;
      } else if (signal < fullCut) {
        const t = (signal - bgCut) / (fullCut - bgCut);
        // Smooth S-curve fade eliminates banding/rings
        alpha = t * t * (3 - 2 * t);
      }

      // Soft border feather so crop bounds are NEVER visible
      if (borderFadePx > 0) {
        const distEdge = Math.min(x, y, w - 1 - x, h - 1 - y);
        if (distEdge < borderFadePx) {
          const ef = distEdge / borderFadePx;
          alpha *= ef * ef;
        }
      }

      // Keep pure RGB intensity bright for glowing edges (prevents muddy dark fringes)
      if (alpha > 0.01 && alpha < 0.95) {
        const boost = 1 / Math.max(alpha, 0.36);
        out[i] = Math.min(255, Math.round((r - 6 * (1 - alpha)) * Math.min(boost, 1.35)));
        out[i + 1] = Math.min(255, Math.round((g - 11 * (1 - alpha)) * Math.min(boost, 1.35)));
        out[i + 2] = Math.min(255, Math.round((b - 22 * (1 - alpha)) * Math.min(boost, 1.35)));
      }

      out[i + 3] = Math.round(Math.max(0, Math.min(1, alpha)) * 255);
    }
  }

  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png();
}

function buildIcoFromPngs(pngBuffers) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  const dirEntries = [];
  let offset = 6 + count * 16;

  for (const { size, buf } of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(buf.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += buf.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngBuffers.map((p) => p.buf)]);
}

async function main() {
  const logo1Path = path.join(BRAND_DIR, "logo1.jpeg");
  const logo2Path = path.join(BRAND_DIR, "logo2.jpeg");
  const logo3Path = path.join(BRAND_DIR, "logo3.jpeg");

  // 1. Extract vibrant brand palette
  const palette = await extractPalette(logo2Path);
  console.log("Extracted Palette:", JSON.stringify(palette, null, 2));
  fs.writeFileSync(
    path.resolve("scripts/extracted-palette.json"),
    JSON.stringify(palette, null, 2)
  );

  // 2. Unframed crisp ESH Emblem Mark (from logo2.jpeg)
  const markCrop = await sharp(logo2Path)
    .extract({ left: 100, top: 430, width: 1860, height: 1015 })
    .toBuffer();
  const markClean = await removeDarkBackgroundClean(markCrop, {
    bgCut: 44,
    fullCut: 118,
    borderFadePx: 32,
  });
  const markTrimmed = await markClean.trim({ threshold: 8 }).toBuffer();

  await sharp(markTrimmed)
    .resize({ width: 960, kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 92, alphaQuality: 96 })
    .toFile(path.join(OUT_DIR, "logo-mark-2x.webp"));

  await sharp(markTrimmed)
    .resize({ width: 640, kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 92, alphaQuality: 96 })
    .toFile(path.join(OUT_DIR, "logo-mark.webp"));

  await sharp(markTrimmed)
    .resize({ width: 640, kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, "logo-mark.png"));

  // 3. Full horizontal bilingual lockup (from logo1.jpeg) — zero circular ring halo!
  const lockupCrop = await sharp(logo1Path)
    .extract({ left: 160, top: 280, width: 2360, height: 960 })
    .toBuffer();
  const lockupClean = await removeDarkBackgroundClean(lockupCrop, {
    bgCut: 46,
    fullCut: 116,
    borderFadePx: 40,
  });
  const lockupTrimmed = await lockupClean.trim({ threshold: 8 }).toBuffer();

  await sharp(lockupTrimmed)
    .resize({ width: 1280, kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 92, alphaQuality: 96 })
    .toFile(path.join(OUT_DIR, "logo-lockup-horizontal.webp"));

  await sharp(lockupTrimmed)
    .resize({ width: 1280, kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, "logo-lockup-horizontal.png"));

  // 4. Stacked lockup (from logo2.jpeg)
  const stackedCrop = await sharp(logo2Path)
    .extract({ left: 60, top: 430, width: 1928, height: 1310 })
    .toBuffer();
  const stackedClean = await removeDarkBackgroundClean(stackedCrop, {
    bgCut: 44,
    fullCut: 118,
    borderFadePx: 32,
  });
  const stackedTrimmed = await stackedClean.trim({ threshold: 8 }).toBuffer();

  await sharp(stackedTrimmed)
    .resize({ width: 1024, kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 92, alphaQuality: 96 })
    .toFile(path.join(OUT_DIR, "logo-stacked.webp"));

  // 5. Crisp App Icons & Multi-size Favicon
  const iconEmblem = await sharp(markTrimmed)
    .resize({ width: 810, height: 810, fit: "inside", kernel: sharp.kernel.lanczos3 })
    .toBuffer();

  const squircleSvg = Buffer.from(`
    <svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stop-color="${palette.deep}" stop-opacity="0.96"/>
          <stop offset="100%" stop-color="#04060B" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${palette.cyan}" stop-opacity="0.78"/>
          <stop offset="50%" stop-color="${palette.blue}" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="${palette.cyan}" stop-opacity="0.62"/>
        </linearGradient>
      </defs>
      <rect width="1024" height="1024" fill="#04060B"/>
      <rect x="44" y="44" width="936" height="936" rx="200" fill="url(#bg)" stroke="url(#rim)" stroke-width="10"/>
    </svg>
  `);

  const masterIconPng = await sharp(squircleSvg)
    .composite([{ input: iconEmblem, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toBuffer();

  await sharp(masterIconPng).toFile(path.join(OUT_DIR, "logo-icon-square.png"));
  await sharp(masterIconPng)
    .resize(512, 512, { kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(APP_DIR, "icon.png"));
  await sharp(masterIconPng)
    .resize(180, 180, { kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(APP_DIR, "apple-icon.png"));
  await sharp(masterIconPng)
    .resize(32, 32, { kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, "icon-32.png"));

  const icoFrames = await Promise.all(
    [16, 32, 48].map(async (size) => ({
      size,
      buf: await sharp(masterIconPng)
        .resize(size, size, { kernel: sharp.kernel.lanczos3 })
        .png({ compressionLevel: 9 })
        .toBuffer(),
    }))
  );
  fs.writeFileSync(path.join(APP_DIR, "favicon.ico"), buildIcoFromPngs(icoFrames));

  // Keep clean logo3 squircle reference (excluding corner browser-tab mockup)
  await sharp(logo3Path)
    .extract({ left: 396, top: 396, width: 1256, height: 1256 })
    .resize(1024, 1024, { kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, "logo3-squircle-clean.png"));

  // 6. Seamless OG Social Preview (1200x630)
  const ogLockup = await sharp(lockupTrimmed)
    .resize({ width: 920, height: 320, fit: "inside", kernel: sharp.kernel.lanczos3 })
    .toBuffer();

  const ogMeta = await sharp(ogLockup).metadata();
  const ogLeft = Math.round((1200 - (ogMeta.width ?? 920)) / 2);
  const ogTop = Math.round(92 + (330 - (ogMeta.height ?? 320)) / 2);

  const ogBgSvg = Buffer.from(`
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="ogGlow" cx="50%" cy="42%" r="58%">
          <stop offset="0%" stop-color="${palette.blue}" stop-opacity="0.20"/>
          <stop offset="50%" stop-color="${palette.deep}" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#03050A" stop-opacity="1"/>
        </radialGradient>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.032)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="1200" height="630" fill="#03050A"/>
      <rect width="1200" height="630" fill="url(#ogGlow)"/>
      <rect width="1200" height="630" fill="url(#grid)"/>
      <line x1="72" y1="68" x2="1128" y2="68" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      <line x1="72" y1="562" x2="1128" y2="562" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      <circle cx="72" cy="68" r="2.5" fill="${palette.cyan}"/>
      <circle cx="1128" cy="562" r="2.5" fill="${palette.cyan}"/>
      <text x="600" y="492" text-anchor="middle" fill="#E6F0FF" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600" letter-spacing="4">YOUR BUSINESS. BUILT TO GROW.</text>
      <text x="600" y="526" text-anchor="middle" fill="#8FA3BF" font-family="Arial, Helvetica, sans-serif" font-size="14" letter-spacing="2.5">ESHDIGITAL.NET  ·  HELLO@ESHDIGITAL.NET</text>
    </svg>
  `);

  await sharp(ogBgSvg)
    .composite([{ input: ogLockup, top: ogTop, left: ogLeft }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, "og-image.png"));

  console.log("\nCleaned & Optimized Assets:");
  for (const f of fs.readdirSync(OUT_DIR)) {
    const stat = fs.statSync(path.join(OUT_DIR, f));
    const meta = await sharp(path.join(OUT_DIR, f)).metadata();
    console.log(`  - ${f}: ${meta.width}x${meta.height}, ${meta.format}, alpha=${meta.hasAlpha}, ${(stat.size / 1024).toFixed(1)} KB`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
