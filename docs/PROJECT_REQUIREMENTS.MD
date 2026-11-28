# CRX Digital Solutions — Premium Digital Agency Portfolio

Act as a Senior Full-Stack Software Engineer, Creative Frontend Developer, UI/UX Designer, and Technical Architect.

Design and implement a premium, production-ready portfolio website for CRX Digital Solutions.

The website will be hosted on Hostinger, with its domain and DNS also managed through Hostinger.

## 1. Project objective

Build a distinctive digital agency website that showcases our services, capabilities, completed projects, and brand identity.

The website must communicate professionalism, creativity, technical expertise, and business value to both Philippine and international clients.

It must not look like a generic template, SaaS dashboard, or AI-generated landing page.

## 2. Design reference

Primary reference:
https://alepixel.tv

Analyze the reference website's:
- Visual hierarchy
- Typography
- Project presentation
- Editorial layouts
- Navigation
- Scroll behavior
- Animations and transitions
- Hover interactions
- Use of whitespace
- Responsive behavior
- Overall creative direction

Use the website as creative inspiration, not as a template to copy.

Create an original visual experience that reflects CRX Digital Solutions.

If the reference website cannot be accessed, report that limitation and proceed using the documented design requirements.

## 3. Brand guideline

Read and analyze the attached file:

`CRX_Digital_Solutions_Brand_Concept_Guide.pdf`

Treat this document as the primary source of truth for all branding and design decisions.

Company name:
CRX Digital Solutions

Official tagline:
Create. Refine. eXpand.

Preserve the intentional capitalization of eXpand.

### Brand colors

- Electric Blue: #3454F5
- Deep Charcoal: #111827
- Soft White: #F7F9FC
- Fresh Mint: #2DD4BF
- Slate Gray: #64748B
- White: #FFFFFF

Define these colors as reusable CSS variables and Tailwind design tokens.

Use Electric Blue as the primary brand accent. Use Fresh Mint sparingly.

Follow the brand guide's color balance, contrast requirements, and logo usage restrictions.

### Typography

- Manrope — headings, display typography, and brand messaging
- Inter — body text, navigation, labels, and UI elements

Use `next/font` to optimize and self-host fonts.

Use responsive typography with `clamp()` where appropriate.

### Logo

Use the official CRX logo assets.

Do not:
- Recreate the logo using ordinary fonts
- Stretch or distort the logo
- Add arrows
- Apply gradients or shadows to the logo
- Recolor individual letters

If approved logo assets are unavailable, use a clearly identified temporary placeholder and report the missing assets.

### Brand voice

The website's language must be:
- Clear
- Capable
- Collaborative
- Professional
- Confident
- Business-oriented

Avoid exaggerated marketing claims, fake testimonials, and invented company achievements.

## 4. Technology stack

Use the following technologies:

- Next.js with App Router
- React
- TypeScript with strict mode
- Tailwind CSS
- shadcn/ui
- Motion for React
- Lucide React
- ESLint

Use stable, mutually compatible package versions and commit the dependency lockfile.

Use a supported Node.js LTS version compatible with the selected Next.js version and Hostinger deployment environment.

Use Server Components by default and Client Components only where interactivity is necessary.

Use Tailwind CSS as the primary styling solution.

Use shadcn/ui selectively for:
- Buttons
- Mobile navigation
- Dialogs
- Form controls
- Accessible interactive components

Customize all components according to the CRX brand identity.

Do not make the website resemble the default shadcn/ui theme.

Avoid unnecessary dependencies and over-engineering.

## 5. Creative direction

Create a premium creative agency website inspired by contemporary editorial design.

Visual characteristics:
- Bold display typography
- Asymmetrical but balanced compositions
- Large project previews
- Clean editorial grids
- Generous whitespace
- Full-width visual sections
- Contrasting dark and light sections
- Sophisticated micro-interactions
- Subtle image reveal animations
- Strong visual hierarchy
- Distinctive navigation
- Intentional use of brand colors

Use photography and approved project visuals to demonstrate actual work.

Avoid:
- Excessive rounded cards
- Generic bento grids in every section
- Random gradients
- Excessive glassmorphism
- Unnecessary decorative elements
- Generic technology illustrations
- Excessive animation
- Scroll hijacking
- Unnecessary WebGL or 3D effects

The final website should feel intentionally designed rather than assembled from component templates.

## 6. Website architecture

Create the following pages:

- `/` — Homepage
- `/work/` — Selected projects
- `/work/[slug]/` — Individual project case studies
- `/services/` — Services
- `/about/` — About CRX
- `/contact/` — Contact

Use reusable layouts and components.

### Homepage sections

