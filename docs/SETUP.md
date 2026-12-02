# Setup & Deployment Guide

## Prerequisites

- **Node.js** 20.x or later
- **npm** 10.x or later

## Local Installation

```bash
git clone https://github.com/rashedislamrion/WIBEHHH.git
cd WIBEHHH
npm ci
```

*(Use `npm install` if no `package-lock.json` is present.)*

## Running Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Verification

```bash
npm run lint
npm run build
npm run start
```

## Customization

- **Website Copy:** Edit `lib/content.ts` to update headlines, paragraphs, pull-quotes, and image metadata.
- **Checkout URL:** Edit `CHECKOUT_URL` in `lib/config.ts`. All CTA buttons reference this single constant.

## Deploying to Vercel

1. Push your code to GitHub (`main` branch).
2. Import the repository in [Vercel](https://vercel.com).
3. Keep the default **Next.js** framework preset (`npm run build`).
4. No environment variables are required. Click **Deploy**.
