# Deploying the CRX portfolio

## Local development

Use Node.js 24 LTS and npm. Run `npm ci`, copy `.env.example` to `.env.local`, and run `npm run dev`. Install PHP 8.2 or newer in the 8.x family and Composer to work on email. Run `composer install --working-dir=backend --no-dev --optimize-autoloader`. Commit both lockfiles with the source. Keep local environment and mail configuration private.

## Prepare the release

1. Set `NEXT_PUBLIC_SITE_URL` to the confirmed canonical HTTPS origin. The preview build omits canonical links, emits an empty sitemap and blocks indexing until the origin is supplied. Choose the www or apex form with the owner. Set `NEXT_PUBLIC_CONTACT_ENDPOINT` only if the same-origin PHP path differs from `/api/contact.php`. Public build variables are visible to visitors.
2. Confirm both project previews and editorial imagery are cleared for portfolio publication. Verify company contact and social links before adding them. The two source websites document their interfaces, without establishing implementation technologies, client endorsements or results.
3. Run `npm run lint`, `npm run typecheck` and `npm run build`. Serve the resulting `out/` locally, for example with `php -S 127.0.0.1:4186 -t out`. In another terminal run `npx playwright install chromium` and `npm run test:browser`. Set `QA_URL` to change the test origin or `PLAYWRIGHT_CHANNEL=msedge` to use installed Edge. Review screenshots under `.qa/`. Check the configured origin in robots.txt, sitemap.xml, canonical and social metadata.
4. In Hostinger hPanel, select the intended website and verify its document root. Download or snapshot its entire current document root, including hidden files, redirects, other applications and the current PHP handler. Back up private mail configuration separately and record the current DNS values. Keep a dated copy of the previous export.
5. Stage the **contents** of `out/` in the selected site's document root (normally `public_html/`), preserving directory structure, `_next/` and all assets. A subdirectory deployment requires a corresponding build/path adjustment. Keep prior asset hashes during switchover so open tabs can finish loading. If the document root already contains an .htaccess file, merge the two directives from the export into the existing file. Preserve the hosting and redirect rules. Configure directory index `index.html` and, where supported, `ErrorDocument 404 /404.html`. Each nested route has its own index. A blanket index rewrite would break genuine 404s.

## PHP mail transport

Use this layout for the selected domain:

```text
domain/
  crx-mail/
    config.php
    vendor/
  public_html/
    index.html
    _next/
    api/contact.php
```

Put the contents of the locked Composer vendor directory in the private location. Copy `backend/config.example.php` there as `config.php`. Copy only `backend/contact.php` into `public_html/api/`. If the account layout differs, adjust the private path in the handler. Give the PHP worker read access to configuration/vendor and write access to private rate counters, with restrictive permissions. Disable display_errors in production and enable private error logging. Confirm PHP handles .php requests before adding credentials.

Use the SMTP host, port and encryption shown for the verified business mailbox in hPanel. Configure its username, password, authorized sender and monitored recipient in private config. Select implicit TLS (typically port 465) or STARTTLS (typically port 587) to match the provider. Visitor email becomes Reply-To. Verify mail acceptance and receipt with a controlled inquiry on staging, then reply and confirm the address. Test invalid input, duplicate clicks, an unavailable transport and a 429 after the five-attempt window limit. Success requires SMTP acceptance. Inbox placement must be checked separately.

## Domain, cutover and rollback

In hPanel confirm the website assignment, authoritative nameservers, and DNS records for the chosen apex/www host. Follow Hostinger's account-specific target values. Preserve all existing MX, SPF, DKIM and DMARC entries. Verify mail authentication against the actual provider's instructions before changing anything. Activate SSL for both hostnames and configure one permanent redirect to the chosen HTTPS origin, retaining paths and queries. Check for redirect loops.

Open and refresh both case studies and each section from a clean browser. Check a nonexistent URL returns 404, fonts and images load, the sitemap uses HTTPS and a controlled contact submission reaches the intended inbox. If checks fail, restore the previous web files, redirects and handler together from the snapshot. Restore DNS only if it changed and the previous target is still valid.

For a future managed Node.js deployment, connect the authorized GitHub repository to a Hostinger Node.js plan, select a compatible LTS runtime and build from the lockfile. Switch export mode off only when adding runtime features, configure the build/start commands (`npm ci`, `npm run build`, `next start` through an appropriate start script), and move runtime secrets into private environment settings. Test on staging before switching the domain. The existing frontend and case-study data can be reused.
