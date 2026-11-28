# CRX implementation plan
The portfolio uses static App Router pages, project data in TypeScript and a separate PHP endpoint. Production identity, credentials and evidence of client outcomes must come from the owner. Ale Pixel informs the emphasis on named work and compact navigation. CRX sets the colors, typography and logo treatments.

| Phase | Dependency | Acceptance | Status |
|---|---|---|---|
| 1. Inspection and architecture | Requirements, brand guide, assets | Inventory and route/data decisions documented | Complete |
| 2. Foundation | 1 | Locked packages, strict TypeScript, Tailwind tokens, custom shadcn controls, Motion and static export configured | Complete |
| 3. Shared layout | 2 | Official identity, keyboard navigation, typography and footer across breakpoints | Complete |
| 4. Homepage | 3, imagery | Work, services, philosophy, introduction and contact CTA inspected in a browser | Complete |
| 5. Interior pages | 3, project information | Both case studies export from shared data, all navigation destinations work | Complete |
| 6. Responsive motion | 4–5 | Native scroll, reduced motion and stable layouts at 320–1920 px | Complete |
| 7. Contact service | 2, private SMTP configuration for live delivery | Validated accessible form, bounded PHP requests, authenticated SMTP and safe failure behavior | Local integration verified. Live mailbox test pending |
| 8. Quality review | 3–7 | Browser checks, visual review, accessibility, metadata, performance, lint and types | Complete |
| 9. Release | 8 | Production export serves direct links and deployment/rollback instructions cover Hostinger | Complete |

The starting workspace contains the PDF, requirements, six logo files and a project skill. It has no application, Git metadata, verified company contact/social links, approved results or production domain. Use a configurable origin and omit unsupported business claims. Check the shared layout, homepage and interior milestones in Playwright at desktop, tablet and mobile sizes, then test the full export including direct requests, keyboard interaction, form outcomes and reduced motion.

## Verification and release handoff

- ESLint, strict TypeScript and the production build passed. Both case-study slugs export to directory indexes. A build with a test origin produced seven canonical links, social image URLs and a seven-entry sitemap. The unconfigured export blocks indexing until rebuilt with the confirmed domain.
- Playwright rendered all seven pages at 320, 375, 768, 1024, 1440 and 1920 px with reduced motion enabled. The checks exercised direct loads, image decoding, overflow, mobile menu/Escape, cross-project navigation, refresh, native form validation and simulated delivery success/failure. Automated axe checks across the seven mobile pages reported zero violations for the selected WCAG A/AA rules. The desktop, tablet and mobile visual reviews informed the contact form breakpoint, hero crop and visible logo size.
- PHP 8.4 and PHPMailer passed local method, payload size, field validation, honeypot, unavailable mailbox and rate-limit tests. Test live inbox receipt and Reply-To on Hostinger with a verified sender.
- Portfolio screenshots show the Blueprint homepage and project index and the Dembassy homepage and service directory. The studio image comes from the supplied guide, page 15, and illustrates collaboration. Confirm image approvals before publication. The supplied blue logo artwork uses #1F5FD7 internally and is retained as supplied. The website uses the guide’s #3454F5 accent.
- The release operator needs the canonical domain, authorized mail configuration and final image approval. The Hostinger runbook covers backups, static files, private PHP dependencies, TLS, DNS and rollback.
- Local mobile Lighthouse on the optimized preview homepage measured performance 100, accessibility 100, best practices 100 and SEO 66, with 1.9 s LCP and zero CLS. The SEO deduction was crawlability because the preview blocks indexing. An earlier contact-page audit with a test canonical origin scored 100 in all four categories. Measure again on the confirmed public HTTPS origin.
