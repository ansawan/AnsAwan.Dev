"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean };
type Pulse = { a: number; b: number; t: number; speed: number };

/** Canvas colours can't come from CSS classes, so each theme has its own set. */
const PALETTES = {
  dark: { red: "255,31,61", cursor: "255,255,255", core: "rgba(255,255,255,0.95)", hub: "#ffd6dc", link: 0.45, glow: 0.9, mid: 0.35 },
  light: { red: "225,6,0", cursor: "17,17,17", core: "rgba(17,17,17,0.95)", hub: "#111111", link: 0.35, glow: 0.3, mid: 0.12 },
};
const palette = () => PALETTES[document.documentElement.dataset.theme === "light" ? "light" : "dark"];
const INTERACTIVE = "a,button,input,select,textarea,label,[role=tab]";

/**
 * Decorative "agent network": glowing nodes (agents) linked by lines (workflows),
 * with data pulses travelling along the links. Nodes drift in a slow orbit, lean
 * toward the cursor, and can be grabbed and thrown with a mouse or pen.
 *
 * Pointer events are read from `areaRef` (the hero section), so the canvas can sit
 * behind the hero text without blocking its links and buttons.
 */
export function AgentNetwork({
  areaRef,
  className = "",
}: {
  areaRef: React.RefObject<HTMLElement | null>;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const area = areaRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !area || !ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let linkDist = 170;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let raf = 0;
    let visible = true;
    let lastPulse = 0;
    const pointer = { x: 0, y: 0, active: false };
    let drag: { i: number; lastX: number; lastY: number; vx: number; vy: number } | null = null;

    // Pre-rendered glow sprite (much cheaper than shadowBlur per node)
    const glow = document.createElement("canvas");
    glow.width = glow.height = 64;
    const g = glow.getContext("2d")!;
    let colors = palette();
    function paintGlow() {
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, `rgba(${colors.red},${colors.glow})`);
      grad.addColorStop(0.35, `rgba(${colors.red},${colors.mid})`);
      grad.addColorStop(1, `rgba(${colors.red},0)`);
      g.clearRect(0, 0, 64, 64);
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
    }
    paintGlow();

    const rand = (min: number, max: number) => min + Math.random() * (max - min);

    function seed() {
      const count = Math.round(Math.min(46, Math.max(16, (w * h) / 26000)));
      nodes = Array.from({ length: count }, () => {
        const hub = Math.random() < 0.16;
        return {
          x: rand(0, w),
          y: rand(0, h),
          vx: rand(-0.18, 0.18),
          vy: rand(-0.18, 0.18),
          r: hub ? rand(3, 4.2) : rand(1.4, 2.4),
          hub,
        };
      });
      pulses = [];
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const prevW = w;
      const prevH = h;
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      linkDist = w < 640 ? 120 : 170;
      if (!nodes.length || !prevW) seed();
      else nodes.forEach((n) => ((n.x *= w / prevW), (n.y *= h / prevH)));
      if (reduce) draw();
    }

    function step(now: number) {
      const cx = w / 2;
      const cy = h / 2;
      const orbit = 0.00035; // radians per frame: a slow, barely-there rotation

      nodes.forEach((n, i) => {
        if (drag && drag.i === i) return;
        // Orbit around the centre
        const dx = n.x - cx;
        const dy = n.y - cy;
        n.x += -dy * orbit;
        n.y += dx * orbit;

        // Lean toward the cursor
        if (pointer.active) {
          const px = pointer.x - n.x;
          const py = pointer.y - n.y;
          const d = Math.hypot(px, py);
          if (d < 220 && d > 1) {
            const f = (1 - d / 220) * 0.012;
            n.vx += (px / d) * f;
            n.vy += (py / d) * f;
          }
        }

        n.x += n.vx;
        n.y += n.vy;
        // Drift back toward a gentle cruising speed
        n.vx *= 0.985;
        n.vy *= 0.985;
        if (Math.abs(n.vx) < 0.05) n.vx += rand(-0.02, 0.02);
        if (Math.abs(n.vy) < 0.05) n.vy += rand(-0.02, 0.02);

        // Soft bounce off the edges
        const m = 20;
        if (n.x < -m) (n.x = -m), (n.vx = Math.abs(n.vx));
        if (n.x > w + m) (n.x = w + m), (n.vx = -Math.abs(n.vx));
        if (n.y < -m) (n.y = -m), (n.vy = Math.abs(n.vy));
        if (n.y > h + m) (n.y = h + m), (n.vy = -Math.abs(n.vy));
      });

      // Spawn a data pulse along a random live link
      if (now - lastPulse > 280) {
        lastPulse = now;
        const a = Math.floor(Math.random() * nodes.length);
        const near = nodes
          .map((n, j) => ({ j, d: Math.hypot(n.x - nodes[a].x, n.y - nodes[a].y) }))
          .filter(({ j, d }) => j !== a && d < linkDist);
        if (near.length && pulses.length < 14) {
          pulses.push({ a, b: near[Math.floor(Math.random() * near.length)].j, t: 0, speed: rand(0.008, 0.018) });
        }
      }
      pulses = pulses.filter((p) => {
        p.t += p.speed;
        const d = Math.hypot(nodes[p.a].x - nodes[p.b].x, nodes[p.a].y - nodes[p.b].y);
        return p.t < 1 && d < linkDist;
      });
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h);

      // Links
      ctx!.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDist) {
            ctx!.strokeStyle = `rgba(${colors.red},${(1 - d / linkDist) * colors.link})`;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      // Cursor links
      if (pointer.active) {
        nodes.forEach((n) => {
          const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (d < 200) {
            ctx!.strokeStyle = `rgba(${colors.cursor},${(1 - d / 200) * 0.22})`;
            ctx!.beginPath();
            ctx!.moveTo(pointer.x, pointer.y);
            ctx!.lineTo(n.x, n.y);
            ctx!.stroke();
          }
        });
      }

      // Pulses
      pulses.forEach((p) => {
        const a = nodes[p.a];
        const b = nodes[p.b];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        ctx!.drawImage(glow, x - 9, y - 9, 18, 18);
        ctx!.fillStyle = colors.core;
        ctx!.beginPath();
        ctx!.arc(x, y, 1.3, 0, Math.PI * 2);
        ctx!.fill();
      });

      // Nodes
      nodes.forEach((n, i) => {
        const s = n.r * (n.hub ? 9 : 6) * (drag?.i === i ? 1.5 : 1);
        ctx!.drawImage(glow, n.x - s / 2, n.y - s / 2, s, s);
        ctx!.fillStyle = n.hub ? colors.hub : `rgba(${colors.red},1)`;
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx!.fill();
      });
    }

    function loop(now: number) {
      step(now);
      draw();
      raf = requestAnimationFrame(loop);
    }
    const start = () => {
      if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Pointer handling on the whole hero area
    const local = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const nodeAt = (x: number, y: number) => {
      let best = -1;
      let bestD = 26;
      nodes.forEach((n, i) => {
        const d = Math.hypot(n.x - x, n.y - y);
        if (d < bestD) (bestD = d), (best = i);
      });
      return best;
    };
    const onMove = (e: PointerEvent) => {
      const { x, y } = local(e);
      pointer.x = x;
      pointer.y = y;
      pointer.active = e.pointerType !== "touch";
      if (drag) {
        const n = nodes[drag.i];
        drag.vx = x - drag.lastX;
        drag.vy = y - drag.lastY;
        drag.lastX = x;
        drag.lastY = y;
        n.x = x;
        n.y = y;
      } else if (e.pointerType !== "touch") {
        const overUi = (e.target as Element).closest?.(INTERACTIVE);
        area.style.cursor = !overUi && nodeAt(x, y) >= 0 ? "grab" : "";
      }
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      if ((e.target as Element).closest?.(INTERACTIVE)) return;
      const { x, y } = local(e);
      const i = nodeAt(x, y);
      if (i < 0) return;
      e.preventDefault(); // no text selection while dragging
      drag = { i, lastX: x, lastY: y, vx: 0, vy: 0 };
      area.style.cursor = "grabbing";
      area.setPointerCapture?.(e.pointerId);
    };
    const onUp = () => {
      if (!drag) return;
      const n = nodes[drag.i];
      // Throw: keep the release velocity, capped
      n.vx = Math.max(-6, Math.min(6, drag.vx));
      n.vy = Math.max(-6, Math.min(6, drag.vy));
      drag = null;
      area.style.cursor = "";
    };
    const onLeave = () => {
      pointer.active = false;
      if (!drag) area.style.cursor = "";
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    if (!reduce) {
      area.addEventListener("pointermove", onMove);
      area.addEventListener("pointerdown", onDown);
      area.addEventListener("pointerup", onUp);
      area.addEventListener("pointercancel", onUp);
      area.addEventListener("pointerleave", onLeave);
    }

    // Repaint in the new colours when the visitor switches theme
    const themeWatch = new MutationObserver(() => {
      colors = palette();
      paintGlow();
      draw();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    resize();
    if (reduce) draw();
    else start();

    return () => {
      stop();
      ro.disconnect();
      themeWatch.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerdown", onDown);
      area.removeEventListener("pointerup", onUp);
      area.removeEventListener("pointercancel", onUp);
      area.removeEventListener("pointerleave", onLeave);
      area.style.cursor = "";
    };
  }, [areaRef, reduce]);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
