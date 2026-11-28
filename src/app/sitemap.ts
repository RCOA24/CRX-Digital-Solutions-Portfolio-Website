import type { MetadataRoute } from "next";
import { links, origin } from "@/config/site";
import { projects } from "@/content/projects";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return origin
    ? [
        "/",
        ...links.map((l) => l[1]),
        ...projects.map((p) => "/work/" + p.slug + "/"),
      ].map((path) => ({ url: origin + path }))
    : [];
}
