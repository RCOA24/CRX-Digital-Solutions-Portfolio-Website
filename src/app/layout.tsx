import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/layout/nav";
import { links, origin } from "@/config/site";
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
function Logo({ reverse = false }: { reverse?: boolean }) {
  return (
    <Link href="/" className="brand">
      <Image
        width={220}
        height={110}
        src={"/brand/CRX-LOGO-fin_" + (reverse ? "white" : "blue") + ".svg"}
        alt="CRX Digital Solutions home"
        priority={!reverse}
      />
    </Link>
  );
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + " " + body.variable}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <header className="shell mast">
          <Logo />
          <Nav />
        </header>
        <main id="content">{children}</main>
        <footer>
          <div className="shell flex flex-wrap justify-between gap-10 py-10">
            <div>
              <Logo reverse />
              <p className="mt-4 font-display font-medium">Create. Refine. eXpand.</p>
            </div>
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-6"
            >
              {links.map(([name, url]) => (
                <Link key={url} href={url}>
                  {name}
                </Link>
              ))}
            </nav>
          </div>
          <div className="shell pb-6 text-sm">
            © {new Date().getFullYear()} CRX Digital Solutions
          </div>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "CRX Digital Solutions",
              ...(origin
                ? { url: origin, logo: origin + "/brand/CRX-LOGO-fin_blue.svg" }
                : {}),
            }).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