**Navigation**
- Official CRX logo
- Work
- Services
- About
- Contact
- Discuss your project CTA
- Responsive mobile navigation

**Hero**
- Strong editorial headline
- Original visual composition
- Clear introduction to CRX Digital Solutions
- Official brand tagline
- Primary CTA: Explore our work
- Secondary CTA: Discuss your project
- Subtle entrance animations

**Selected work**
- Large project previews
- Editorial project layouts
- Project names and service categories
- Interactive hover effects
- Links to detailed case studies

Initial projects:

1. Blueprint — https://blueprint.ky
2. Dembassy — https://dembassy.ky

Use real project screenshots and approved content when available.

Do not invent project results, statistics, testimonials, or client endorsements.

**Services**

Present the three core services:

1. Web Design & Development
2. Software Development
3. Digital Marketing

Communicate the business benefits of each service using clear, concise copy.

**Our approach**

Present the CRX philosophy:

Create.
Design websites and develop software around real business needs.

Refine.
Improve usability, performance, and customer experience.

eXpand.
Connect digital strategy and marketing to opportunities for business growth.

**About CRX**
Introduce the company as a creative and technical partner for businesses building or improving their digital presence.

**Contact CTA**
Create a prominent closing section encouraging prospective clients to discuss their projects.

**Footer**
Include:
- CRX identity
- Navigation links
- Verified business contact information
- Approved social media links
- Copyright
- Official tagline

## 7. Portfolio case study system

Create a reusable and strongly typed case study system.

Each project should support:
- Slug
- Project title
- Client name
- Service category
- Project description
- Business challenge
- Project scope
- Our approach
- Technologies used
- Hero image
- Project gallery
- Live website URL
- Next project navigation

Store project information in structured TypeScript data.

Use `generateStaticParams()` for all dynamic project routes.

Adding another project should not require creating an entirely new page component.

Never fabricate project metrics or outcomes.

## 8. Animations and interactions

Implement polished creative interactions using CSS and Motion for React.

Include:
- Staggered text reveals
- Scroll-triggered section reveals
- Subtle image scaling
- Project hover transitions
- Navigation micro-interactions
- Page entrance transitions
- Smooth anchor navigation

Prefer GPU-friendly transform and opacity animations.

Avoid excessive JavaScript execution during scrolling.

Use native scrolling and respect `prefers-reduced-motion`.

Animations must not compromise accessibility, SEO, mobile usability, or performance.

Ensure important content remains visible if animation scripts fail.

## 9. Responsive design

Build a mobile-first website.

Test at the following viewport widths:
- 320px
- 375px
- 768px
- 1024px
- 1440px
- 1920px

Ensure:
- No horizontal overflow
- Responsive typography
- Accessible touch targets
- Appropriate image cropping
- Responsive navigation
- Consistent section spacing
- Functional forms
- Smooth mobile interactions

Do not simply scale down desktop layouts.

Create intentionally designed mobile experiences.

## 10. SEO and accessibility

Implement:
- Next.js Metadata API
- Unique page titles and descriptions
- Canonical URLs
- Open Graph metadata
- Social sharing images
- Static sitemap.xml
- Static robots.txt
- Organization structured data using verified information
- Semantic HTML
- Proper heading hierarchy
- Accessible navigation
- Visible keyboard focus states
- Descriptive image alt text
- WCAG 2.2 AA-oriented color contrast
- Custom 404 page

Optimize the website for Philippine and international audiences.

Avoid keyword stuffing and unsupported business-location claims.

Use configurable site metadata instead of scattering domain URLs throughout the source code.

Do not invent the production domain if it has not been confirmed.

## 11. Performance optimization

Prioritize:
- Core Web Vitals
- Minimal JavaScript bundles
- Optimized images
- WebP or AVIF image assets
- Lazy loading for below-the-fold media
- Appropriate image dimensions
- Prevention of cumulative layout shifts
- Font optimization
- Minimal third-party scripts
- Reduced animation overhead

Aim for Lighthouse scores of 90 or higher across Performance, Accessibility, Best Practices, and SEO.

Measure actual results instead of claiming unverified scores.

## 12. Hostinger deployment requirements

The production website will use Hostinger for:
- Web hosting
- Domain registration
- DNS management
- SSL certificates
- Business email, if configured

The initial deployment must be compatible with Hostinger shared web hosting using Next.js static export.

Configure Next.js with:
- `output: 'export'`
- `trailingSlash: true`
- Static-compatible image handling
- Statically generated project routes

For `next/image`, use pre-optimized images with `images.unoptimized: true` or a compatible custom image loader.

The command `npm run build` must generate a complete production-ready `out/` directory.

