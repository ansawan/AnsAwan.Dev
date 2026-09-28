import type { MetadataRoute } from "next";
import { site } from "@/data/content";

// Rendered once at build time (static export)
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
