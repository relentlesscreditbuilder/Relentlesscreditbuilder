# Relentless Credit Builder — Website

A marketing website for **Relentless Credit Builder** (tri-bureau credit repair + business funding
readiness), built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Pages

- `/` — Home
- `/credit-repair` — Credit repair service page
- `/business-funding` — Business funding readiness page
- `/how-it-works` — 5-step process
- `/the-method` — The Relentless 60-day method
- `/credit-impact` — Interactive auto/mortgage cost calculator
- `/results` — Client results
- `/about` — Company story, founder, principles
- `/contact` — Contact form
- `/free-consultation` — Free consultation lead form
- `/apply` — Full client intake form
- `/api/lead` — API route that receives form submissions (currently logs server-side; wire this up
  to your CRM/email/DisputeFox intake for production use)

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Deploying to Netlify

This repo includes a `netlify.toml` already configured for Next.js (via the official
`@netlify/plugin-nextjs` build plugin), so Netlify will auto-detect everything.

### Option A — Netlify Dashboard (recommended, ~2 minutes)

1. Push this repository to GitHub (already done if you're reading this from the repo).
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Choose **GitHub**, authorize Netlify, and select this repository
   (`relentlesscreditbuilder/Relentlesscreditbuilder`), branch `arena/01a054b0-relentlesscreditbuilder`
   (or `main` once merged).
4. Netlify will detect the Next.js framework and the `netlify.toml` build settings automatically:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Plugin: `@netlify/plugin-nextjs`
5. Click **Deploy site**. Netlify will install dependencies, build, and deploy. You'll get a live
   `*.netlify.app` URL, and you can attach a custom domain afterward under **Site settings → Domain
   management**.

### Option B — Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init      # links this folder to a Netlify site (new or existing)
netlify deploy --build --prod
```

## Notes

- Lead forms (`/contact`, `/free-consultation`, `/apply`) post to `/api/lead`, which currently logs
  submissions server-side. Before going live, connect this route to your CRM, email provider, or
  DisputeFox intake API so leads are captured somewhere durable.
- All compliance/disclaimer copy (CROA notice, "not a lender" language, "individual results vary",
  etc.) is included throughout and should be reviewed by the business owner/compliance counsel before
  launch.
- `public/logo.png`, `public/founder.jpg`, and `public/hero-bg.jpg` are AI-generated placeholder brand
  assets — swap them for real brand photography/logo files when available.
