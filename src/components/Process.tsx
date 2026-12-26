"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { process } from "@/data/content";
import { Icon, SectionHeading } from "./primitives";
import { ease } from "./motion";
import { SectionBackdrop } from "./SectionBackdrop";

/** 4-step process: horizontal on desktop, vertical on mobile, with a scroll-driven progress line. */
export function Process({
  eyebrow = "Process",
  title = "How we'd work *together.*",
}: {
  eyebrow?: string;
  title?: string;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section aria-labelledby="process-heading" className="relative isolate py-24 md:py-32">
      <SectionBackdrop variant="beams" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="process-heading"
          eyebrow={eyebrow}
          title={title}
          intro="A simple, proven path from your first call to an agent running in production."
        />

        <ol ref={ref} className="relative grid gap-10 pl-10 lg:grid-cols-4 lg:gap-6 lg:pl-0 lg:pt-14">
          {/* Track + progress line: vertical on mobile, horizontal on desktop */}
          <span aria-hidden className="absolute left-[15px] top-0 h-full w-px bg-line lg:left-0 lg:top-[15px] lg:h-px lg:w-full" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute left-[15px] top-0 h-full w-px origin-top bg-accent lg:hidden"
          />
          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className="absolute left-0 top-[15px] hidden h-px w-full origin-left bg-accent lg:block"
          />

          {process.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease }}
              className="relative"
            >
              <span
                aria-hidden
                className="absolute -left-10 top-0 grid size-[31px] place-items-center rounded-full border border-accent bg-ink font-display text-xs font-bold text-accent lg:-top-14 lg:left-0"
              >
                {i + 1}
              </span>
              <div className="card group h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
                <Icon name={step.icon} className="mb-5 size-7 text-accent" />
                <h3 className="font-display text-lg font-bold tracking-tight text-strong">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
