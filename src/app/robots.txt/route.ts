import { origin } from "@/config/site";

export const dynamic = "force-static";

export function GET() {
  const body = origin
    ? `User-Agent: *\nAllow: /\nContent-Signal: search=yes, ai-train=no\n\nSitemap: ${origin}/sitemap.xml\n`
    : "User-Agent: *\nDisallow: /\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
