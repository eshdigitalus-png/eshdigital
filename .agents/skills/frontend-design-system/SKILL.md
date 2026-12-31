# ESH DIGITAL — Frontend Design & Motion System

## Brand Essence
- Agency: ESH DIGITAL (eshdigital.net) — Founded by Essam, Saleh, and Hisham.
- Creative Blend: 70% Owner.com (commercial clarity, business-owner empathy, conversion focus), 20% Oryzo AI (cinematic dark hero focus), 10% Lando Norris (bold editorial typography rhythm, alternating contrast, fast mobile performance).
- Default Language: English (`en`, LTR) for the US market. Full secondary language: Arabic (`ar`, RTL) with mirrored layouts and animations.

## Color Tokens (CSS Variables)
- `--bg-dark`: `#070B14` (deep architectural obsidian-navy, NOT pure black)
- `--surface-dark`: `#0D1424` (elevated dark cards/panels)
- `--bg-light`: `#F6F7F9` (crisp editorial off-white for contrast sections)
- `--surface-light`: `#FFFFFF`
- `--ink-on-dark`: `#F2F5FA`
- `--muted-on-dark`: `#94A3B8`
- `--ink-on-light`: `#0B1220`
- `--muted-on-light`: `#475569`
- `--brand-blue`: `#1D63FF` *(PLACEHOLDER: update immediately from final ESH DIGITAL SVG logo)*
- `--brand-blue-soft`: `#4F8AFF`
- `--border-dark`: `rgba(255, 255, 255, 0.08)`
- `--border-light`: `rgba(11, 18, 32, 0.08)`

## Typography
- English: `Plus Jakarta Sans` (display/headings, tight tracking `-0.03em`) + `Inter` (body, high legibility).
- Arabic: `IBM Plex Sans Arabic` (clean modern geometric Arabic matching English x-height and corporate weight).
- Scale: Responsive `clamp()` for hero headlines; keep line length under 65ch for body copy.

## Motion Grammar (Restrained & Connected)
- Persistent Motif: A single thin geometric blue SVG circuit line (`strokeWidth: 1.25–1.5`) guiding the user down the page and tying section transitions together.
- Engine: `lenis` synced to `gsap` ScrollTrigger via `gsap.ticker`. Wrap all GSAP logic in `gsap.context()` and clean up on unmount.
- GPU-only properties: `transform`, `opacity`, `clip-path`, SVG `strokeDashoffset`. Never animate `width`, `height`, `top`, `left`, or heavy box-shadows.
- Easing: Custom architectural curve `power3.out` / `cubic-bezier(0.22, 1, 0.36, 1)`. No bouncy cartoon easing.
- Accessibility & Mobile: Always respect `prefers-reduced-motion: reduce`. Use `gsap.matchMedia()` to lighten pinned/scrub animations on viewports under `768px`.

## Strict Anti-Slop & Integrity Bans
1. NO purple/magenta neon gradients, floating glowing orbs, generic SaaS bento blobs, or sci-fi robot imagery.
2. NO heavy WebGL / Three.js unless explicitly requested in a later phase — prioritize 60fps clarity.
3. NO fabricated metrics, fake testimonials, invented revenue numbers, fake client counts, or fake star ratings.
4. NO unverified URLs shown live (`isVerified: false` hides the card/link in production unless preview flag is set).
5. Present founder prior projects honestly as "Selected Work Built by Our Founder", not agency client counts.
6. Support RTL seamlessly: flip horizontal translations, directional arrows, circuit bends, and progress rail side when `dir="rtl"`.
7. Ensure every interactive button and form handles state gracefully without dead `#` links.
