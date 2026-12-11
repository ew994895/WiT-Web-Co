# WiT Web Co.

The official website for WiT Web Co., Ethan Witkowski's independent web design
and development business serving small businesses across Greater Philadelphia.
Services include business-owned websites, workflow automation, app integrations,
custom tools, and optional updates and care. Projects are scoped individually. No public prices or fixed packages are promised.

## Ownership-led website — October 28, 2026

The homepage introduces local service, portfolios/catalogs, and custom tools;
explains client-controlled accounts, source and licensing handoff on full
payment, third-party costs, and optional support; and links to a detailed
approach page. An interactive example switches between three explicitly
fictional business designs. The Work page includes WiT Lead Finder alongside
Witty Games, Earthware Sustainable Goods, and the personal portfolio. AI additions are deferred.

WiT Lead Finder is separately published at
https://wit-lead-finder.ejwit004.workers.dev/ with source at
https://github.com/ew994895/WiT-Lead-Finder. Its application files were published
byte-for-byte from the original local project, without product changes.
It still saves notes/statuses in the visitor's browser and relies on public
map services; this release does not create an authenticated marketing dashboard.
Its original README and UI still describe local use. Public hosting does not
change its data coverage, search limits, browser-local storage, or service terms.

The discarded local design direction was backed up to
`/private/tmp/wit-web-co-discarded-direction-20261028` before replacement.

## Dedicated pages — October 28, 2026

About (`/about`) and Let's Talk (`/contact`) have their own pages and metadata.
The homepage keeps short introductions linking to them. Navigation includes an
explicit Home link, and project CTAs go to `/contact`. Both new pages are in the
sitemap. Contact remains email-only; form delivery is still unconfigured.

## Hosting

This is an independent company website deployed directly to Cloudflare Workers,
not a ChatGPT Sites publication. The production Worker is `wit-web-co`; its
existing D1 database is configured in `vite.config.ts`. Do not reintroduce Sites
hosting configuration or use Sites publishing tools for this project.

Live website: https://witwebco.com

Both `witwebco.com` and `www.witwebco.com` are configured as custom domains on
the existing Worker. The `www` and original Workers addresses redirect to the
primary HTTPS address, preserving paths and query strings.

Before publishing, run `npm run verify`, commit the release changes, push to
GitHub, and verify the remote branch points to that commit. Then run
`npm run deploy:cloudflare` to publish the build from that same source revision.
Do not deploy uncommitted or unpushed application changes. Verify the live pages
after publishing. Deployment preserves dashboard-set variables and secrets.

## What's included

- Responsive landing page and mobile navigation
- Four selected projects: WiT Lead Finder, Witty Games, Earthware Sustainable Goods, and Witty’s Website
- Work, services, founder, process, privacy, and contact sections
- Skip navigation, keyboard-accessible mobile menu, and visible focus states
- Canonical, social preview, sitemap, robots, structured data, and branded icon metadata
- Direct email, optional Formspree inquiries, and privacy-friendly event measurement
- Response security headers, a custom not-found experience, and automated production smoke tests
- Cloudflare-compatible production build powered by vinext

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to view the site.

## Production check

```bash
npm run verify
```

## Contact inbox

The project form uses Formspree when `FORMSPREE_FORM_ID` is configured in the
Worker’s runtime variables. The form sends name, email, project type, and
message directly to the verified Formspree form. It uses Formspree spam
filtering and a honeypot, and shows the public email as a fallback.

1. In Formspree, create the project inquiry form and set its Email workflow
   action to the verified `ejwit007@gmail.com` address.
2. Submit a labeled test and confirm the notification arrives at that address
   and uses the test sender as Reply-To.
3. Add the form ID (the portion after `/f/`) as `FORMSPREE_FORM_ID` in the
   `wit-web-co` Worker’s runtime variables. To test locally, configure it in
   `.env.local` using `.env.example`.
4. Submit one labeled inquiry from the live Contact page and verify inbox receipt.

Without a configured form ID, `/contact` shows direct email contact. The legacy
D1/Resend endpoint remains disabled and does not collect new inquiries. Existing
D1 inquiry records are retained. Anonymous analytics do not include form fields.

## Launch follow-up

- The permanent domain is `witwebco.com`. Canonical URLs, structured data, robots, and sitemap share `SITE_URL` in `app/lib/site.ts`.
- Complete email provider setup and delivery verification before enabling form collection.
- Review each independent product separately before promoting it as a production service.
- Keep AI integrations scoped individually; no AI provider is called by this marketing website.

## Verification notes — October 16, 2026

Type checking, linting, the production build, and all nine tests pass. Desktop
and 390px phone layouts were checked in the browser, including project assets
and mobile navigation. Cloudflare tooling was updated to resolve a local
runtime/compatibility-date mismatch. Build output still includes framework
sourcemap and route-classification warnings.

The full npm audit reports 11 remaining development/build dependency findings
(7 high, 4 moderate), centered on glob matching through vinext/lint tooling and
Drizzle Kit's older esbuild toolchain. The production-only audit reports none.
These are unresolved dependency findings, not a completed security audit; do
not use forced package downgrades as a substitute for a tested tooling update.

## Project showcase

The homepage highlights Earthware Sustainable Goods and Witty Games. The Work
page displays screenshots and live links for all four selected projects. The
homepage also introduces services, website ownership, and direct contact.
