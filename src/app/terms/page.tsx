import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/primitives";
import { pageMeta, terms } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...pageMeta.terms, path: "/terms" });

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of use" intro={`Last updated: ${terms.updated}`} />
      <Container className="pb-24">
        <div className="max-w-3xl space-y-10">
          {terms.sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-2xl font-bold tracking-tight text-strong">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
