"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useId, useRef } from "react";

export type BackdropVariant = "aurora" | "grid" | "rings" | "beams" | "spotlight";

/**
 * Animated, scroll-linked section background. Drop it as the first child of a
 * section that has `relative isolate` (it sits at -z-10 and fades out at the
 * top and bottom edges so sections blend into each other).
 */
export function SectionBackdrop({ variant, className = "" }: { variant: BackdropVariant; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const ringId = `ringCore${useId()}`;
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // Scroll-linked values (all neutral when reduced motion is on)
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "10%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-35, 35]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [0.85, 1.05, 0.9]);
  const gridY = useTransform(scrollYProgress, [0, 1], reduce ? ["0px", "0px"] : ["0px", "512px"]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] ${className}`}
    >
      {variant === "aurora" && (
        <motion.div style={{ y }} className="absolute inset-[-15%]">
          <div className="absolute left-[5%] top-[15%] aspect-square w-[55%] max-w-[760px] animate-aurora rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.2),transparent_65%)]" />
          <div className="absolute right-[0%] top-[35%] aspect-square w-[50%] max-w-[700px] animate-aurora-rev rounded-full glow bg-[radial-gradient(circle,rgba(225,6,0,0.18),transparent_65%)]" />
          <div className="absolute bottom-[10%] left-[35%] aspect-square w-[35%] max-w-[500px] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05),transparent_65%)] [animation-delay:-6s]" />
        </motion.div>
      )}

      {variant === "grid" && (
        <>
          {/* Horizon glow */}
          <div className="absolute inset-x-0 bottom-[42%] mx-auto h-48 w-[80%] rounded-[100%] glow bg-[radial-gradient(ellipse,rgba(255,31,61,0.28),transparent_70%)]" />
          {/* Perspective floor that rolls toward the viewer as you scroll */}
          <div className="absolute inset-x-0 bottom-0 h-[62%] [perspective:700px] [mask-image:linear-gradient(to_top,black_10%,transparent_90%)]">
            <motion.div
              style={{ backgroundPositionY: gridY }}
              className="absolute inset-x-[-60%] bottom-0 h-[220%] origin-bottom [transform:rotateX(64deg)] bg-[linear-gradient(rgba(255,31,61,0.28)_1px,transparent_1px),linear-gradient(90deg,rgba(255,31,61,0.2)_1px,transparent_1px)] bg-[size:64px_64px] light:opacity-40"
            />
          </div>
        </>
      )}

      {variant === "rings" && (
        <motion.svg
          viewBox="0 0 800 800"
          style={{ rotate, scale }}
          className="absolute left-1/2 top-1/2 w-[1000px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-80"
        >
          <defs>
            <radialGradient id={ringId}>
              <stop offset="0%" stopColor="rgb(255,31,61)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="rgb(255,31,61)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="400" cy="400" r="200" fill={`url(#${ringId})`} />
          {[110, 190, 270, 350].map((r, i) => (
            <circle
              key={r}
              cx="400"
              cy="400"
              r={r}
              fill="none"
              stroke="rgb(255,31,61)"
              strokeOpacity={0.22 - i * 0.04}
              strokeWidth="1"
              strokeDasharray={i % 2 ? "2 10" : undefined}
            />
          ))}
          {/* Orbiting dots */}
          {[
            { r: 190, dur: "38s", start: 20 },
            { r: 270, dur: "55s", start: 200 },
            { r: 350, dur: "70s", start: 120 },
            { r: 110, dur: "28s", start: 300 },
          ].map((o) => (
            <g key={o.r} className="animate-orbit" style={{ transformOrigin: "400px 400px", animationDuration: o.dur }}>
              <g transform={`rotate(${o.start} 400 400)`}>
                <circle cx={400 + o.r} cy="400" r="9" fill="rgb(255,31,61)" opacity="0.25" />
                <circle cx={400 + o.r} cy="400" r="3.5" fill="#ff5a6e" />
              </g>
            </g>
          ))}
        </motion.svg>
      )}

      {variant === "beams" && (
        <motion.div style={{ y }} className="absolute inset-[-10%_0]">
          {[8, 21, 34, 50, 63, 77, 91].map((left, i) => (
            <span
              key={left}
              className="absolute top-0 h-full w-px bg-gradient-to-b from-transparent via-strong/[0.06] to-transparent"
              style={{ left: `${left}%` }}
            >
              <span
                className="absolute left-1/2 h-40 w-px -translate-x-1/2 animate-beam bg-gradient-to-b from-transparent via-accent to-transparent shadow-[0_0_12px_2px_rgba(255,31,61,0.35)]"
                style={{ animationDelay: `${(i * 1.7) % 6}s`, animationDuration: `${5 + (i % 3) * 1.5}s` }}
              />
            </span>
          ))}
        </motion.div>
      )}

      {variant === "spotlight" && (
        <motion.div
          style={{ rotate }}
          className="absolute left-1/2 top-1/2 aspect-square w-[1500px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_180deg,transparent_0deg,rgba(255,31,61,0.16)_35deg,transparent_80deg,transparent_180deg,rgba(255,31,61,0.1)_215deg,transparent_260deg)] [mask-image:radial-gradient(circle,black_15%,transparent_60%)] light:opacity-50"
        />
      )}
    </div>
  );
}
