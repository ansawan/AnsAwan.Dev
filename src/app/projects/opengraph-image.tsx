import { renderOg, ogSize } from "@/lib/og";
import { pageMeta } from "@/data/content";

// Rendered once at build time (static export)
export const dynamic = "force-static";

export const alt = "Ans Awan | Projects";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: pageMeta.projects.title, title: "Case studies in autonomous work", subtitle: pageMeta.projects.description });
}
