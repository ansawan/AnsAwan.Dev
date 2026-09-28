import { renderOg, ogSize } from "@/lib/og";
import { pageMeta } from "@/data/content";

// Rendered once at build time (static export)
export const dynamic = "force-static";

export const alt = "Ans Awan | Services";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: pageMeta.services.title, title: "AI agents & automation services", subtitle: pageMeta.services.description });
}
