# Efficiency Media — efficiencymedia.com

A modern, editorial marketing site for Efficiency Media — an employee-owned, female-owned media planning and buying agency in Chicago. Single-page scroll site with anchor navigation, built so each section can split into its own route later without rewrites.

**Stack:** Next.js 14 (App Router, TypeScript) · Tailwind CSS · Framer Motion · lucide-react · Vercel-ready.

---

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (static)
npm run start      # serve the production build
npm run type-check # standalone TS check
```

## Project structure

```
app/
  layout.tsx          fonts (Instrument Serif + DM Sans), site-wide metadata,
                      OG/Twitter tags, Nav + Footer wrappers
  page.tsx            renders the section components in order
  globals.css         design tokens, brand mark, buttons, form primitives, motion
  sitemap.ts          sitemap from content/site.ts
  not-found.tsx       editorial 404
components/
  Logo.tsx            ⟨ EFFICIENCY ⟩ Media — brackets are a design element
  Nav.tsx             sticky header + mobile drawer
  Footer.tsx          full footer
  Section.tsx         shared section wrapper + Eyebrow
  Reveal.tsx          framer-motion scroll-reveal (respects reduced-motion)
  Monogram.tsx        initials avatar used when headshots aren't supplied
  sections/
    Hero.tsx          #home — split headline, meta rail, dual CTA
    About.tsx         #about — story, female-owned callout, stat row
    Services.tsx      #services — 4 cards, capability marquee, "The Result" band
    Testimonials.tsx  #testimonials — 8-slot carousel with keyboard nav + autoplay
    Team.tsx          #team — grid + modal bio expand
    Contact.tsx       #contact — details + form (mailto fallback)
content/              ← ALL CLIENT-EDITABLE COPY LIVES HERE
  site.ts             nav, contact essentials, form endpoint, legal name
  hero.ts             hero copy
  about.ts            paragraphs, founder story, female-owned callout, stats
  services.ts         four service cards + "The Result" band + capabilities marquee
  testimonials.ts     8 testimonials (1 confirmed, 7 marked [FILL])
  team.ts             8 team members + bios marked [FILL]
  contact.ts          contact form copy + details
public/
  robots.txt
```

## Content architecture

**The client never has to touch JSX to edit copy.** Every section reads from a typed file in `/content/`. Each placeholder is marked `// TODO: [FILL]` so they're trivially greppable:

```bash
grep -rn "TODO: \[FILL\]\|\[FILL\]" content/
```

When the client provides values:

1. Open the relevant `content/*.ts` file
2. Replace the placeholder text
3. `npm run build` — TypeScript will catch any structural mistakes

---

## [FILL] / TODO checklist — give this list to the client

Everything below is a value or content slot the agency owner needs to supply. All live in `/content/`.

### `content/site.ts`
- [ ] **`legalName`** — confirm the legal entity name for the footer copyright line.
- [ ] **`linkedin`** — confirm the LinkedIn company URL.
- [ ] **`formEndpoint`** — decide on a contact-form provider (Formspree, Resend, custom API, etc.). Today the form opens the visitor's mail client as a fallback.

### `content/about.ts`
- [ ] **`femaleOwnedCallout.body`** — confirm or extend the female-owned sentence with the client.
- [ ] **Fourth stat (`active client accounts`)** — replace `"—"` with a real, defensible client number, or remove the fourth stat entirely.

### `content/testimonials.ts`
- [ ] **7 placeholder testimonials** — slots 2 through 8 are clearly marked `[FILL]` with `approved: false`. Replace `quote`, `name`, `title`, and set `approved: true` once the client supplies real quotes. Slot 1 (Rosemary Bowers) is the one confirmed testimonial.

> The UI shows a small "Placeholder" tag on any non-approved testimonial so it's impossible to ship a fake quote to production by accident. Remove the placeholder tag automatically by flipping `approved: true`.

### `content/team.ts`
- [ ] **Amy Abrahams — exact title** (e.g. Founder + President, CEO).
- [ ] **Trista — last name.**
- [ ] **All 8 team bios** — every member has a `[FILL]` placeholder in their `bio` field. The short `blurb` is a one-line summary the modal expands into the full bio.
- [ ] **Optional: LinkedIn URLs** per member (`linkedin: ""`).
- [ ] **Optional: Photos** — drop JPGs into `public/team/` and set `photo: "/team/firstname.jpg"`. Until then, designed initials avatars (`Monogram`) render in brand style.
- [ ] **Any additional team members** the client provides.

### `content/contact.ts`
- [ ] **LinkedIn URL** — confirm the company LinkedIn link in the details list.

