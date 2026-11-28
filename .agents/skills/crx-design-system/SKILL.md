---
name: crx-design-system
description: Apply the CRX Digital Solutions brand when designing, building, or reviewing this project's website, components, content, or visual identity.
---

# CRX design system

Apply this skill to CRX Digital Solutions project UI and branded content. Read [brand reference](references/brand.md) for the exact palette, logo, type, imagery, and voice before making design decisions. The project-root `CRX_Digital_Solutions_Brand_Concept_Guide.pdf` is the authoritative brand source; its rules override generic frontend design skills and outside inspiration. The guide calls itself a concept for review and rollout: do not imply that illustrative business examples or assets are verified production facts. If the guide and this summary diverge, follow the guide and update the summary.

## Design and implementation

- Create a premium editorial portfolio: strong type, a clear grid, generous space, aligned edges, rectangular imagery, and an intentional hierarchy. Let real project work lead, with concise context and clear next steps. [alepixel.tv](https://alepixel.tv) is a creative reference for prominent project imagery and a selected-work presentation; do not copy its layout, assets, motion, or identity.
- Avoid generic AI aesthetics: repetitive card grids, decorative blobs, glass effects, gratuitous gradients, oversized pill controls, stock-tech imagery, and empty superlatives. Use cards only when grouping serves the content. Use gradients only when a clear purpose and brand compatibility justify them; never apply them inside the logo.
- Use Manrope for headings and brand line, Inter for body and labels, with consistent weights and a restrained type scale. Follow the reference's exact logo rules and use the supplied official files; do not recreate the wordmark.
- Implement reusable semantic Tailwind tokens for brand colors, surfaces, text, borders, focus, typography, and spacing, following the installed Tailwind version's configuration conventions. Keep exact brand hex values unchanged. Use validated foreground/background pairings; do not assume every brand color is accessible on every surface.
- Customize shadcn/ui components to the CRX tokens and editorial direction instead of retaining generic defaults. Preserve semantic markup, keyboard navigation, visible focus, state feedback, and component accessibility. Do not add a component library solely to satisfy this instruction.
- Build responsively from narrow screens upward. Reflow content, navigation, images, and type without clipping, horizontal overflow, or loss of hierarchy; check mobile and desktop. Use fluid sizes where useful, readable body text, and usable touch targets.
- Use motion sparingly to clarify hierarchy or interaction. Prefer transform and opacity, avoid blocking content and excessive stagger or scroll effects, respect `prefers-reduced-motion`, and ensure essential content is visible without animation.
- Preserve Next.js static export and Hostinger static hosting compatibility: use `output: 'export'` when configuring Next.js, export all routes and assets at build time, and avoid request-time server features, server actions, API routes, and default runtime image optimization. Use a static-compatible image approach, relative/base paths appropriate to deployment, and a trailing-slash/route strategy compatible with the actual Hostinger configuration. Forms and dynamic services need an explicitly configured external backend. Verify the generated `out` directory and routes in a static server before deployment; never imply a deploy occurred without doing it.

## Verification

After significant UI changes, use Playwright in a browser to inspect the rendered pages at mobile and desktop widths, including navigation and changed interactions. Check screenshots visually for hierarchy, brand fidelity, overflow, typography, logo clear space, image crops, focus and contrast; exercise responsive and reduced-motion states as relevant. Run the project build/static export when applicable. Fix observed problems and report what was checked. If Playwright or a browser cannot run, state the limitation rather than claiming visual verification.
