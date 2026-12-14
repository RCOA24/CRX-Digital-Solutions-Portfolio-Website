import type { MetadataRoute } from "next";
import { links, origin } from "@/config/site";
import { projects } from "@/content/projects";
export const dynamic = "force-static";
// Update these only when the corresponding page's content changes materially.
const lastModified: Record<string, string> = {
  "/": "2026-12-14",
  "/work/": "2026-12-08",
  "/services/": "2026-11-28",
  "/about/": "2026-11-28",
  "/contact/": "2026-12-14",
  "/work/blueprint/": "2026-11-28",
  "/work/dembassy/": "2026-11-28",
};
export default function sitemap(): MetadataRoute.Sitemap {
  return origin
    ? [
        "/",
        ...links.map((l) => l[1]),
        ...projects.map((p) => "/work/" + p.slug + "/"),
      ].map((path) => ({ url: origin + path, ...(lastModified[path] ? { lastModified: lastModified[path] } : {}) }))
    : [];
}