The contents of the `out/` directory must be deployable directly into Hostinger's website document root, normally `public_html/`.

Do not require a persistent Node.js server for the static deployment.

Avoid:
- Server Actions
- Runtime-dependent API routes
- Runtime SSR
- ISR
- Request-dependent cookies or headers
- Middleware requiring a server runtime
- Runtime image optimization
- Other features incompatible with static export

Client-side animations, navigation, and interactive components must remain fully functional after static export.

Support direct URL access and browser refreshes for nested routes.

Do not use a blanket SPA rewrite that redirects every request to index.html.

Preserve the ability to migrate to Hostinger's managed Node.js hosting in the future without redesigning the frontend.

## 13. Contact form and email integration

Prepare a professional contact form with:
- Full name
- Email address
- Company name
- Service interested in
- Project budget range
- Project description
- Privacy consent

Implement frontend validation and accessible error messages.

Create a separate PHP backend integration compatible with Hostinger's PHP hosting.

Use:
- A supported PHP 8.x version
- PHPMailer
- Composer
- Authenticated SMTP
- JSON responses

Use a configurable endpoint such as `/api/contact.php`.

Keep frontend and backend responsibilities separate.

Backend requirements:
- Server-side validation
- Input length restrictions
- Email header injection prevention
- Rate limiting
- Honeypot or equivalent spam protection
- Request size limits
- Safe error logging
- POST-only submission
- Secure SMTP authentication

Use the verified CRX business email address as the sender and the visitor's email as the Reply-To address.

Never use arbitrary visitor email addresses as SMTP senders.

Store SMTP credentials and other secrets outside `public_html` or in a secure server-side configuration.

Do not commit credentials to GitHub.

Provide `.env.example` or an equivalent example configuration containing placeholders only.

If SMTP credentials are unavailable, prepare the integration without pretending that live email delivery works.

## 14. Recommended project structure

Organize the project into:

- `src/app/`
- `src/components/layout/`
- `src/components/sections/`
- `src/components/portfolio/`
- `src/components/motion/`
- `src/components/ui/`
- `src/content/`
- `src/config/`
- `src/lib/`
- `src/types/`
- `public/brand/`
- `public/images/`
- `public/projects/`
- `backend/`
- `docs/`

Keep the PHP backend separate from the Next.js application source.

Avoid unnecessary architectural abstractions.

Follow DRY, KISS, separation of concerns, and strong typing.

## 15. GitHub and deployment workflow

Prepare the repository for GitHub version control.

Include:
- Appropriate `.gitignore`
- Dependency lockfile
- Environment configuration examples
- Development instructions
- Production build instructions
- Deployment documentation

Create `docs/HOSTINGER_DEPLOYMENT.md`.

Document the following:
1. Installing project dependencies.
2. Running the application locally.
3. Generating the production static build.
4. Preparing the `out/` directory for deployment.
5. Backing up the existing Hostinger website.
6. Uploading the exported files into the correct `public_html/` directory.
7. Deploying the PHP contact backend separately.
8. Configuring secure SMTP credentials.
9. Configuring the production domain.
10. Enabling SSL and HTTPS.
11. Configuring the canonical www or non-www domain.
12. Testing nested routes and direct URL access.
13. Testing contact form submissions.
14. Checking DNS and email authentication.
15. Rolling back a failed deployment.

Do not automatically modify live hosting, DNS, domain records, email settings, or existing production files.

Do not delete existing Hostinger MX, SPF, DKIM, or DMARC records.

Document a separate optional deployment path using Hostinger managed Node.js hosting and GitHub integration for future server-side features.

## 16. Implementation workflow

Before coding:
1. Inspect the existing repository.
2. Analyze the brand guideline PDF.
3. Review the reference website.
4. Identify reusable assets and existing functionality.
5. Identify missing brand and project assets.
6. Establish the design system.
7. Present a concise implementation plan.

Then proceed with implementation.

Do not stop at a plan, mockup, or pseudocode.

Do not unnecessarily overwrite existing functionality.

After implementation:
- Install dependencies
- Run ESLint
- Run TypeScript validation
- Run the production build
- Resolve build errors
- Verify the generated `out/` directory
- Test responsive layouts
- Verify navigation and project routes
- Verify accessibility
- Check static deployment compatibility
- Document incomplete integrations

Report all missing assets, assumptions, unresolved issues, and required production configuration.

## Final objective

Deliver an original, premium, visually distinctive CRX Digital Solutions portfolio that combines the creative sophistication of the reference website with CRX's official brand identity.

The website must be maintainable, responsive, accessible, SEO-friendly, performant, and ready for deployment on Hostinger.

Prioritize visual craftsmanship, business credibility, and production readiness.