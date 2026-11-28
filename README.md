# CRX Digital Solutions portfolio

A Next.js portfolio for CRX Digital Solutions, presenting selected work, web design and development, software development, and digital marketing. The site uses TypeScript, Tailwind CSS, Motion, and a static export suitable for Hostinger shared hosting. The contact form uses a separate PHP and PHPMailer service.

## Run locally

Use Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Next.js. The contact endpoint requires separate PHP and SMTP configuration. See [Hostinger deployment](docs/HOSTINGER_DEPLOYMENT.md) for setup, security, deployment and rollback.

## Build and verify

```bash
npm run lint
npm run typecheck
npm run build
```

The static site is generated in `out/`. To inspect it locally, run `php -S 127.0.0.1:4186 -t out` and visit that address. To run browser checks against the exported site, install Playwright Chromium with `npx playwright install chromium`, then run `npm run test:browser` in another terminal. The PHP backend checks run with `node scripts/check-contact.mjs` after installing its Composer dependencies.

## Search visibility and launch

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the confirmed production HTTPS origin before building for release. Without it, the export blocks search indexing and does not publish canonical URLs or a populated sitemap. Set the confirmed public URL before deployment and rebuild. `NEXT_PUBLIC_CONTACT_ENDPOINT` defaults to `/api/contact.php`; credentials belong in private server configuration, never in frontend environment variables.

After launch, verify that the HTTPS homepage and nested URLs return successful responses, `robots.txt` permits crawling, page source has the correct canonical URL, and `/sitemap.xml` lists the production URLs. Add and verify the domain in Google Search Console and Bing Webmaster Tools, submit the sitemap, and monitor indexing and search performance. See [search visibility recommendations](docs/SEO_RECOMMENDATIONS.md) for the remaining content and AI search work.

## Project structure

- `src/app` contains pages, metadata, sitemap and robots rules.
- `src/content/projects.ts` contains the case-study data.
- `src/components` contains layout, sections and interactive components.
- `public/brand` contains the supplied logo assets, and `public/projects` contains project previews.
- `backend` contains the PHP contact handler, configuration example and Composer lockfile.
- `docs/IMPLEMENTATION_PLAN.md` records implementation and verification.

Confirm permission to publish project screenshots and provide verified business contact details before launch. Configure a verified sender and test email delivery on the hosting environment.
