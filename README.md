# Abdul Hadi — Portfolio

Personal portfolio for Abdul Hadi, Senior Full-Stack Developer. Built with Next.js (App Router), React, Tailwind CSS v4, and Framer Motion.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional; defaults work out of the box
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Where to edit content

Everything lives in **`src/lib/site.ts`**: profile and links, about copy and counters, skill groups, experience, projects, education, and contact settings.

- **Project screenshots:** add an image to `public/projects/` and set `image: "/projects/name.webp"` on the project. It is rendered with `next/image`; without one, the card shows a gradient cover.
- **CV:** replace `public/cv/Abdul_Hadi_CV_2026.pdf` (the "Download CV" button points to it).
- **Skill icons:** map keys live in `src/components/icons.tsx`. Skills without an icon get a letter badge.

## Contact form

Set `NEXT_PUBLIC_CONTACT_MODE`:

- `mailto` (default): opens the visitor's email client with the message pre-filled. No backend needed.
- `api`: POSTs to `/api/contact`. Set `CONTACT_WEBHOOK_URL` to forward submissions to a webhook. Without it, the route validates and logs the message but does not deliver it.

## Structure

```
src/
  app/
    layout.tsx        fonts, SEO metadata, JSON-LD, pre-paint theme script
    page.tsx          section composition
    opengraph-image.tsx
    api/contact/route.ts
  components/
    Navbar, Hero, About, Skills, Experience, Projects, Education, Contact, Footer
    PageLoader, CustomCursor (desktop, toggleable), ThemeToggle, icons.tsx
    ui/               Reveal/Stagger, AnimatedCounter, TypingText, TiltCard, Magnetic, Button
  lib/site.ts         all content
```

## Deploy to Vercel

1. Import the repo in Vercel (framework preset: Next.js).
2. Set `NEXT_PUBLIC_SITE_URL` to the production URL (and optionally the contact variables).
3. Deploy. No other configuration is required.

## Accessibility and performance notes

- Dark theme by default with a persisted light/dark toggle; no theme flash on load.
- Respects `prefers-reduced-motion` (Framer Motion `reducedMotion="user"` plus CSS fallbacks).
- Skip link, visible focus rings, labelled icon buttons, and `aria-current` on the active nav link.
- Tilt, magnetic and cursor effects are pointer-only and disabled on touch devices.
- Hero and below-the-fold content are server-rendered; animations are client-only.
