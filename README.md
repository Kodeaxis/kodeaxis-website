# KodeAxis Website

**Technology. Creativity. Growth.**

> Don't just imagine the future. Engineer it.

The official website of **KodeAxis**, Kathmandu, Nepal. KodeAxis helps businesses grow with websites, apps, AI automation, design and digital marketing — built to get enquiries, not just to look good.

🌐 **Live:** [kodeaxisnp.com](https://kodeaxisnp.com)
💬 **WhatsApp:** [+977 9701854221](https://wa.me/9779701854221)
📧 **Email:** tech@kodeaxisnp.com
📍 **Location:** Kathmandu, Nepal
🕘 **Hours:** Sunday–Friday, 9 AM–6 PM

## Website packages

| Package | Starting price | Timeline | Best for |
| --- | --- | --- | --- |
| Starter | NPR 14,999 | 1–2 weeks | A new business that needs to look real online |
| Business | NPR 24,999 | 2–3 weeks | A growing business that wants enquiries |
| Growth / Custom | NPR 44,999 | 3–5 weeks | Online selling, booking, or custom features |

50% advance, 50% on launch. Domain and hosting are charged separately at cost, in the client's name.

Monthly social media handling starts at NPR 14,999/month (NPR 24,999/month with shoot); setup is quoted separately after a scope check.

## Features

- **Mobile-first React + Vite site** — fast on any phone, even on slow connections
- **Packages and pricing pages** with clear starting prices and timelines
- **Service pages** for hotels, clinics, salons, social media handling and Google Maps reviews
- **Behind the Business** — KodeAxis's original series visiting real businesses in Nepal; first episode launches 9 January 2027 on YouTube ([@Behind-The-Business9](https://www.youtube.com/@Behind-The-Business9))
- **Projects** — real work, including Nepal Education Hub
- **Blog** with practical guides for businesses in Nepal
- **FAQ** covering pricing, timelines, payment, and ownership
- **Contact, partnership, and newsletter forms** delivered by email through a Cloudflare function and [Resend](https://resend.com) — the API key stays server-side in environment variables and is never in the website code
- **WhatsApp call-to-action buttons** throughout the site for one-tap enquiries
- **SEO-ready** — per-page titles/descriptions, prerendered HTML for every route, `sitemap.xml`, and `robots.txt` generated at build time

## Tech stack

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?style=flat&logo=cloudflare&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)

- **Frontend:** React 18, Vite 6, Lucide icons, plain CSS
- **Hosting:** Cloudflare Workers with static assets (`dist`), deployed from GitHub
- **Forms/API:** Cloudflare function at `functions/api/contact.js`, email via Resend
- **SEO:** build-time prerender script (`scripts/prerender.mjs`)

## Getting started

Requirements: [Node.js LTS](https://nodejs.org/) and Git.

```bash
git clone https://github.com/Kodeaxis/kodeaxis-website.git
cd kodeaxis-website
npm install
npm run dev
```

Open the local URL Vite prints (usually http://localhost:5173).

### Build for production

```bash
npm run build
```

This runs the Vite build and the prerender script, producing the production site in `dist/`, including one HTML file per page plus `sitemap.xml` and `robots.txt`. It also regenerates `worker-build/index.js` from `functions/` (via `wrangler pages functions build`), so contact-form changes in `functions/api/contact.js` always deploy — never edit `worker-build/index.js` by hand.

### Test the contact form locally

Copy `.dev.vars.example` to `.dev.vars` and add your own Resend key there. **Never commit real keys** — `.dev.vars` is for local use only.

```bash
npm run dev:api
```

This builds the site and serves it with the API function locally on port 8788.

## Deployment

The site deploys on **Cloudflare** through Git integration: pushes to `main` build and deploy automatically.

- Build command: `npm run build`
- Output directory: `dist`
- Worker entry: `worker-build/index.js` (see `wrangler.jsonc`), serving static assets and routing `/api/*` to the worker first

## Environment variables

Set these in Cloudflare (Settings → Variables and Secrets). Names only — never commit values.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, for forms | Resend API key with sending access (secret) |
| `CONTACT_FROM` | No | Sender identity once a domain is verified in Resend |
| `CONTACT_TO` | No | Inbox that receives form submissions |
| `ALLOWED_ORIGINS` | No | Extra website origins allowed to submit forms, comma-separated |

## Project structure

```text
src/                    React app (pages, FAQ data, SEO config, styles)
functions/api/contact.js  Contact/partnership/newsletter form handler (Resend)
public/                 Static assets (brand, project images, favicon)
scripts/prerender.mjs   Build-time prerender, sitemap, and robots generation
worker-build/index.js   Cloudflare Worker entry for production
index.html              App shell and meta tags
wrangler.jsonc          Cloudflare Workers configuration
```

## Work with KodeAxis

Need a website, social media handling, or AI automation for your business in Nepal? Message us on WhatsApp and tell us what you sell — we'll reply with a fixed quote.

- 💬 WhatsApp: [+977 9701854221](https://wa.me/9779701854221)
- 📧 Email: tech@kodeaxisnp.com
- 📍 Kathmandu, Nepal

> Don't just imagine the future. Engineer it.
