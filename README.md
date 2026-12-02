# PEPTIQUES HARITAKI – Third Eye

A mobile-first, long-scroll editorial landing page for **PEPTIQUES HARITAKI – Third Eye**, built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, and Motion (`motion/react`).

## Overview

This project is a high-craft product landing page designed with an editorial layout, smooth scroll-triggered animations, and centralized content/configuration management. All visual assets are stored locally with no external CDN or environment variable dependencies.

## Main Features

- **Mobile-First Editorial Layout:** Five structured sections (`HeroSection`, `SystemsSection`, `CalcificationSection`, `BloodBrainBarrierSection`, `ProductClosingSection`) assembled in `app/page.tsx`.
- **Smooth Animations:** Scroll-triggered reveals, floating visuals, and ambient starfield backdrop powered by `motion/react` with `prefers-reduced-motion` support.
- **Centralized Content & Config:** Edit all website copy in `lib/content.ts` and the checkout link in `lib/config.ts`.
- **Self-Contained Assets:** All images are bundled locally in `public/images/` and `src/assets/images/`.

## Technology Stack

- **Framework:** Next.js 15 (`App Router`)
- **UI Library:** React 19
- **Language:** TypeScript 5.9
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, `tw-animate-css`)
- **Animations:** Motion (`motion/react`)
- **Icons:** `lucide-react`
- **Linting:** ESLint 9 (`eslint-config-next`)

## Project Architecture & Directory Structure

```text
├── app/
│   ├── globals.css          # Tailwind CSS v4 setup, theme fonts, smooth scrolling
│   ├── icon.svg             # Site favicon
│   ├── layout.tsx           # Root layout, Google Fonts, SEO/OpenGraph metadata
│   └── page.tsx             # Main landing page assembling all sections
├── components/
│   ├── BloodBrainBarrierSection.tsx
│   ├── BotanicalLeaves.tsx
│   ├── CalcificationSection.tsx
│   ├── CtaButton.tsx
│   ├── FloatingVisual.tsx
│   ├── HeroSection.tsx
│   ├── ProductClosingSection.tsx
│   ├── RevealSection.tsx
│   ├── StarfieldBackdrop.tsx
│   └── SystemsSection.tsx
├── docs/
│   ├── PROJECT_STRUCTURE.md # Detailed architecture breakdown
│   └── SETUP.md             # Setup & deployment guide
├── hooks/
│   └── use-mobile.ts        # Responsive viewport hook
├── lib/
│   ├── config.ts            # Single CHECKOUT_URL constant & site config
│   ├── content.ts           # Centralized copy & image metadata
│   ├── content.test.ts      # Content tests
│   ├── stars.ts             # Starfield data
│   └── utils.ts             # Utility helpers
├── public/images/           # Publicly served static images
├── src/assets/images/       # Source image assets
├── next.config.ts           # Next.js configuration
├── package.json             # Dependencies and scripts
└── tsconfig.json            # TypeScript configuration
```

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/rashedislamrion/WIBEHHH.git
cd WIBEHHH
npm ci
```

*(If `package-lock.json` is not used, run `npm install`.)*

## Development

Run the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

Run linting and build the optimized production bundle:

```bash
npm run lint
npm run build
npm run start
```

## Configuration & Customization

- **Edit Website Content:** Update any headline, paragraph, pull-quote, or image metadata in `lib/content.ts`.
- **Update Checkout URL:** Edit `CHECKOUT_URL` in `lib/config.ts`. All CTA buttons pull from this single constant.

## Images & Assets

All visual assets are stored locally in `public/images/` and `src/assets/images/`. No external CDN or API keys are required.

## Deployment (Vercel)

1. Push your repository to GitHub (`main` branch).
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import `rashedislamrion/WIBEHHH` and keep the **Next.js** preset (`npm run build`).
4. Click **Deploy** (no environment variables required).

## Documentation

- [Project Structure](docs/PROJECT_STRUCTURE.md)
- [Setup & Deployment Guide](docs/SETUP.md)
- [Contributing](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)

## License

This project's source code is licensed under the [MIT License](LICENSE). Third-party libraries, fonts (`Cormorant Garamond`, `DM Sans`), and icons (`lucide-react`) remain subject to their respective licenses.
