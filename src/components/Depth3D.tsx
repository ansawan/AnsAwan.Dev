"use client";

import { useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 2);

/**
 * Site-wide 3D scroll transitions. Every top-level block of the page tilts up
 * from below in perspective as it enters the viewport, then tips back and
 * recedes as it scrolls away, so moving between sections feels like moving
 * through 3D space. Settled sections get no transform at all (no extra GPU
 * layers, no effect on sticky elements). Disabled for reduced motion.
 */
export function Depth3D() {
  const reduce = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    let touched = new Set<HTMLElement>();

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const small = window.innerWidth < 768;
      const enterDeg = small ? 7 : 12;
      const leaveDeg = small ? 5 : 9;
      const enterZone = vh * 0.7;
      const leaveZone = vh * 0.5;
      const blocks = document.querySelectorAll<HTMLElement>("main > div > *");
      const next = new Set<HTMLElement>();

      blocks.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) return; // off-screen: leave untouched
        const t = clamp((vh - r.top) / enterZone); // 0 → 1 as the top rises into view
        const leave = clamp((leaveZone - r.bottom) / leaveZone); // 0 → 1 as the bottom scrolls away
        if (t >= 1 && leave <= 0) return; // settled
        const enter = easeOut(t);

        const rot = (1 - enter) * enterDeg - leave * leaveDeg;
        const scale = 1 - (1 - enter) * 0.08 - leave * 0.06;
        const opacity = 1 - (1 - enter) * 0.55 - leave * 0.5;
        el.style.transformOrigin = leave > 0 ? "50% 100%" : "50% 0%";
        el.style.transform = `perspective(1400px) rotateX(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.willChange = "transform, opacity";
        next.add(el);
      });

      // Reset anything that has settled or left the viewport
      touched.forEach((el) => {
        if (!next.has(el)) {
          el.style.transform = "";
          el.style.opacity = "";
          el.style.willChange = "";
          el.style.transformOrigin = "";
        }
      });
      touched = next;
    };

    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    request();
    // Re-run shortly after navigation, once the new page's blocks are in place
    const t = setTimeout(request, 60);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      touched.forEach((el) => {
        el.style.transform = "";
        el.style.opacity = "";
        el.style.willChange = "";
        el.style.transformOrigin = "";
      });
    };
  }, [reduce, pathname]);

  return null;
}
