import { PageHero } from "@/components/PageHero";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { BookCards } from "@/components/BookCards";
import { CtaSection } from "@/components/CtaSection";
import { SectionBackdrop } from "@/components/SectionBackdrop";
import { Container } from "@/components/primitives";
import { pageMeta, projectCategories, projects } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...pageMeta.projects, path: "/projects" });

export default function ProjectsPage() {
  const anyConcept = projects.some((p) => p.concept);
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Case studies in *autonomous work.*"
        intro={`${projects.length} AI agents, multi-agent systems and automations across ${projectCategories.length - 1} areas of the business, each one built around a real bottleneck.`}
      />
      <section aria-label="All projects" className="relative isolate pb-12">
        <SectionBackdrop variant="beams" />
        <Container>
          <ProjectsExplorer />
          {anyConcept && (
            <p className="mt-8 text-sm text-muted">
              Projects marked <span className="text-paper">Concept</span> are demo builds. Full case studies,
              screenshots and metrics coming soon.
            </p>
          )}
        </Container>
      </section>
      <BookCards />
      <CtaSection title="Have a workflow like these? *Let's automate it.*" />
    </>
  );
}
