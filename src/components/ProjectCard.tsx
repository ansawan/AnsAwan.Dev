import Image from "next/image";
import Link from "next/link";
import { projectCategories, type Project } from "@/data/content";
import { StaggerItem } from "./motion";
import { ConceptBadge, Icon, Tag } from "./primitives";

/**
 * Card used on Home (featured) and /projects. The whole card links to the case study.
 * `animate={false}` skips the scroll-reveal when a parent (e.g. the filter grid) animates it instead.
 */
export function ProjectCard({ project, index, animate = true }: { project: Project; index: number; animate?: boolean }) {
  const href = `/projects/${project.slug}`;
  const category = projectCategories.find((c) => c.id === project.category)?.label;
  return (
    <StaggerItem
      as="article"
      lift
      reveal={animate}
      className={`card ${project.featured ? "card-featured " : ""}group relative flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-300 focus-within:border-accent/60 hover:border-accent/50`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-accent/25 opacity-0 blur-3xl light:bg-accent/10 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-surface-2">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div aria-hidden className="flex h-full items-center justify-center bg-grid">
            <span className="font-display text-7xl font-bold tracking-tighter text-strong/[0.07] transition-colors duration-500 group-hover:text-accent/25">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        )}
        {project.concept && <ConceptBadge className="absolute left-4 top-4" />}
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        {category && <p className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-accent">{category}</p>}
        <h3 className="font-display text-xl font-bold tracking-tight text-strong md:text-2xl">
          {/* Stretched link: the whole card is clickable, one tab stop */}
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{project.hook}</p>

        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </ul>

        <span
          aria-hidden
          className="mt-auto inline-flex items-center gap-2 pt-7 font-display text-sm font-semibold text-paper transition-colors group-hover:text-accent"
        >
          View case study
          <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </StaggerItem>
  );
}
