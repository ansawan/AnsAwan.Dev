import type { Metadata } from "next";
import { site } from "@/data/content";

/** The share image used by every page (public/og-image.png). Absolute URL, as crawlers require. */
export const ogImage = {
  url: `${site.url}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "Agentic AI Engineer: I build AI agents, RAG systems & automations",
  type: "image/png",
};

/** Unique title / description / canonical / social tags for a page. */
export function pageMetadata({
  title,
  description,
  path,
  image = ogImage,
}: {
  title: string;
  description: string;
  path: string;
  /** Overrides the site-wide share image. */
  image?: typeof ogImage;
}): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  // Pages are exported as /path/index.html, so their real URL ends in a slash
  const url = path.endsWith("/") ? path : `${path}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url: `${site.url}${url}`,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", site: "@ansawandev", creator: "@ansawandev", title: fullTitle, description, images: [image] },
  };
}
