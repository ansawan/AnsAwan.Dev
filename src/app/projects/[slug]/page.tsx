import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { ProjectGallery } from "@/components/ProjectGallery";
import { CtaSection } from "@/components/CtaSection";
import { SectionBackdrop } from "@/components/SectionBackdrop";
import { VideoBlock } from "@/components/VideoBlock";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink, ConceptBadge, Container, Icon, Tag, type AnyIcon } from "@/components/primitives";
import { projectCategories, projects } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { projectSchema } from "@/lib/schema";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({ title: project.title, description: project.hook, path: `/projects/${slug}` });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const blocks: { label: string; icon: AnyIcon; body: React.ReactNode }[] = [
    { label: "The Problem", icon: "alert", body: <p>{project.problem}</p> },
    {
      label: "The Solution",
      icon: "lightbulb",
      body: (
        <>
          <p>{project.solution}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 rounded-xl border border-line bg-ink/50 p-4 text-base text-paper/90">
                <Icon name="check" className="mt-0.5 size-5 shrink-0 text-accent" />
                {f}
              </li>
            ))}
          </ul>
        </>
      ),
    },
    { label: "The Result", icon: "trophy", body: <p>{project.result}</p> },
  ];

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <PageHero
        eyebrow={`Case Study ${String(index + 1).padStart(2, "0")} · ${projectCategories.find((c) => c.id === project.category)?.label}`}
        title={project.title} intro={project.hook}>
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            {project.concept && <ConceptBadge />}
            <ul aria-label="Technologies" className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </ul>
          </div>
          {(project.demoUrl || project.githubUrl) && (
            <div className="flex flex-col gap-3 sm:flex-row">
              {project.demoUrl && (
                <ButtonLink href={project.demoUrl} icon="external">
                  View live demo
                </ButtonLink>
              )}
              {project.githubUrl && (
                <ButtonLink href={project.githubUrl} variant="ghost" icon="github">
                  GitHub
                </ButtonLink>
              )}
            </div>
          )}
        </div>
      </PageHero>

      {/* Demo video if there is one, otherwise the screenshot slot */}
      {project.videoUrl ? (
        <VideoBlock url={project.videoUrl} poster={project.videoPoster} title={project.title} />
      ) : (
        <section aria-label="Project preview" className="pb-8">
          <Container>
            <Reveal>
              <div className="card relative aspect-[16/8] overflow-hidden rounded-[2rem] border border-line bg-surface-2">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    fill
                    priority
                    sizes="(min-width: 1152px) 1104px, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div aria-hidden className="flex h-full flex-col items-center justify-center gap-3 bg-grid">
                    <span className="font-display text-8xl font-bold tracking-tighter text-strong/[0.07] md:text-9xl">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs uppercase tracking-[0.25em] text-muted">Screenshots coming soon</span>
                  </div>
                )}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {project.gallery && <ProjectGallery images={project.gallery} />}

      {/* Problem / Solution / Result */}
      <section aria-label="Case study" className="relative isolate py-16 md:py-24">
        <SectionBackdrop variant="aurora" />
        <Container>
          <Stagger className="flex flex-col gap-6">
            {blocks.map((b, i) => (
              <StaggerItem
                key={b.label}
                as="article"
                className="card grid gap-6 rounded-3xl border border-line bg-surface p-6 md:grid-cols-[240px_1fr] md:gap-10 md:p-10"
              >
                <div className="flex items-center gap-4 md:flex-col md:items-start">
                  <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Icon name={b.icon} className="size-6" />
                  </span>
                  <div>
                    <p className="font-display text-sm text-muted">0{i + 1}</p>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-strong">{b.label}</h2>
                  </div>
                </div>
                <div className="text-lg leading-relaxed text-muted">{b.body}</div>
              </StaggerItem>
            ))}
          </Stagger>
          {project.concept && (
            <p className="mt-6 text-sm text-muted">
              This is a concept / demo build. Real screenshots and measured results will be added as the case study is
              finalized.
            </p>
          )}
        </Container>
      </section>

      {/* Prev / next */}
      <nav aria-label="More projects" className="pb-8">
        <Container className="grid gap-4 sm:grid-cols-2">
          {[
            { p: prev, label: "Previous project", icon: "arrowLeft" as AnyIcon, align: "" },
            { p: next, label: "Next project", icon: "arrow" as AnyIcon, align: "sm:text-right sm:items-end" },
          ].map(({ p, label, icon, align }) => (
            <Link
              key={label}
              href={`/projects/${p.slug}`}
              className={`card group flex flex-col gap-2 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/50 ${align}`}
            >
              <span className="flex items-center gap-2 text-sm text-muted">
                {icon === "arrowLeft" && <Icon name={icon} className="size-4 transition-transform group-hover:-translate-x-1" />}
                {label}
                {icon === "arrow" && <Icon name={icon} className="size-4 transition-transform group-hover:translate-x-1" />}
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-strong transition-colors group-hover:text-accent">
                {p.title}
              </span>
            </Link>
          ))}
        </Container>
      </nav>

      <CtaSection title="Want something like this *for your business?*" />
    </>
  );
}
