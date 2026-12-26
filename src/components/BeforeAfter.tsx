"use client";

import { motion } from "framer-motion";
import { beforeAfter } from "@/data/content";
import { Icon, SectionHeading } from "./primitives";
import { ease } from "./motion";
import { SectionBackdrop } from "./SectionBackdrop";
import { ScrollZoom } from "./motion";

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
};

/** Side-by-side "without agents / with agents" comparison. */
export function BeforeAfter() {
  const { before, after } = beforeAfter;

  return (
    <section aria-labelledby="difference-heading" className="relative isolate py-24 md:py-32">
      <SectionBackdrop variant="aurora" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="difference-heading"
          eyebrow={beforeAfter.eyebrow}
          title={beforeAfter.title}
          intro={beforeAfter.intro}
        />

        <ScrollZoom className="relative grid gap-5 lg:grid-cols-2">
          {/* Without */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease }}
            className="card rounded-3xl border border-line bg-surface/50 p-7 md:p-10"
          >
            <h3 className="flex items-center gap-3 font-display text-lg font-semibold text-muted">
              <span className="grid size-9 place-items-center rounded-full border border-line">
                <Icon name="close" className="size-4" />
              </span>
              {before.label}
            </h3>
            <motion.ul
              variants={list}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="mt-8 space-y-4"
            >
              {before.items.map((text) => (
                <motion.li key={text} variants={item} className="flex gap-3 text-muted">
                  <Icon name="close" className="mt-1 size-4 shrink-0 text-muted/60 light:text-faint" />
                  {text}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Arrow between the cards (desktop) */}
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 z-10 hidden size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent bg-ink text-accent shadow-[0_0_30px_rgba(255,31,61,0.45)] light:shadow-none lg:grid"
          >
            <Icon name="arrow" className="size-5" />
          </span>

          {/* With */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
            className="card card-dark group relative isolate overflow-hidden rounded-3xl border border-accent/50 bg-surface p-7 shadow-[0_0_70px_-25px_rgba(255,31,61,0.6)] md:p-10"
          >
            <div
              aria-hidden
              className="absolute -right-32 -top-32 -z-10 size-[420px] animate-glow rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.28),transparent_65%)] blur-2xl"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-50" />
            <h3 className="flex items-center gap-3 font-display text-lg font-semibold text-strong">
              <span className="grid size-9 place-items-center rounded-full bg-accent-deep text-white">
                <Icon name="zap" className="size-4" />
              </span>
              {after.label}
            </h3>
            <motion.ul
              variants={list}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="mt-8 space-y-4"
            >
              {after.items.map((text) => (
                <motion.li key={text} variants={item} className="flex gap-3 text-paper">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-deep text-white">
                    <Icon name="check" className="size-3" />
                  </span>
                  {text}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </ScrollZoom>
      </div>
    </section>
  );
}
