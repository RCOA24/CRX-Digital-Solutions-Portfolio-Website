import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/layout/nav";
import { Copyright } from "@/components/layout/copyright";
import { origin } from "@/config/site";
import { services } from "@/content/projects";
import "./globals.css";
const display = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--face-display",
  weight: "200 800",
  display: "swap",
});
const body = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--face-body",
  weight: "100 900",
  display: "swap",
});
export const metadata: Metadata = {
  title: {
    default: "CRX Digital Solutions",
    template: "%s | CRX Digital Solutions",
  },
  metadataBase: origin ? new URL(origin) : null,
};
const footerLinks = [["Work", "/work/"], ["Services", "/services/"], ["About", "/about/"], ["Contact", "/contact/"]] as const;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + " " + body.variable}>
      <body id="top">
        <a className="skip" href="#content">
          Skip to content
        </a>
        <header className="site-masthead"><div className="shell mast">
          <Link href="/" className="reference-brand" aria-label="CRX Digital Solutions home"><Image src="/brand/CRX-LOGO-fin_blue.svg" width={180} height={90} alt="" priority /></Link>
          <Nav />
        </div></header>
        <main id="content">{children}</main>
        <footer>
          <div className="ref-footer shell">
            <div className="ref-footer-top"><span>GOOD WORK STARTS WITH A CONVERSATION</span><span>Your next chapter, together.</span></div>
            <Link className="ref-contact-heading" href="/contact/">What are you<br />working on?<span aria-hidden="true">↗</span></Link>
            <div className="ref-footer-inquiry"><p>Tell us what you’re building.<br />We’ll help you find the next step.<br /><a href="mailto:info@crxsolution.com">info@crxsolution.com</a></p><Link className="ref-button ref-button-light" href="/contact/">Discuss your project <span aria-hidden="true">↗</span></Link></div>
          </div>
          <div className="shell reference-footer-bottom">
            <Link href="/" className="reference-footer-brand" aria-label="CRX Digital Solutions home"><Image src="/brand/CRX-LOGO-fin_white.svg" width={150} height={75} alt="" /></Link>
            <Copyright initialYear={new Date().getFullYear()} />
            <nav aria-label="Footer navigation">{footerLinks.map(([name, url]) => <Link key={url} href={url}>{name}</Link>)}</nav>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "CRX Digital Solutions",
              email: "info@crxsolution.com",
              ...(origin
                ? { url: origin, logo: origin + "/brand/CRX-LOGO-fin_blue.svg" }
                : {}),
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Digital services",
                itemListElement: services.map((service) => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: service.title, description: service.detail },
                })),
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <script src="/webmcp.js" defer />
      </body>
    </html>
  );
}
