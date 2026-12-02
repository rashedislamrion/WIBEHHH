# Project Structure

This document describes the directory and file organization of **PEPTIQUES HARITAKI – Third Eye**.

## Root Directory

- `app/` — Next.js App Router entrypoints, layout, global styles, and favicon
- `components/` — Modular React components for landing page sections and shared UI primitives
- `lib/` — Centralized content, configuration, starfield generator, and utility functions
- `hooks/` — Custom React hooks (`use-mobile.ts`)
- `public/images/` — Publicly served static image assets
- `src/assets/images/` — Source visual assets
- `docs/` — Project documentation (`PROJECT_STRUCTURE.md`, `SETUP.md`)
- `package.json` — Dependencies and npm scripts
- `next.config.ts` — Next.js configuration
- `tsconfig.json` — TypeScript configuration
- `postcss.config.mjs` — PostCSS configuration for Tailwind CSS v4
- `eslint.config.mjs` — ESLint configuration

## App Router (`app/`)

- `app/layout.tsx` — Root layout with Google Fonts (`Cormorant Garamond`, `DM Sans`) and SEO/OpenGraph metadata
- `app/page.tsx` — Main landing page assembling all 5 sections inside `<header>`, `<main>`, and `<footer>`
- `app/globals.css` — Tailwind CSS v4 imports, custom theme tokens, smooth scrolling, and reduced-motion rules
- `app/icon.svg` — Site favicon

## Components (`components/`)

### Page Sections
- `HeroSection.tsx` — Opening hero section with primary headline, visual, and CTA
- `SystemsSection.tsx` — Systems overview section
- `CalcificationSection.tsx` — Pineal calcification educational section
- `BloodBrainBarrierSection.tsx` — Blood-brain barrier section
- `ProductClosingSection.tsx` — Closing product showcase and final CTA

### Shared UI Primitives
- `CtaButton.tsx` — Reusable call-to-action button linked to `CHECKOUT_URL`
- `FloatingVisual.tsx` — Animated floating visual wrapper using Motion
- `BotanicalLeaves.tsx` — Decorative botanical leaf elements
- `RevealSection.tsx` — Scroll-triggered reveal animation wrapper
- `StarfieldBackdrop.tsx` — Ambient starfield background

## Library (`lib/`)

- `lib/content.ts` — Centralized website copy, headlines, pull-quotes, and image metadata
- `lib/config.ts` — Single `CHECKOUT_URL` constant and site-wide configuration
- `lib/stars.ts` — Starfield coordinate/animation data
- `lib/utils.ts` — Utility helpers (e.g. `cn` class-name merger)
- `lib/content.test.ts` — Content validation tests
