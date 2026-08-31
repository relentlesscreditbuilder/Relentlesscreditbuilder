# Relentless Credit Builder — Website

Marketing website for **Relentless Credit Builder** (tri-bureau credit repair +
business funding readiness), built as a **Base44 CLI project**: a Vite + React
site (prerendered static HTML for SEO) with a Base44 backend for lead capture,
deployed end-to-end with the `base44` CLI to Base44 hosting at
**www.relentlesscreditbuilder.com**.

```
base44/                      # Base44 backend (managed by the Base44 CLI)
├── config.jsonc             # project + site config (outputDirectory: ./dist)
├── entities/Lead.jsonc      # lead data model (contact / consultation / intake)
└── functions/submitLead/    # backend function that stores form submissions
    ├── entry.ts
    └── function.jsonc

src/                         # Vite + React frontend (TypeScript)
├── main.tsx                 # routes (prerendered by vite-react-ssg)
├── Layout.tsx               # header + footer shell
├── components/              # shared UI + forms
├── lib/base44Client.ts      # Base44 SDK wrapper (demo mode when unlinked)
└── pages/                   # 11 pages: /, /credit-repair, /business-funding,
                             # /how-it-works, /the-method, /credit-impact,
                             # /results, /about, /contact, /free-consultation, /apply

public/                      # logo, founder photo, favicon (swap for real brand assets)
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/credit-repair` | Credit repair service |
| `/business-funding` | Business funding readiness |
| `/how-it-works` | 5-step process |
| `/the-method` | The Relentless 60-day method |
| `/credit-impact` | Interactive auto/mortgage cost calculator |
| `/results` | Client results |
| `/about` | Company story, founder, principles |
| `/contact` | Contact form |
| `/free-consultation` | Free consultation lead form |
| `/apply` | Full client intake form |

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # prerenders every route to dist/ (static HTML)
npm run preview    # serve the production build locally
```

The build uses `vite-react-ssg`, so each route is emitted as its own HTML file
(`dist/index.html`, `dist/credit-repair/index.html`, …). That means clean,
SEO-friendly URLs work on Base44's static hosting with no server rewrites.

## Deploying with the Base44 CLI

Install the CLI (Node 20.19+):

```bash
npm install -g base44
base44 --version
```

Then, from this repo:

```bash
# 1. Authenticate (opens a browser/device-code flow)
base44 login

# 2. Link this folder to a Base44 app (new or existing)
base44 link            # or: base44 create relentless-credit-builder

# 3. Deploy everything — entities, functions, and the built site
base44 deploy --build

# 4. Open the published site
base44 site open
```

`base44 deploy` pushes the `Lead` entity and the `submitLead` function, runs
`npm run build`, and uploads `dist/` to Base44 hosting. You can also deploy
pieces individually: `base44 entities push`, `base44 functions deploy`,
`base44 site deploy -y`.

### Connecting www.relentlesscreditbuilder.com

In the Base44 dashboard for your app (or `base44 dashboard open`), go to
**Settings → Domains**, add `www.relentlesscreditbuilder.com`, and point the
DNS records your provider gives you at your domain registrar. SSL is handled
automatically. Full walkthrough: https://docs.base44.com/Setting-up-your-app/Connecting-an-external-domain.md

## Lead capture

All three forms (`/contact`, `/free-consultation`, `/apply`) submit through
`src/lib/base44Client.ts`, which calls the `submitLead` backend function via
the Base44 SDK:

```
base44.functions.invoke('submitLead', { ...formData, variant })
```

The function validates the payload and writes a record to the **Lead** entity
(`base44/entities/Lead.jsonc`). View submissions in the Base44 dashboard under
**Data** (or query them with the SDK). You can also attach automations
(e.g. email yourself on new leads) from the dashboard.

**Demo mode:** if `VITE_BASE44_APP_ID` isn't set (plain `npm run dev` before
linking), forms still work but only log locally and show a clear demo-mode
note — nothing is sent anywhere until you `base44 login` + `base44 deploy`.

## Notes

- All compliance/disclaimer copy (CROA notice, "not a lender" language,
  "individual results vary", etc.) is included throughout and should be
  reviewed by the business owner/compliance counsel before launch.
- `public/logo.png`, `public/founder.jpg`, and `public/hero-bg.jpg` are
  placeholder brand assets — swap them for real brand photography/logo files
  when available.
- The Base44 CLI pulls one of its dependencies (`@deno/loader`) from
  `npm.jsr.io`. If `npm install -g base44` fails with a TLS/network error on
  that host, retry — it's a transient connectivity issue on the machine
  running the install.
