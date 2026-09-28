"use client";

import { MotionConfig } from "framer-motion";

/** Framer Motion honours the OS "reduce motion" setting across the whole site. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
