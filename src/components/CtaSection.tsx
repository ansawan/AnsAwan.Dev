import { site } from "@/data/content";
import { Reveal } from "./motion";
import { AccentText, ButtonLink } from "./primitives";
import { SectionBackdrop } from "./SectionBackdrop";

/** Closing call-to-action used at the bottom of most pages. */
export function CtaSection({
  title = site.closingLine,
  text = "Tell me which workflow is eating your team's time and I'll show you how an agent can take it over.",
  secondary = { label: "See my work", href: "/projects" },
}: {
  title?: string;
  text?: string;
  secondary?: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden py-24 md:py-36">
      <SectionBackdrop variant="rings" />
      <div
        aria-hidden
        className="absolute bottom-[-40%] left-1/2 -z-10 size-[900px] -translate-x-1/2 animate-glow rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.28),transparent_60%)] blur-2xl"
      />
      <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2
          id="cta-heading"
          className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-strong sm:text-6xl lg:text-7xl"
        >
          <AccentText text={title} />
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">{text}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={site.bookingUrl}>Book a Call</ButtonLink>
          <ButtonLink href={secondary.href} variant="ghost" icon={null}>
            {secondary.label}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
