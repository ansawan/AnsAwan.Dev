import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { LogoMark } from "@/components/Logo";
import { SkillGrid } from "@/components/SkillGrid";
import { CtaSection } from "@/components/CtaSection";
import { SectionBackdrop } from "@/components/SectionBackdrop";
import { Reveal, ScrollZoom, Stagger, StaggerItem } from "@/components/motion";
import { AccentText, Container, Icon, SectionHeading } from "@/components/primitives";
import { about, pageMeta, profile } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...pageMeta.about, path: "/about" });

export default function AboutPage() {
  const [hook, ...rest] = about.paragraphs;
  return (
    <>
      <PageHero eyebrow="About" title={about.heading} intro={about.intro} />

      <section aria-label="Biography" className="relative isolate overflow-x-clip pb-12 md:pb-20">
        <SectionBackdrop variant="aurora" />
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          {/* Sticky needs the grid cell (not a same-height wrapper) as its container */}
          <Reveal className="relative self-start lg:sticky lg:top-28">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-8 -z-10 animate-glow rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.3),transparent_65%)] blur-2xl"
              />
              <div className="portrait card card-featured relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-gradient-to-b from-surface-2 to-surface">
                {profile.photo ? (
                  <>
                    <Image
                      src={profile.photo}
                      alt={`Portrait of ${profile.name}, ${profile.role}`}
                      priority
                      fill
                      sizes="(min-width: 1024px) 400px, 100vw"
                      className="object-cover light:hidden"
                    />
                    {/* The theme toggle loads this before switching, so the box is never empty */}
                    <Image
                      src={profile.photoLight}
                      alt={`Portrait of ${profile.name}, ${profile.role}`}
                      loading="lazy"
                      fill
                      sizes="(min-width: 1024px) 400px, 100vw"
                      data-theme-photo
                      className="hidden object-cover light:block"
                    />
                  </>
                ) : (
                  <div
                    role="img"
                    aria-label={`Profile photo placeholder for ${profile.name}`}
                    className="flex h-full flex-col items-center justify-center gap-4 bg-grid"
                  >
                    <LogoMark className="size-24" />
                    <span className="text-xs uppercase tracking-[0.25em] text-muted">Photo coming soon</span>
                  </div>
                )}
              </div>
              <dl className="card mt-4 divide-y divide-line rounded-2xl border border-line bg-surface/60">
                {[
                  ["Role", profile.role],
                  ["Focus", profile.tagline],
                  ["From", profile.origin],
                  ["Based in", profile.location],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-1 px-5 py-4">
                    <dt className="text-xs uppercase tracking-[0.18em] text-muted">{k}</dt>
                    <dd className="text-paper">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal>
              <p className="font-display text-3xl font-medium leading-tight tracking-tight text-strong md:text-4xl">
                <AccentText text={hook} />
              </p>
            </Reveal>
            {rest.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className="text-lg leading-relaxed text-muted md:text-xl">{p}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Differentiators */}
      <section aria-labelledby="why-heading" className="relative isolate py-24 md:py-32">
        <SectionBackdrop variant="grid" />
        <Container>
          <SectionHeading id="why-heading" eyebrow="Why work with me" title="Built to *actually run.*" />
          <Stagger as="ul" className="grid gap-6 md:grid-cols-3">
            {about.differentiators.map((d, i) => (
              <StaggerItem
                as="li"
                key={d.title}
                lift
                className="card group relative overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-colors duration-300 hover:border-accent/50"
              >
                <span
                  aria-hidden
                  className="absolute right-6 top-4 font-display text-7xl font-bold tracking-tighter text-strong/[0.04] transition-colors duration-500 group-hover:text-accent/15"
                >
                  0{i + 1}
                </span>
                <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent-deep group-hover:text-white">
                  <Icon name={d.icon} className="size-6" />
                </span>
                <h3 className="mt-8 font-display text-xl font-bold tracking-tight text-strong">{d.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{d.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section aria-labelledby="skills-heading" className="relative isolate py-24 md:py-32">
        <SectionBackdrop variant="beams" />
        <Container>
          <SectionHeading
            id="skills-heading"
            eyebrow="Skills & Tools"
            title="The stack behind *the agents.*"
            intro="Agent frameworks for reasoning, automation platforms for plumbing, and the integrations that connect them to real business tools."
          />
          <ScrollZoom>
            <SkillGrid />
          </ScrollZoom>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
