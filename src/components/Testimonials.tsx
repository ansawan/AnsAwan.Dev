"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { testimonials, type Testimonial } from "@/data/content";
import { Icon, SectionHeading } from "./primitives";
import { Reveal, ease, useTilt } from "./motion";
import { SectionBackdrop } from "./SectionBackdrop";

const PER_SET = 3;
const INTERVAL = 7000;

/** Splits testimonials into sets of exactly 3 (wrapping around to fill the last set). */
function toSets(items: Testimonial[]) {
  if (items.length <= PER_SET) return [items];
  const count = Math.ceil(items.length / PER_SET);
  return Array.from({ length: count }, (_, s) =>
    Array.from({ length: PER_SET }, (_, i) => items[(s * PER_SET + i) % items.length]),
  );
}

function Card({ t }: { t: Testimonial }) {
  const tilt = useTilt(5);
  return (
    <motion.figure
      {...tilt}
      className="card flex h-full flex-col rounded-3xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-accent/40"
    >
      <div className="mb-6 flex items-center justify-between">
        <Icon name="quote" className="size-7 text-accent" />
      </div>
      <blockquote className="flex-1 text-lg leading-relaxed text-paper">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="mt-7 border-t border-line pt-5">
        <span className="block font-semibold text-paper">{t.name}</span>
        <span className="block text-sm text-muted">{t.role}</span>
        {t.project && <span className="mt-2 block text-xs font-medium uppercase tracking-[0.14em] text-accent">{t.project}</span>}
      </figcaption>
    </motion.figure>
  );
}

/** Always shows 3 cards side by side; with more than 3, the whole set crossfades on a timer. */
export function Testimonials() {
  const reduce = useReducedMotion();
  const sets = toSets(testimonials);
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false); // pause while hovered / focused
  const rotating = sets.length > 1;
  const playing = rotating && !hovering && !reduce;

  const go = (step: number) => setIndex((i) => (i + step + sets.length) % sets.length);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % sets.length), INTERVAL);
    return () => clearInterval(timer);
    // `index` restarts the timer after a manual page change
  }, [playing, sets.length, index]);

  return (
    <section aria-labelledby="testimonials-heading" className="relative isolate py-24 md:py-32">
      <SectionBackdrop variant="aurora" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="testimonials-heading" eyebrow="Testimonials" title="What people *say.*" />

        <Reveal>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Testimonials"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            onFocus={() => setHovering(true)}
            onBlur={() => setHovering(false)}
          >
            <div aria-live={playing ? "off" : "polite"} className="grid [perspective:1400px]">
              <AnimatePresence initial={false}>
                <motion.ul
                  key={index}
                  aria-roledescription="slide"
                  aria-label={`Testimonials page ${index + 1} of ${sets.length}`}
                  initial={{ opacity: 0, rotateY: -12, x: 40 }}
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  exit={{ opacity: 0, rotateY: 12, x: -40 }}
                  transition={{ duration: 0.7, ease }}
                  // All pages share one grid cell, so old and new crossfade in place
                  className="col-start-1 row-start-1 grid gap-6 md:grid-cols-3"
                >
                  {sets[index].map((t, i) => (
                    <li key={`${index}-${i}`}>
                      <Card t={t} />
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>

            {rotating && (
              <nav aria-label="Testimonial pages" className="mt-10 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous testimonials"
                  className="grid size-10 place-items-center rounded-full border border-line text-paper transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Icon name="chevronLeft" className="size-4" />
                </button>
                <div className="flex gap-1">
                  {sets.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show testimonials page ${i + 1}`}
                      aria-current={i === index ? "page" : undefined}
                      className="grid h-8 place-items-center px-1"
                    >
                      <span className="relative block h-1.5 w-10 overflow-hidden rounded-full bg-line">
                        {i === index && (
                          <motion.span
                            key={`${index}-${playing}`}
                            className="absolute inset-0 origin-left rounded-full bg-accent"
                            initial={{ scaleX: playing ? 0 : 1 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: playing ? INTERVAL / 1000 : 0, ease: "linear" }}
                          />
                        )}
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next testimonials"
                  className="grid size-10 place-items-center rounded-full border border-line text-paper transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Icon name="chevronRight" className="size-4" />
                </button>
              </nav>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
