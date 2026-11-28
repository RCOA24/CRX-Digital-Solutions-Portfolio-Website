import type { Metadata } from "next";
export const origin = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL).origin
  : undefined;
export const links = [
  ["Work", "/work/"],
  ["Services", "/services/"],
  ["About", "/about/"],
  ["Contact", "/contact/"],
] as const;
export function meta(
  title: string,
  description: string,
  path: string,
  image = "/images/studio.webp",
): Metadata {
  return {
    title,
    description,
    ...(origin
      ? {
          alternates: { canonical: origin + path },
          openGraph: {
            type: "website",
            siteName: "CRX Digital Solutions",
            title,
            description,
            url: origin + path,
            images: [origin + image],
          },
          twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [origin + image],
          },
        }
      : { robots: { index: false, follow: false } }),
  };
}
