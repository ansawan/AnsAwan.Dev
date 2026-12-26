"use client";

import { motion } from "framer-motion";
import { AccentText, Eyebrow } from "./primitives";
import { ease } from "./motion";
import { SectionBackdrop } from "./SectionBackdrop";

/** Top-of-page header for inner pages, with the animated red glow. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-35%] h-[620px] w-[620px] -translate-x-1/2 animate-glow rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.32)_0%,rgba(225,6,0,0.1)_40%,transparent_70%)] blur-2xl md:left-[72%]" />
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-[-35%] w-full md:right-[-25%] md:w-[80%]">
        <SectionBackdrop variant="rings" className="opacity-70" />
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="max-w-3xl"
        >
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-strong sm:text-6xl lg:text-7xl">
            <AccentText text={title} />
          </h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{intro}</p>}
        </motion.div>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="mt-10"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
