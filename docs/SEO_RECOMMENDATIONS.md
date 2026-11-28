# Search and AI discovery recommendations

## Launch prerequisites

1. Confirm the canonical production domain and set `NEXT_PUBLIC_SITE_URL` to its HTTPS origin. Build again and check the deployed `robots.txt`, page-level robots tags, canonical URLs and sitemap. The default preview blocks indexing intentionally.
2. Verify the domain in Google Search Console and Bing Webmaster Tools, submit the production sitemap and inspect the homepage, services and both project URLs. Check coverage after crawlers have had time to process the site. A sitemap helps discovery but does not guarantee indexing.
3. Select a single HTTPS hostname and preserve paths in redirects. Ensure direct access to nested pages, a real 404 response for missing pages, and consistent internal links.
4. Add confirmed contact details and business information when available. If CRX serves a specific geographic area or has a physical location, describe only verified facts and maintain consistent details on the site and relevant business profiles.

## Content priorities

- Expand each service page with the actual problems served, deliverables, process, typical engagements and clear next steps. Use the language clients use, including relevant locations only where supported. Link to relevant case studies.
- Replace provisional project descriptions with client-approved context, CRX's verified role, scope, technology and outcomes where evidence exists. Publish permitted images with descriptive alternatives. Avoid unsupported metrics or testimonials.
- Add useful answers to real client questions as part of relevant pages. Explain project fit, working process and engagement expectations using confirmed information. Keep content easy to navigate and update rather than generating large volumes of repetitive keyword pages.
- Earn relevant, legitimate mentions and links through real partnerships and completed work. Review search queries, indexing, engagement and leads periodically, then improve pages based on the questions users actually ask.

## AI search

Keep important content in crawlable HTML, allow indexing and useful snippets on the public site, and make claims specific and verifiable. Google states that its AI search features use the same foundational search practices and do not require a special AI schema. Structured data should describe visible, accurate information and be validated after deployment. No configuration guarantees inclusion or rankings.

Review crawler policies separately for each search or AI service if CRX has specific preferences about search visibility and training. Do not block a crawler without understanding its documented purpose and the effect on discovery.

## Sources

- [Google Search guidance for AI features](https://developers.google.com/search/docs/appearance/ai-features)
- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Google guidance on building and submitting sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google robots meta tag documentation](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
