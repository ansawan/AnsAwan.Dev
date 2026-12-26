"use client";

import { motion } from "framer-motion";
import { whatIDo } from "@/data/content";
import { ToolLogo } from "@/lib/brand-icons";
import { Icon, SectionHeading } from "./primitives";
import { ScrollZoom, fadeUp, useTilt } from "./motion";
import { SectionBackdrop } from "./SectionBackdrop";

const cardCls =
  "card group relative isolate overflow-hidden rounded-3xl border border-line bg-surface transition-[border-color,box-shadow] duration-300 hover:border-accent/60 hover:shadow-[0_0_0_1px_rgba(255,31,61,0.25),0_0_48px_-12px_rgba(255,31,61,0.45)]";

/** Decorative agent diagram: a hub agent linked to the tools it uses, with flowing links. */
function AgentDiagram() {
  const hub = { x: 330, y: 170 };
  const tools = [
    { x: 150, y: 70, label: "CRM" },
    { x: 470, y: 50, label: "Knowledge base" },
    { x: 530, y: 215, label: "Calendar" },
    { x: 360, y: 300, label: "WhatsApp" },
    { x: 140, y: 255, label: "Email" },
  ];
  return (
    <svg
      aria-hidden
      viewBox="0 0 620 340"
      className="pointer-events-none absolute right-0 top-1/2 -z-10 w-full max-w-[560px] -translate-y-1/2 opacity-25 transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60 md:w-[62%] light:sm:opacity-100"
    >
      <defs>
        <radialGradient id="hubGlow">
          <stop offset="0%" stopColor="rgb(255,31,61)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="rgb(255,31,61)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {tools.map((t, i) => (
        <line
          key={t.label}
          x1={hub.x}
          y1={hub.y}
          x2={t.x}
          y2={t.y}
          stroke="rgb(255,31,61)"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          className="animate-dash"
          style={{ animationDelay: `${i * -0.4}s` }}
        />
      ))}
      <circle cx={hub.x} cy={hub.y} r="70" fill="url(#hubGlow)" className="animate-glow [transform-box:fill-box] [transform-origin:center]" />
      <circle cx={hub.x} cy={hub.y} r="16" fill="#e10600" />
      <circle cx={hub.x} cy={hub.y} r="6" fill="#fff" />
      {tools.map((t) => (
        <g key={t.label}>
          <circle cx={t.x} cy={t.y} r="7" className="fill-surface" stroke="rgb(255,31,61)" strokeOpacity="0.8" strokeWidth="1.5" />
          <text x={t.x} y={t.y + 24} textAnchor="middle" className="fill-muted" fontSize="12" fontFamily="var(--font-inter)">
            {t.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Card shell with hover lift + 3D cursor tilt. */
function BentoCard({ className, children }: { className: string; children: React.ReactNode }) {
  const tilt = useTilt(5);
  return (
    <motion.article
      {...tilt}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={className}
    >
      {children}
    </motion.article>
  );
}

/** Asymmetric bento: one large featured card + two smaller cards, all visible at once. */
export function WhatIDo() {
  const [featured, ...rest] = whatIDo;

  return (
    <section aria-labelledby="whatido-heading" className="relative isolate py-24 md:py-32">
      <SectionBackdrop variant="grid" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="whatido-heading"
          eyebrow="What I Do"
          title="Agents, automation & *the glue between them.*"
        />

        <ScrollZoom>
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2"
        >
          {/* Featured card */}
          <motion.li variants={fadeUp} className="md:col-span-2 lg:row-span-2">
            <BentoCard className={`${cardCls} card-featured flex h-full min-h-[380px] flex-col p-8 md:min-h-[440px] md:p-10`}>
              <AgentDiagram />
              {/* Keeps text readable over the diagram */}
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-surface from-30% via-surface/50 via-50% to-transparent to-70%" />
              <span className="grid size-14 place-items-center rounded-2xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent-deep group-hover:text-white">
                <Icon name={featured.icon} className="size-7" />
              </span>
              <h3 className="mt-8 font-display text-3xl font-bold tracking-tight text-strong md:text-4xl">{featured.title}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-muted md:text-lg">{featured.description}</p>
              <ul aria-label="Tools" className="mt-auto flex flex-wrap gap-2 pt-8">
                {featured.stack.map((s) => (
                  <li
                    key={s}
                    className="chip flex items-center gap-2 rounded-full border border-line bg-ink/70 px-3 py-1.5 text-xs text-paper/85 backdrop-blur"
                  >
                    <ToolLogo name={s} className="size-3.5 text-muted" />
                    {s}
                  </li>
                ))}
              </ul>
            </BentoCard>
          </motion.li>

          {/* Smaller cards */}
          {rest.map((item) => (
            <motion.li key={item.id} variants={fadeUp}>
              <BentoCard className={`${cardCls} flex h-full flex-col p-7`}>
                <div
                  aria-hidden
                  className="absolute -right-16 -top-16 -z-10 size-48 rounded-full bg-accent/20 opacity-0 blur-3xl light:bg-accent/10 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent-deep group-hover:text-white">
                    <Icon name={item.icon} className="size-6" />
                  </span>
                  <span aria-hidden className="flex gap-2 text-muted/70">
                    {item.stack.map((s) => (
                      <ToolLogo key={s} name={s} className="size-4" />
                    ))}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-strong">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </BentoCard>
            </motion.li>
          ))}
        </motion.ul>
        </ScrollZoom>
      </div>
    </section>
  );
}
