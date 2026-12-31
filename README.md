# ESH DIGITAL (`eshdigital.net`)

Official bilingual cinematic website for **ESH DIGITAL** — built with Next.js App Router, TypeScript, Tailwind CSS, Three.js WebGL, GSAP + ScrollTrigger, and Lenis smooth scroll.

## Routes
- `/` — English (default, LTR, Inter Tight + Inter)
- `/ar` — Arabic (RTL, Cairo / القاهرة)
- `/privacy` — Baseline Privacy Policy (review before commercial launch)
- `/terms` — Baseline Terms of Service (review before commercial launch)
- `/api/prototype` — Prototype request API endpoint (ready for Resend / DB wiring)

## Key Structure
```
public/
  brand/                # Original source logo assets (untouched)
  brand/optimized/      # Production WebP/PNG optimized marks & OG preview
src/
  config/site.ts        # Feature flags (pricing, Instagram, WhatsApp, Facebook URL)
  data/
    projects.ts         # Founder prior work (`isVerified` controls live visibility)
    faqs.ts             # All 33 bilingual FAQs across 4 categories
    locales/            # Typed EN and AR copy dictionaries
  components/
    three/              # Three.js real-time obsidian studio canvas
    motion/             # Lenis smooth scroll provider
    sections/           # Hero, Reality, Services, Work, Prototype, FAQ, Finale
    ui/                 # BrandMark, CaseStudyDrawer
```

## Development
```bash
npm install
npm run dev
npm run build
```

## Roadmap: Future Admin Dashboard (`/admin`)
The data layer is already separated cleanly so an admin dashboard can be added without rewriting the public site:
1. Move `src/data/projects.ts`, `src/data/faqs.ts`, and `src/config/site.ts` flags into database tables (`projects`, `faqs`, `site_settings`).
2. Add a `prototype_requests` table and save incoming briefs inside `src/app/api/prototype/route.ts` alongside email notifications.
3. Build protected routes under `src/app/admin/` (Auth + CRUD for projects, FAQs, pricing flags, social links, and incoming prototype leads).

## Pre-Launch Checklist
- [x] Verify `https://ygcarss.com` and `https://alyasserfarms.com` (live HTTP 200, screenshots added to `#work`).
- [ ] Confirm final pricing packages, Facebook page URL, Instagram, and WhatsApp inside `src/config/site.ts`.
- [x] Upgrade `next` from `15.3.5` to a patched `15.x` release (`15.5.31`, resolves `CVE-2025-66478`).
- [ ] Connect SMTP/Resend and database for `/api/prototype`.
- [ ] Review `/privacy` and `/terms` with legal counsel.
