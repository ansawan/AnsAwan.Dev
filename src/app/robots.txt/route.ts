import { site } from "@/data/content";

// Rendered once at build time (static export).
// A route handler, because Next's robots.ts has no way to write Content-Signal.
export const dynamic = "force-static";

export function GET() {
  return new Response(
    `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: ${site.url}/sitemap.xml
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
