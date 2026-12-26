import { impactMetrics } from "@/data/content";
import { Counter, ScrollZoom, Stagger, StaggerItem } from "./motion";

export function ImpactMetrics() {
  return (
    <section aria-labelledby="impact-heading" className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="impact-heading" className="sr-only">
          Impact
        </h2>
        <ScrollZoom>
        <div className="card card-featured relative isolate overflow-hidden rounded-[2rem] border border-line bg-surface">
          <div
            aria-hidden
            className="absolute -top-40 left-1/2 -z-10 size-[600px] -translate-x-1/2 rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.22),transparent_65%)] blur-2xl"
          />
          <Stagger as="div" className="grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
            {impactMetrics.items.map((m, i) => (
              <StaggerItem
                key={m.label}
                className={`flex flex-col gap-2 p-6 md:p-10 ${i < 2 ? "border-b border-line lg:border-b-0" : ""} ${
                  i % 2 === 0 ? "border-r border-line lg:border-r-0" : ""
                }`}
              >
                <span className="font-display text-4xl font-bold tracking-tight text-strong md:text-6xl">
                  <Counter value={m.value} suffix={m.suffix} />
                </span>
                <span className="text-sm text-muted">{m.label}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        </ScrollZoom>
        {impactMetrics.placeholder && (
          <p className="mt-3 text-right text-[11px] uppercase tracking-[0.14em] text-muted/70 light:text-faint">Placeholder figures</p>
        )}
      </div>
    </section>
  );
}
