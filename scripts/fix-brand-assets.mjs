import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const BRAND_DIR = path.resolve("public/brand");
const OUT_DIR = path.join(BRAND_DIR, "optimized");
fs.mkdirSync(OUT_DIR, { recursive: true });

async function makeScreenPlate(inputBuffer, { blackFloor = 38, knee = 86 } = {}) {
  const { data, info } = await sharp(inputBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const cx = w * 0.5;
  const cy = h * 0.5;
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
      const signal = Math.max(lum, chroma * 1.4, maxCh * 0.9);

      // Crush dark JPEG navy halo cleanly to exact #000000 while keeping bright cyan/white intact
      let gain = 1;
      if (signal <= blackFloor) {
        gain = 0;
      } else if (signal < knee) {
        const t = (signal - blackFloor) / (knee - blackFloor);
        gain = t * t * (3 - 2 * t);
      }

      // Wide gentle outer border feather (only outermost 6% of padded frame)
      const dx = Math.abs(x - cx) / (w * 0.5);
      const dy = Math.abs(y - cy) / (h * 0.5);
      const edge = Math.max(dx, dy);
      if (edge > 0.88) {
        const ef = 1 - Math.min(1, (edge - 0.88) / 0.12);
        gain *= ef * ef;
      }

      out[i] = Math.round(Math.min(255, r * gain));
      out[i + 1] = Math.round(Math.min(255, g * gain));
      out[i + 2] = Math.round(Math.min(255, b * gain));
      out[i + 3] = 255;
    }
  }

  return sharp(out, { raw: { width: w, height: h, channels: 4 } });
}

async function main() {
  const logo1 = path.join(BRAND_DIR, "logo1.jpeg");
  const logo2 = path.join(BRAND_DIR, "logo2.jpeg");
  const logo3 = path.join(BRAND_DIR, "logo3.jpeg");

  // Full generous crop around logo2 emblem so cursor tip & every flying cube stays 100% crisp
  const emblemCrop = await sharp(logo2)
    .extract({ left: 20, top: 380, width: 2008, height: 1120 })
    .resize(1280, null, { kernel: sharp.kernel.lanczos3 })
    .toBuffer();

  const emblemPlate = await makeScreenPlate(emblemCrop, { blackFloor: 42, knee: 90 });
  await emblemPlate.webp({ quality: 92 }).toFile(path.join(OUT_DIR, "emblem-screen.webp"));
  await emblemPlate.png({ compressionLevel: 9 }).toFile(path.join(OUT_DIR, "emblem-screen.png"));

  // Full generous crop around logo1 horizontal lockup (zero clipped edges!)
  const lockupCrop = await sharp(logo1)
    .extract({ left: 60, top: 180, width: 2560, height: 1160 })
    .resize(1480, null, { kernel: sharp.kernel.lanczos3 })
    .toBuffer();

  const lockupPlate = await makeScreenPlate(lockupCrop, { blackFloor: 40, knee: 86 });
  await lockupPlate.webp({ quality: 92 }).toFile(path.join(OUT_DIR, "lockup-screen.webp"));

  // Clean cropped header badge from logo3 (rounded obsidian squircle icon, zero corner mockup)
  await sharp(logo3)
    .extract({ left: 408, top: 408, width: 1232, height: 1232 })
    .resize(256, 256, { kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 95 })
    .toFile(path.join(OUT_DIR, "header-badge.webp"));

  // Clean up previous test sheet
  const testSheet = path.join(OUT_DIR, "_verify-dark-blend.png");
  if (fs.existsSync(testSheet)) fs.unlinkSync(testSheet);

  console.log("Final halo-free screen-blend logo assets ready.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
