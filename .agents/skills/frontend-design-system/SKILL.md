# ESH DIGITAL — Frontend Design & Motion System

## Brand Essence
- Agency: ESH DIGITAL (`eshdigital.net`) — Founded by Essam, Saleh, and Hisham.
- Creative Blend: Calm cinematic clarity inspired by Oryzo AI (deep obsidian studio lighting + WebGL centerpiece), Lando Norris (bold editorial rhythm + stark dark/light wipes), and Owner.com (instant business-owner empathy + friction-free conversion).
- Languages: English (`/` default, LTR) and Arabic (`/ar`, RTL, **100% pure Arabic — zero English jargon tags**).

## Extracted Brand Palette (from `public/brand/logo2.jpeg`)
- `--bg-void`: `#03050A` (deep architectural obsidian void)
- `--surface-dark`: `#070C17`
- `--bg-light`: `#F6F8FB` (airy gallery off-white)
- `--surface-light`: `#FFFFFF`
- `--brand-cyan`: `#63D9EF` (Electric Cyan — primary highlight & WebGL rim light)
- `--brand-blue`: `#376BB3` (Cosmic Blue — midtone & secondary WebGL edge light)
- `--brand-deep`: `#0A1A31` (Deep Navy — studio ambient shadow)
- `--brand-ice`: `#DFEAEF` (metallic highlight)
- `--brand-blue-light-ui`: `#0B53D9` (WCAG high-contrast accent on `#F6F8FB` light bands)

## Typography
- English (`/`): `Inter Tight` (display/headings, tight `-0.035em`) + `Inter` (body).
- Arabic (`/ar`): **`Cairo` (القاهرة, weights 400–900)** across ALL headings and body text with comfortable Arabic line-height (`1.18–1.22` display, `1.65–1.8` body). Never apply negative letter-spacing to Arabic.

## Brand Assets
- Header lockup: `public/brand/optimized/header-lockup.webp` (transparent WebP from `ESH-Digital.png`). Over light sections, place inside obsidian capsule (`#050A14`).
- Finale lockup: `public/brand/optimized/lockup-final.webp` (native RGBA transparency over WebGL).
- Preloader emblem: `public/brand/optimized/emblem-alpha.webp`.
- Social share cards (`1200×630` JPEG ~87 KB): `og-en.jpg` (`/`) and `og-ar.jpg` (`/ar`).

## Motion & WebGL Grammar
- Vanilla `three` full-bleed fixed canvas (`CinematicStage.tsx`), DPR clamped `≤ 2`, full geometry/material/texture disposal on unmount.
- `lenis` synced with `gsap` ScrollTrigger via `gsap.ticker`, wrapped in `gsap.context()` / `gsap.matchMedia()`.
- GPU-only animations (`transform`, `opacity`, `clip-path`). Always honor `prefers-reduced-motion: reduce`.

## Integrity & Anti-Slop Bans
1. NO generic SaaS clutter, purple/magenta neon blobs, or walls of cramped tags.
2. NO fabricated metrics, fake testimonials, invented revenue numbers, or fake client counts.
3. NO unverified URLs live (`ygcarss.com` stays `isVerified: false` until verified).
4. ONE clear message per viewport — let whitespace, typography, and real 3D lighting carry the impact.
