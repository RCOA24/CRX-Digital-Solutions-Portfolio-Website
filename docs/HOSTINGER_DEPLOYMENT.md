# Deploying the CRX portfolio

## Local development

Use Node.js 24 LTS and npm. Run `npm ci`, copy `.env.example` to `.env.local`, and run `npm run dev`. Install PHP 8.2 or newer in the 8.x family and Composer to work on email. Run `composer install --working-dir=backend --no-dev --optimize-autoloader`. Commit both lockfiles with the source. Keep local environment and mail configuration private.

## Prepare the release

1. Set `NEXT_PUBLIC_SITE_URL` to the confirmed canonical HTTPS origin. The preview build omits canonical links, emits an empty sitemap and blocks indexing until the origin is supplied. Choose the www or apex form with the owner. Set `NEXT_PUBLIC_CONTACT_ENDPOINT` only if the same-origin PHP path differs from `/api/contact.php`. Public build variables are visible to visitors.
2. Confirm both project previews and editorial imagery are cleared for portfolio publication. Verify company contact and social links before adding them. The two source websites document their interfaces, without establishing implementation technologies, client endorsements or results.
3. Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Serve the resulting `out/` locally, for example with `php -S 127.0.0.1:4186 -t out`. In another terminal run `npx playwright install chromium`, `npm run test:browser` and `node scripts/check-inquiry-browser.mjs`. Set `QA_URL` to change the test origin or `PLAYWRIGHT_CHANNEL=msedge` to use installed Edge. Review screenshots under `.qa/`. Check the configured origin in robots.txt, sitemap.xml, canonical and social metadata.
4. In Hostinger hPanel, select the intended website and verify its document root. Download or snapshot its entire current document root, including hidden files, redirects, other applications and the current PHP handler. Back up private mail configuration separately and record the current DNS values. Keep a dated copy of the previous export.
5. Upload the **contents** of `out/` into the selected site's document root (normally `public_html/`) by merging files. Never delete or replace the entire document root, and do not use a sync option that deletes remote files: `out/` does not contain `api/contact.php`. Explicitly exclude `/api/` from any deletion or cleanup. Verify the handler still exists after every frontend release. Preserve `_next/` assets from the previous release during switchover. A subdirectory deployment requires a corresponding build/path adjustment. If the document root already contains an .htaccess file, merge the two directives from the export into the existing file. Preserve the hosting and redirect rules. Configure directory index `index.html` and, where supported, `ErrorDocument 404 /404.html`. Each nested route has its own index. A blanket index rewrite would break genuine 404s.

## PHP mail transport

Use this layout for the selected domain:

```text
domain/
  crx-mail/
    config.php
    inquiry.php
    vendor/
    rate-limits.json
    php-error.log
  public_html/
    index.html
    _next/
    api/contact.php
```

1. In hPanel select PHP 8.2 or later with OpenSSL enabled. Confirm PHP executes `.php` files in the selected domain. The server layout must match the diagram; if it differs, adjust the private path in the handler before release.
2. Run `composer install --working-dir=backend --no-dev --optimize-autoloader` with the committed lockfile in a trusted build environment, or run it on the server in a private directory containing the two Composer files. Copy the resulting `vendor/` to `crx-mail/`.
3. Copy `backend/inquiry.php` to `crx-mail/inquiry.php` and `backend/contact.php` to `public_html/api/contact.php`. Create `crx-mail/config.php` privately using the configuration below, replacing the password placeholder. Confirm these settings against the account's actual email configuration. Never put config, vendor, rate data or logs in `public_html` or the static export.
4. Restrict access to the private directory, config and log to the account and PHP worker (for example, directories 750 and files 640 where the hosting ownership supports it). The worker must write the private directory for `rate-limits.json` and the private PHP error log. Configure PHP `display_errors=Off`, `log_errors=On` and `error_log` to the absolute private `crx-mail/php-error.log` path through the host's supported PHP settings. Monitor and rotate that log. Do not disable TLS certificate checks.

Create `config.php` only in the private directory:

```php
<?php
return [
    'host' => 'smtp.hostinger.com', 'port' => 465, 'encryption' => 'ssl',
    'username' => 'developer@crxsolution.com', 'password' => 'REPLACE_WITH_SERVER_SIDE_SECRET',
    'sender' => 'developer@crxsolution.com', 'sender_name' => 'CRX Digital Solutions',
    'recipient' => 'info@crxsolution.com',
];
```

Visitor email becomes Reply-To on the internal message. The endpoint limits each connecting IP to five valid attempts per 15 minutes using a locked private file; do not trust forwarded IP headers unless the server has been explicitly configured to supply a trusted client address. Shared proxies can cause users to share a limit. Acknowledgment failure is logged without failing a successful internal send. SMTP acceptance does not guarantee inbox delivery, and a connection lost after sending can leave the visitor uncertain whether a retry will duplicate an inquiry.

PHPMailer uses `crxsolution.com` as its application hostname for generated Message-IDs and SMTP EHLO. Each message receives a separately generated unique ID; SMTP transport and certificate verification are unchanged. The observed test message passed SPF, DKIM and DMARC but was classified as spam by Hostinger. Its former `@127.0.0.1` Message-ID is not a confirmed cause, and neither this change nor message formatting guarantees inbox placement. Inspect the new message headers and placement after staging; contact Hostinger with the message's X-Hostinger-Mail-Id if classification persists. Existing mailbox filters matching the old subject `New CRX project inquiry` need their subject condition updated to `New project inquiry | CRX Digital Solutions`.

Before production, submit a controlled inquiry on staging and confirm all fields and the UTC date in the internal mailbox, customer Reply-To, and the HTML and plain-text versions of both emails. Verify no appointment is promised. Test invalid input, duplicate clicks, an unavailable SMTP transport and a 429 after five attempts. Check both inbox and spam folders and inspect the private log. After release, repeat with authorized test addresses; do not use a real client for testing.

## Domain, cutover and rollback

In hPanel confirm the website assignment, authoritative nameservers, and DNS records for the chosen apex/www host. Verify the existing MX, SPF and DKIM records against Hostinger's account-specific values, check DMARC policy and inspect authentication results in received message headers. Preserve the existing records and request separate authorization before changing DNS. Activate SSL for both hostnames and configure one permanent redirect to the chosen HTTPS origin, retaining paths and queries. Check for redirect loops.

Open and refresh both case studies and each section from a clean browser. Check a nonexistent URL returns 404, fonts and images load, the sitemap uses HTTPS and a controlled contact submission reaches the intended inbox. If checks fail, restore the previous web files, redirects, public handler and matching private application/vendor/config from the separately protected snapshot. Verify the endpoint and send a controlled smoke test after rollback. Keep backup secrets protected and never publish them with the static files.

For a future managed Node.js deployment, connect the authorized GitHub repository to a Hostinger Node.js plan, select a compatible LTS runtime and build from the lockfile. Switch export mode off only when adding runtime features, configure the build/start commands (`npm ci`, `npm run build`, `next start` through an appropriate start script), and move runtime secrets into private environment settings. Test on staging before switching the domain. The existing frontend and case-study data can be reused.
