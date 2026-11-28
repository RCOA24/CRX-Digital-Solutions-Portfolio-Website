<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/CRX-LOGO-fin_white.svg">
    <img src="public/brand/CRX-LOGO-fin_blue.svg" alt="CRX Digital Solutions" width="240">
  </picture>
</p>

<h1 align="center">Create. Refine. eXpand.</h1>

<p align="center">Design. Development. Digital growth.</p>

---

## Built with purpose

CRX Digital Solutions connects web design and development, software development, and digital marketing to help businesses build a stronger digital presence.

This repository contains the CRX portfolio website: a place to explore selected work, understand our services, and start a conversation about what comes next.

| Create. | Refine. | eXpand. |
| --- | --- | --- |
| Design websites and develop software around real business needs. | Improve usability, performance, and the customer experience. | Connect strategy and digital marketing to opportunities for growth. |

## The website

The portfolio combines an editorial presentation with a practical, maintainable foundation. Next.js, TypeScript, Tailwind CSS, and Motion power the frontend. A separate PHP and PHPMailer service handles contact inquiries. The frontend exports as static files for Hostinger shared hosting.

Explore the homepage, selected work, project case studies, services, about, and contact pages. Project details live in `src/content/projects.ts`, so new case studies can use the existing page structure.

## Get started

Use Node.js 24 and npm, then install the dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open the local URL printed by Next.js. The contact form requires separate PHP and SMTP configuration. The [Hostinger deployment guide](docs/HOSTINGER_DEPLOYMENT.md) covers local setup and the production mail service.

## Verify and build

```bash
npm run lint
npm run typecheck
npm run build
```

The production build creates `out/`. To preview the export, run `php -S 127.0.0.1:4186 -t out` and open that address. For browser checks, install Chromium with `npx playwright install chromium`, then run `npm run test:browser` in another terminal. Run `node scripts/check-contact.mjs` for PHP backend checks after installing the Composer dependencies.

## Before launch

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the confirmed production HTTPS origin before building. Without it, the export blocks search indexing and omits canonical URLs and a populated sitemap. The contact endpoint defaults to `/api/contact.php`; store SMTP credentials in private server configuration.

Confirm permission to publish project imagery, add verified business contact details, and test email delivery with an authorized sender. After deployment, check the live pages, canonical URLs, `robots.txt`, and sitemap. Verify the domain in Google Search Console and Bing Webmaster Tools and submit the sitemap. See the [SEO recommendations](docs/SEO_RECOMMENDATIONS.md) for further guidance.

## Project guide

| Location | Purpose |
| --- | --- |
| `src/app` | Pages, metadata, sitemap, and robots rules |
| `src/components` | Layout, sections, and interactive components |
| `src/content/projects.ts` | Structured case-study content |
| `public/brand` and `public/projects` | Brand assets and project previews |
| `backend` | PHP contact handler, configuration example, and Composer lockfile |
| `docs` | Brand guide, implementation plan, SEO recommendations, and deployment instructions |

The [CRX brand concept guide](docs/CRX_Digital_Solutions_Brand_Concept_Guide.pdf) is the source for the identity, voice, and visual direction used throughout the project.
