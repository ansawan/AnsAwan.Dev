"use client";

import { LayoutGroup, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { hero, heroStats, profile } from "@/data/content";
import { AgentNetwork } from "./AgentNetwork";
import { ButtonLink } from "./primitives";
import { Counter, ease } from "./motion";

/** Plays the name intro only on the first Home visit per page load, not on every client-side return. */
let introPlayed = false;

/** Splits the headline into words; words inside *asterisks* get the accent colour. */
function headlineWords(text: string) {
  const words: { word: string; accent: boolean }[] = [];
  text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .forEach((chunk) => {
      const accent = chunk.startsWith("*");
      chunk
        .replace(/\*/g, "")
        .split(" ")
        .filter(Boolean)
        .forEach((word) => words.push({ word, accent }));
    });
  return words;
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"intro" | "main">(() => (introPlayed ? "main" : "intro"));

  useEffect(() => {
    if (phase === "main") return;
    introPlayed = true;
    if (reduce) {
      setPhase("main");
      return;
    }
    const t = setTimeout(() => setPhase("main"), 1700);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  const main = phase === "main";
  const words = headlineWords(hero.headline);
  const base = 0.25; // delay after the name has moved into place

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24"
    >
      {/* Background: glow + interactive agent network */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 animate-glow rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.26)_0%,rgba(225,6,0,0.08)_40%,transparent_70%)] blur-2xl" />
      </div>
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.3 }}
      >
        <AgentNetwork areaRef={ref} />
      </motion.div>

      <LayoutGroup>
        {/* Intro: the name, big and centred */}
        {!main && (
          <div aria-hidden className="pointer-events-none absolute inset-0 z-10 grid place-items-center px-4">
            <motion.p
              layoutId="hero-name"
              transition={{ duration: 0.8, ease }}
              className="whitespace-nowrap font-display text-5xl font-bold tracking-[-0.04em] text-strong sm:text-7xl lg:text-9xl"
            >
              {hero.intro.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, y: "60%", filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.045, ease }}
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              ))}
              <motion.span
                className="text-accent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                .
              </motion.span>
            </motion.p>
          </div>
        )}

        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6"
        >
          {/* Eyebrow: the name lands here */}
          <div className="mb-8 flex h-9 items-center">
            {main ? (
              <motion.p
                layoutId="hero-name"
                transition={{ duration: 0.8, ease }}
                className={`chip inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 py-2 pr-4 text-sm font-medium text-paper backdrop-blur ${
                  profile.avatar ? "pl-1.5" : "pl-4"
                }`}
              >
                {profile.avatar ? (
                  <span className="relative -my-1 shrink-0">
                    <Image
                      src={profile.avatar}
                      alt=""
                      width={32}
                      height={32}
                      priority
                      className="size-8 rounded-full object-cover ring-2 ring-accent/70 light:hidden"
                    />
                    {/* Both are in the page and CSS shows one, so the wrong photo never flashes */}
                    <Image
                      src={profile.avatarLight}
                      alt=""
                      width={32}
                      height={32}
                      loading="eager"
                      className="hidden size-8 rounded-full bg-accent-deep object-cover ring-2 ring-accent/70 light:block"
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-ink bg-accent" />
                  </span>
                ) : (
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-accent" />
                  </span>
                )}
                {hero.intro}
                <span className="text-muted">· {hero.eyebrow}</span>
              </motion.p>
            ) : (
              <span className="invisible rounded-full px-4 py-2 text-sm">
                {hero.intro} · {hero.eyebrow}
              </span>
            )}
          </div>

          <h1
            id="hero-heading"
            className="max-w-5xl text-balance font-display text-[2.5rem] font-bold leading-[1.02] tracking-[-0.04em] text-strong sm:text-6xl lg:text-[5.5rem]"
          >
            {words.map(({ word, accent }, i) => (
              <span key={i} className={`inline-block overflow-hidden pb-1 align-top ${accent ? "hl-mask" : ""}`}>
                <motion.span
                  initial={{ y: "110%" }}
                  animate={main ? { y: 0 } : { y: "110%" }}
                  transition={{ duration: 0.8, delay: main ? base + i * 0.05 : 0, ease }}
                  className={`inline-block ${accent ? "text-accent hl hl-tilt" : ""}`}
                >
                  {word}
                </motion.span>
                {i < words.length - 1 && " "}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={main ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.7, delay: main ? base + 0.55 : 0, ease }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
          >
            {hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={main ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.7, delay: main ? base + 0.7 : 0, ease }}
            className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="ghost" icon={null}>
              {hero.secondaryCta.label}
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={main ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: main ? base + 0.9 : 0 }}
            className="mt-14"
          >
            <dl
              className="grid divide-x divide-line"
              style={{ gridTemplateColumns: `repeat(${heroStats.items.length}, minmax(0, 1fr))` }}
            >
              {heroStats.items.map((s) => (
                <div key={s.label} className="flex flex-col-reverse px-3 sm:px-8">
                  <dt className="mt-1 text-[10px] uppercase tracking-[0.12em] text-muted sm:text-xs sm:tracking-[0.14em]">
                    {s.label}
                  </dt>
                  <dd className="font-display text-2xl font-bold tracking-tight text-strong sm:text-3xl">
                    <Counter value={s.value} suffix={s.suffix} start={main} />
                  </dd>
                </div>
              ))}
            </dl>
            {heroStats.placeholder && (
              <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-muted/70 light:text-faint">Placeholder figures</p>
            )}
          </motion.div>

          <p className="mt-10 hidden text-xs text-muted/80 light:text-faint md:block" aria-hidden>
            Tip: grab a node and throw it.
          </p>
        </motion.div>
      </LayoutGroup>

      {/* Repeating-name strip */}
      <motion.div aria-hidden style={{ x: marqueeX }} className="relative overflow-hidden pb-6">
        <div className="flex w-max animate-marquee-slow">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {hero.marquee.map((word, i) => (
                <span
                  key={`${k}-${i}`}
                  className={`flex items-center whitespace-nowrap font-display text-[16vw] font-bold leading-none tracking-[-0.05em] text-transparent md:text-[10vw] ${
                    i === 0
                      ? "[-webkit-text-stroke:1px_rgba(255,31,61,0.55)] light:text-accent-deep light:[-webkit-text-stroke:0]"
                      : "[-webkit-text-stroke:1px_rgba(255,255,255,0.14)] light:text-strong light:[-webkit-text-stroke:0]"
                  }`}
                >
                  {word}
                  <span className="mx-[3vw] text-[5vw] text-accent/60 [-webkit-text-stroke:0] md:text-[3vw]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
