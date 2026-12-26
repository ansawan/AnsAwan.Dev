import { techMarquee } from "@/data/content";
import { ToolLogo } from "@/lib/brand-icons";
import { Reveal } from "./motion";
import { AccentText, Eyebrow } from "./primitives";
import { SectionBackdrop } from "./SectionBackdrop";

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // Duplicated once so the -50% translate loops seamlessly
  const loop = [...items, ...items];
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul
        className={`flex w-max shrink-0 animate-marquee gap-3 pr-3 group-hover:[animation-play-state:paused] ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {loop.map((name, i) => (
          <li
            key={`${name}-${i}`}
            aria-hidden={i >= items.length}
            className="chip flex items-center gap-3 whitespace-nowrap rounded-2xl border border-line bg-surface px-5 py-3.5 font-display text-base font-semibold tracking-tight text-paper/85 transition-colors hover:border-accent/60 hover:text-strong md:text-lg [&:hover_svg]:text-accent"
          >
            <ToolLogo name={name} className="size-5 text-muted transition-colors" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section aria-labelledby="stack-heading" className="relative isolate py-24 md:py-32">
      <SectionBackdrop variant="beams" />
      <Reveal className="mx-auto mb-12 max-w-6xl px-4 sm:px-6">
        <Eyebrow>Tech Stack & Integrations</Eyebrow>
        <h2 id="stack-heading" className="font-display text-3xl font-bold tracking-tight text-strong sm:text-4xl md:text-5xl">
          <AccentText text="Plugs into *the tools you already use.*" />
        </h2>
      </Reveal>
      <div className="flex flex-col gap-3">
        {techMarquee.map((row, i) => (
          <Row key={i} items={row} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
