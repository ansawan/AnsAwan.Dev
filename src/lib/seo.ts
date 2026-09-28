import type { Metadata } from "next";
import { site } from "@/data/content";

/** Unique title / description / canonical / social tags for a page. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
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
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
