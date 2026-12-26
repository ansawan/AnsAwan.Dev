import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { BeforeAfter } from "@/components/BeforeAfter";
import { WhatIDo } from "@/components/WhatIDo";
import { BookTeaser } from "@/components/BookTeaser";
import { ProjectCard } from "@/components/ProjectCard";
import { Process } from "@/components/Process";
import { TechMarquee } from "@/components/TechMarquee";
import { ImpactMetrics } from "@/components/ImpactMetrics";
import { Testimonials } from "@/components/Testimonials";
import { CtaSection } from "@/components/CtaSection";
import { SectionBackdrop } from "@/components/SectionBackdrop";
import { ScrollZoom, Stagger } from "@/components/motion";
import { ArrowLink, Container, SectionHeading } from "@/components/primitives";
import { projects } from "@/data/content";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <Hero />
      <TechMarquee />
      <Manifesto />
      <BeforeAfter />

      <WhatIDo />

      <section aria-labelledby="featured-projects" className="relative isolate py-24 md:py-32">
        <SectionBackdrop variant="spotlight" />
        <Container>
          <SectionHeading
            id="featured-projects"
            eyebrow="Featured Projects"
            title="Agents that *do the work.*"
            intro="Autonomous systems designed around real business workflows."
            action={<ArrowLink href="/projects">View all projects</ArrowLink>}
          />
          <ScrollZoom>
          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} />
            ))}
          </Stagger>
          </ScrollZoom>
        </Container>
      </section>

      <BookTeaser />

      <Process />
      <ImpactMetrics />
      <Testimonials />
      <CtaSection secondary={{ label: "View Services", href: "/services" }} />
    </>
  );
}
