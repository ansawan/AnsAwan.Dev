import { renderOg, ogSize } from "@/lib/og";
import { projects } from "@/data/content";

// Rendered once at build time (static export)
export const dynamic = "force-static";

export const alt = "Ans Awan | Project case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return renderOg({
    eyebrow: "Case Study",
    title: project?.title ?? "Project",
    subtitle: project?.hook,
  });
}