### `public/`
- [ ] **`og-image.jpg`** (optional, recommended) — a 1200×630 social share image. The metadata already references it via the layout's OpenGraph config; drop a file at `public/og-image.jpg` to wire it up automatically.
- [ ] **`favicon.ico`** — replace the Next.js default with the Efficiency Media mark.

---

## Design system

- **Palette** — deep `ink` (`#0E0E12`), warm `bone` paper (`#F2EDE4`), single confident `accent` persimmon (`#D24E2A`), tertiary `oxblood` (`#4A1D24`). Defined as Tailwind tokens (`tailwind.config.ts`) and CSS variables (`app/globals.css`).
- **Fonts** — Instrument Serif (display, italic-led editorial face) + DM Sans (body). Loaded via `next/font/google` — no FOUT, no system fallback in production.
- **Type scale** — `display-xs` through `display-xl`, fluid via `clamp()`.
- **Buttons** — `.btn-primary`, `.btn-ghost`, `.btn-accent`, `.btn-ink-light`.
- **Section wrapper** — `<Section id tone spacing>` keeps vertical rhythm consistent.
- **Motion** — `<Reveal>` for scroll-in fades, hero uses framer-motion stagger, testimonials use `AnimatePresence`. All motion respects `prefers-reduced-motion`.

## Accessibility notes

- Skip link to `#main` is the first focusable element.
- Semantic landmarks: `<header>`, `<main>`, `<section aria-labelledby>`, `<footer>`.
- Section IDs match anchor hrefs (`#about`, `#services`, etc.) and use `scroll-margin-top` so the sticky header doesn't crop headings.
- Testimonial carousel: `role="region"` + `aria-roledescription="carousel"`, arrow-key navigation, autoplay pauses on hover/focus/off-screen, autoplay disabled entirely if `prefers-reduced-motion`.
- Team modal: focus-trappable, `Escape` closes, `aria-modal="true"`, backdrop click closes.
- Forms: every input has a visible label, errors are announced with `role="alert"` + `aria-describedby`.
- All animation respects `prefers-reduced-motion: reduce`.

## SEO

- Per-section semantic HTML, single `<h1>`, hierarchical headings.
- Site-wide `metadata` + OpenGraph + Twitter card in `app/layout.tsx`.
- `app/sitemap.ts` and `public/robots.txt`.
- All routes are statically rendered (check `npm run build` output) → fast LCP.
- No client-side data fetching on the homepage.

---

## Contact form

The form (`components/sections/Contact.tsx`) validates client-side (required + email format) and then either:

1. **`site.formEndpoint` is set** — POSTs `{ name, email, company, message }` as JSON to that URL. Plug in Formspree, Resend, or your own serverless endpoint.
2. **No endpoint set (default today)** — opens the user's mail client with the message prefilled to `info@efficiencymedia.com`. This is a deliberate no-backend fallback per brief.

To switch to a real backend later, set `formEndpoint` in `content/site.ts` to your endpoint URL — that's it. The form will start POSTing automatically.

---

## Deploy to Vercel

1. **Push to a Git remote** (GitHub recommended):
   ```bash
   git init -b main
   git add .
   git commit -m "Initial site build"
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```

2. **Import the repo at https://vercel.com/new** — Vercel auto-detects Next.js. No config changes needed:
   - Framework preset: **Next.js** (auto)
   - Build command: `next build` (auto)
   - Output directory: `.next` (auto)
   - Install command: `npm install` (auto)
   - No environment variables required.

3. **First deploy** — Vercel will build and deploy to a `*.vercel.app` URL.

4. **Custom domain** — Project Settings → Domains → add `efficiencymedia.com` and `www.efficiencymedia.com`. Update DNS at the registrar (Vercel will show the exact records).

5. **Future deploys** — `git push` to `main` and Vercel builds + ships automatically.

> The site uses no server-only features (no API routes, no DB, no env vars). It's fully static — works on any host that serves `.next` output, but Vercel is the path of least resistance.

---

## Lighthouse expectations

Target — and what the build is already engineered to hit on Vercel:

- **Performance** 95+ (static HTML, single page, no runtime data fetch, `next/font` self-hosts fonts, no third-party scripts loaded by default)
- **Accessibility** 95+ (semantic HTML, labeled forms, skip link, reduced-motion support, color contrast)
- **Best Practices** 100
- **SEO** 100 (metadata, sitemap, robots, semantic headings, mobile viewport)

If a Lighthouse score drops below target after the client adds content, the most common culprits are: unoptimized hero images (use `next/image`), or third-party tags (analytics/pixels) loaded synchronously — load those via `next/script` with `strategy="afterInteractive"` or `lazyOnload`.
