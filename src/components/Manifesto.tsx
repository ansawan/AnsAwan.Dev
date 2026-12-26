"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { manifesto } from "@/data/content";
import { plain } from "./primitives";
import { SectionBackdrop } from "./SectionBackdrop";

type Word = { text: string; accent: boolean; lineEnd: boolean };

function toWords(lines: string[]): Word[] {
  const out: Word[] = [];
  lines.forEach((line) => {
    const chunks = line.split(/(\*[^*]+\*)/g).filter(Boolean);
    const lineWords: Word[] = [];
    chunks.forEach((c) => {
      const accent = c.startsWith("*");
      c.replace(/\*/g, "")
        .split(" ")
        .filter(Boolean)
        .forEach((text) => lineWords.push({ text, accent, lineEnd: false }));
    });
    if (lineWords.length) lineWords[lineWords.length - 1].lineEnd = true;
    out.push(...lineWords);
  });
  return out;
}

function ScrollWord({ word, className, progress, range }: { word: Word; className: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={className}>
        {word.text}
      </motion.span>{" "}
      {word.lineEnd && <br className="hidden md:block" />}
    </>
  );
}

/** Colour classes for a word. In light mode a run of accent words shares one red pill. */
function wordClass(words: Word[], i: number) {
  const word = words[i];
  if (!word.accent) return "text-strong";
  const first = !words[i - 1]?.accent || words[i - 1].lineEnd;
  const last = !words[i + 1]?.accent || word.lineEnd;
  return `text-accent hl hl-join${first ? " hl-join-start" : ""}${last ? " hl-join-end" : ""}`;
}

/** Large centred manifesto; each word lights up as you scroll through it. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = toWords(manifesto.lines);

  return (
    <section aria-label="Philosophy" className="relative isolate px-4 py-32 sm:px-6 md:py-48">
      <SectionBackdrop variant="spotlight" />
      <p className="mb-10 text-center font-display text-sm font-medium uppercase tracking-[0.3em] text-accent">
        Manifesto
      </p>
      <p
        ref={ref}
        className="mx-auto max-w-5xl text-balance text-center font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
      >
        <span className="sr-only">{manifesto.lines.map(plain).join(" ")}</span>
        <span aria-hidden>
        {reduce ? (
          words.map((w, i) => (
            <span key={i}>
              <span className={wordClass(words, i)}>{w.text}</span>{" "}
              {w.lineEnd && <br className="hidden md:block" />}
            </span>
          ))
        ) : (
          words.map((w, i) => (
            <ScrollWord key={i} word={w} className={wordClass(words, i)} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))
        )}
        </span>
      </p>
    </section>
  );
}
