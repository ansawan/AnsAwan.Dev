import { PageHero } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { CtaSection } from "@/components/CtaSection";
import { SectionBackdrop } from "@/components/SectionBackdrop";
import { ScrollZoom, Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink, Container, Icon, SectionHeading } from "@/components/primitives";
import { contact, faq, pageMeta, services, site } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { servicesSchema } from "@/lib/schema";

export const metadata = pageMetadata({ ...pageMeta.services, path: "/services" });

/** Booking link that preselects the matching package on the contact form. */
function bookingHref(title: string) {
  if (site.bookingUrl !== "/contact") return site.bookingUrl;
  const i = contact.projectTypes.indexOf(title);
  return i >= 0 ? `/contact?type=${i}` : "/contact";
}

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title={services.heading} intro={services.intro}>
        {/* Quick jump links */}
        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap gap-2">
            {services.packages.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="chip inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-sm text-paper transition-colors hover:border-accent/60 hover:text-strong"
                >
                  <span className="font-display text-xs text-accent">0{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {/* Detailed breakdown per package */}
      <div className="relative isolate flex flex-col gap-6 pb-12">
        <SectionBackdrop variant="aurora" />
        {services.packages.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-24">
            <Container>
              <ScrollZoom>
                <div className="card relative isolate overflow-hidden rounded-[2rem] border border-line bg-surface">
                  <div
                    aria-hidden
                    className={`absolute -z-10 size-[480px] rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.16),transparent_65%)] blur-2xl ${
                      i % 2 ? "-left-40 -top-40" : "-right-40 -top-40"
                    }`}
                  />
                  <div className="grid gap-10 p-7 md:p-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
                    <div>
                      <div className="flex items-center gap-4">
                        <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent">
                          <Icon name={s.icon} className="size-6" />
                        </span>
                        <span className="font-display text-sm font-medium tracking-[0.2em] text-muted">
                          SERVICE 0{i + 1}
                        </span>
                      </div>
                      <h2
                        id={`${s.id}-title`}
                        className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight text-strong md:text-4xl"
                      >
                        {s.title}
                      </h2>
                      <p className="mt-2 font-display text-lg text-accent">{s.tagline}</p>
                      <p className="mt-5 text-lg leading-relaxed text-muted">{s.description}</p>
                      <p className="mt-5 text-sm text-paper/80">
                        <span className="text-muted">Ideal for: </span>
                        {s.idealFor}
                      </p>

                      <dl className="mt-8 inline-flex rounded-2xl border border-line bg-ink/50 p-5">
                        <div>
                          <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted">
                            <Icon name="clock" className="size-4 text-accent" />
                            Typical timeline
                          </dt>
                          <dd className="mt-2 font-display text-xl font-bold text-strong">{s.timeline}</dd>
                        </div>
                      </dl>

                      <div className="mt-8">
                        <ButtonLink href={bookingHref(s.title)}>
                          Book a Call<span className="sr-only"> about {s.title}</span>
                        </ButtonLink>
                      </div>
                    </div>

                    <div>
                      <h3 className="mb-5 font-display text-sm font-medium uppercase tracking-[0.2em] text-muted">
                        What&apos;s included
                      </h3>
                      <Stagger as="ul" className="grid gap-3">
                        {s.includes.map((item) => (
                          <StaggerItem
                            as="li"
                            key={item}
                            className="flex items-start gap-3 rounded-xl border border-line bg-ink/40 p-4 text-paper/90"
                          >
                            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-deep text-white">
                              <Icon name="check" className="size-3" />
                            </span>
                            {item}
                          </StaggerItem>
                        ))}
                      </Stagger>
                    </div>
                  </div>
                </div>
              </ScrollZoom>
            </Container>
          </section>
        ))}
      </div>

      <section aria-labelledby="faq-heading" className="relative isolate py-24 md:py-32">
        <SectionBackdrop variant="spotlight" />
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <div className="self-start lg:sticky lg:top-28">
            <SectionHeading
              id="faq-heading"
              eyebrow="FAQ"
              title="Questions, *answered.*"
              intro="Can't find what you're looking for? Ask me directly on a call."
            />
          </div>
          <Faq items={faq} />
        </Container>
      </section>

      <CtaSection />
      <JsonLd data={servicesSchema} />
    </>
  );
}
