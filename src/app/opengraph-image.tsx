import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { renderOg, ogSize } from "@/lib/og";
import { profile } from "@/data/content";

// Rendered once at build time (static export)
export const dynamic = "force-static";

export const alt = "Ans Awan | Agentic AI Engineer";
export const size = ogSize;
export const contentType = "image/png";

// Read once at module scope (see Next.js opengraph-image docs: "local assets")
const photo = profile.photo
  ? `data:image/jpeg;base64,${await readFile(join(process.cwd(), "public", profile.photo), "base64")}`
  : undefined;

export default function Image() {
  return renderOg({
    eyebrow: profile.role,
    title: "Building Autonomous AI Agents That Think, Plan & Act",
    subtitle: `From ${profile.origin} · based in ${profile.location}`,
    photo,
  });
}
