# ANS Media Landing Page

A modern, animated marketing landing page built with **Next.js (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

Goal → solution → impact: I built this site to present ANS Media’s services with a premium, conversion-focused experience; I implemented it using reusable section components, Tailwind v4 styling, and Motion animations; the result is a fast, responsive landing page with a modern “glass” UI and clean structure that’s easy to extend.

## What’s inside

- **Animated hero + sections**: Hero, Services, Features, Stats, Footer
- **Motion animations** via `motion` (`motion/react`)
- **Icons** via `lucide-react`
- **Glassmorphism UI** helper: `GlassCard`
- **Custom 404 page** at `src/app/not-found.tsx`

## Tech stack

- **Framework**: Next.js `16.1.6` (App Router)
- **UI**: React `19.2.3`
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (loaded via `@import "tailwindcss";` in `src/app/globals.css`)
- **Linting**: ESLint (Next.js config)

## Getting started

### Prerequisites

- Node.js (recommended: current LTS)
- pnpm (this repo includes `pnpm-lock.yaml`)

### Install

```bash
pnpm install
```

### Run locally

```bash
pnpm dev
```

Then open `http://localhost:3000`.

## Useful scripts

```bash
pnpm dev      # start dev server
pnpm build    # production build
pnpm start    # run production server
pnpm lint     # run eslint
```

## Project structure

```text
src/
  app/
    globals.css       # Tailwind + base styles
    layout.tsx        # root layout + metadata
    page.tsx          # home page composition
    not-found.tsx     # custom 404 page
  components/
    features/Features.tsx
    footer/Footer.tsx
    global/GlassCard.tsx
    home/HeroSection.tsx
    services/Services.tsx
    stats/Stats.tsx
```

## Notes

- **Remote images**: `next.config.ts` allows `next/image` to load images from `images.unsplash.com`.
- **Path alias**: `@/*` maps to `src/*` (see `tsconfig.json`).
- **Environment variables**: none required (no `.env` files included).
- **Placeholder links/content**: the footer social links are currently `href="#"` and meant as marketing placeholders (see `src/components/footer/Footer.tsx`).

## Deployment

This is a standard Next.js app:

- **Vercel**: import the repo and deploy
- **Any Node host**: run `pnpm build` then `pnpm start`
