import fs from "node:fs";
import path from "node:path";

export function detectBrandAssets() {
  const brandDir = path.join(process.cwd(), "public", "brand");
  const mediaDir = path.join(process.cwd(), "public", "media");

  const heroAmbientCandidates = [
    "hero-ambient.webp",
    "hero-ambient.avif",
    "hero-ambient.jpg",
    "hero-ambient.png",
  ];
  const foundHeroAmbient = heroAmbientCandidates.find((name) =>
    fs.existsSync(path.join(mediaDir, name))
  );

  return {
    hasCustomLogo: fs.existsSync(path.join(brandDir, "esh-logo.svg")),
    hasCustomMark: fs.existsSync(path.join(brandDir, "esh-mark.svg")),
    hasHeroAmbient: Boolean(foundHeroAmbient),
    heroAmbientPath: foundHeroAmbient ? `/media/${foundHeroAmbient}` : null,
  };
}
