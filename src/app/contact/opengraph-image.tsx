import { renderOg, ogSize } from "@/lib/og";
import { pageMeta } from "@/data/content";

// Rendered once at build time (static export)
export const dynamic = "force-static";

export const alt = "Ans Awan | Contact";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: pageMeta.contact.title, title: "Let's automate your workflow", subtitle: pageMeta.contact.description });
}
