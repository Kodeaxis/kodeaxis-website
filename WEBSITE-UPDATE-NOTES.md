# KodeAxis website update

## Changes in this version
- Added a Technologies We Use section to the homepage and About page.
- Replaced individual founder/team profiles with a company-focused How We Work section.
- Removed individual profile photos from public assets.
- Removed founder-specific structured data from the organization SEO schema.
- Kept existing services, projects, contact form, and other site content.

## Before publishing
- Run `npm ci` and `npm run build` in the project directory.
- Test the homepage and About page on desktop and mobile.
- Confirm the technology list reflects the team's actual capabilities before making service commitments.
- Deploy using the existing Cloudflare configuration.

Note: A production build could not be verified in this environment because dependency installation timed out.

## Approved copy applied (20 Dec 2026)
- Homepage hero now leads with the website offer: packages from NPR 14,999, WhatsApp CTA (+977 9701854221), Kathmandu, Nepal, 50% advance / 50% on launch.
- Website packages everywhere (homepage, /services, /pricing): Starter starting NPR 14,999 (1–2 weeks), Business starting NPR 24,999 (2–3 weeks, most popular), Growth / Custom starting NPR 44,999 (3–5 weeks). Domain/hosting at cost in the client's name.
- WhatsApp links added to nav, hero, package cards, pricing intro, CTA band, contact card and footer.
- Jalapadevi project, footer link, SEO mention and public/projects/jalapadevi.webp removed. Projects are now Your Tiffin and Nepal Education Hub.
- FAQ, page titles/meta and index.html updated to match. No PAN/registration claim (registration in process).
- Note: src/seo.js SITE_URL is still https://kodeaxis.com.np — update it when the final domain (kodeaxisnp.com) is bought and connected.
