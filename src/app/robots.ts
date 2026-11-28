import type { MetadataRoute } from "next";
import { origin } from "@/config/site";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return origin
    ? {
        rules: { userAgent: "*", allow: "/" },
        sitemap: origin + "/sitemap.xml",
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
