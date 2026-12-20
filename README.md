# KodeAxis Portfolio

A responsive React + Vite portfolio website designed for free static hosting on Cloudflare Pages.

## 1. Requirements

Install:
- Node.js LTS: https://nodejs.org/
- Git: https://git-scm.com/
- VS Code: https://code.visualstudio.com/

## 2. Run it on your computer

Open this folder in VS Code. Open Terminal > New Terminal and run:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:5173).

## 3. Customize before publishing

Open `src/main.jsx` and update:

- `WHATSAPP_NUMBER`: your WhatsApp number with country code, digits only. Example format: `97798XXXXXXXX`.
- `CONTACT_EMAIL`: your real contact email.
- `projects`: replace the sample project descriptions with accurate information and add real project links when ready.
- Footer social links: replace the generic GitHub, LinkedIn, and Instagram links with your own profiles.

Also review the service descriptions and About section so they accurately represent KodeAxis.

## 4. Build for production

```bash
npm run build
```

Vite creates the production website inside the `dist` folder.

## 5. Deploy free on Cloudflare Pages

1. Create a GitHub account at https://github.com/
2. Create a new repository, for example `kodeaxis-portfolio`.
3. Upload/push this project to that repository.
4. Sign in at https://dash.cloudflare.com/
5. Open **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
6. Select your GitHub repository.
7. Set the build configuration:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
8. Click **Save and Deploy**.

Cloudflare will give you a temporary `*.pages.dev` URL.

## 6. Connect your .com.np domain

In Cloudflare Pages:
1. Open your Pages project.
2. Go to **Custom domains**.
3. Add your root domain, such as `kodeaxis.com.np`.
4. Follow the DNS instructions Cloudflare displays.
5. Add `www.kodeaxis.com.np` too if you want the www version.

Your domain registrar may require you to change nameservers to Cloudflare. Follow the exact nameservers and DNS records shown in your Cloudflare account. Do not guess them.

Once DNS is verified, Cloudflare provisions HTTPS automatically.

## Notes

- This is a static frontend. It does not include a database, admin dashboard, login system, or backend API.
- Contact buttons open WhatsApp and email. They do not store form submissions.
- Do not publish private API keys in frontend code.
- Free hosting has usage limits and terms; check Cloudflare's current plan details.

## SEO setup

- Edit `src/seo.js`: set `SITE_URL` to your real domain, and add your Google Analytics ID (`GA_ID`), Search Console code (`GSC_TOKEN`) and real social profile URLs (`SOCIAL_URLS`) when you have them.
- Page titles and descriptions for every page are in the `routes` list in `src/seo.js`.
- `npm run build` creates one HTML file per page, plus `sitemap.xml` and `robots.txt`, in `dist`.
- After deploying, add the site in Google Search Console and submit `https://your-domain/sitemap.xml`.

## Contact form (email delivery)

The contact, partnership and newsletter forms send through a secure backend, `functions/api/contact.js`, which runs on Cloudflare Pages Functions and emails `kodeaxis.official@gmail.com` through Resend. No email app is ever opened. The API key stays on the server and is never in the website code.

One-time setup:
1. Create a free account at https://resend.com using **kodeaxis.official@gmail.com**.
2. In Resend, open **API Keys** and create a key with sending access.
3. In Cloudflare, open your Pages project, then **Settings > Variables and Secrets**, and add a secret named `RESEND_API_KEY` with that key (add it for Production, and for Preview if you use previews). Redeploy.
4. Deploy through the Git connection described above. The `functions` folder is only included when Cloudflare builds the project from Git, not when you upload only the `dist` folder.
5. Open `/contact` on the live site, send a real test enquiry, and check the inbox (and spam folder).

Notes:
- Until you verify your own domain in Resend, emails are sent from `onboarding@resend.dev`, and Resend only delivers those to the email address that owns the Resend account. That is why step 1 uses the same Gmail address. To send from your own domain later, verify the domain in Resend and set a `CONTACT_FROM` variable, for example `KodeAxis Website <enquiries@yourdomain.com>`.
- Optional variables: `CONTACT_TO` (defaults to kodeaxis.official@gmail.com) and `ALLOWED_ORIGINS` (extra website addresses allowed to submit, comma-separated).
- Spam protection: hidden honeypot field, minimum fill time, same-site origin check, size limits and server-side validation.
- Local testing: copy `.dev.vars.example` to `.dev.vars` and add a key, then run `npm run dev:api` (serves the site and function on port 8788). `npm run dev` forwards `/api` to it.
