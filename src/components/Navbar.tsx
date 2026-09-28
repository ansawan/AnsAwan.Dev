"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { navLinks, profile, site } from "@/data/content";
import { ButtonLink, Icon } from "./primitives";
import { ProjectModal } from "./ProjectModal";

const startCls =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-accent-deep px-5 py-2.5 font-display text-sm font-semibold tracking-tight text-white transition-all duration-300 hover:shadow-[0_0_32px_0_rgba(255,31,61,0.45)]";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export function Navbar() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const closeForm = useCallback(() => setFormOpen(false), []);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line/70 bg-ink/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-18">
        <Link href="/" className="group flex items-center gap-2.5" aria-label={`${profile.name}, home`}>
          <span className="grid size-9 place-items-center rounded-lg border border-line bg-surface font-display text-sm font-bold tracking-tighter transition-colors group-hover:border-accent/60">
            <span>
              A<span className="text-accent">A</span>
            </span>
          </span>
          <span className="font-display text-base font-semibold tracking-tight">
            {profile.name}
            <span className="text-accent">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative block rounded-full px-3.5 py-2 text-sm transition-colors ${
                    active ? "text-white" : "text-muted hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-accent/40 bg-accent/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden lg:block">
            <ButtonLink href={site.bookingUrl} variant="ghost" icon={null} className="!px-5 !py-2.5">
              Book a Call
            </ButtonLink>
          </span>
          <button
            type="button"
            onClick={() => setFormOpen(true)}
            aria-haspopup="dialog"
            className={`${startCls} hidden sm:inline-flex`}
          >
            Start a Project
            <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full border border-line text-paper md:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </nav>

      {/* Reading progress */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-[-1px] h-0.5 origin-left bg-gradient-to-r from-accent-deep via-accent to-accent shadow-[0_0_10px_rgba(255,31,61,0.7)]"
      />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden md:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 pb-6 pt-2">
              {navLinks.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between rounded-lg px-3 py-3 font-display text-lg hover:bg-white/5 ${
                        active ? "text-accent" : "text-paper"
                      }`}
                    >
                      {link.label}
                      {active && <span aria-hidden className="size-1.5 rounded-full bg-accent" />}
                    </Link>
                  </li>
                );
              })}
              <li className="mt-3 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setFormOpen(true);
                  }}
                  aria-haspopup="dialog"
                  className={`${startCls} w-full`}
                >
                  Start a Project
                  <Icon name="arrow" className="size-4" />
                </button>
                <ButtonLink href={site.bookingUrl} variant="ghost" icon={null} className="w-full">
                  Book a Call
                </ButtonLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <ProjectModal open={formOpen} onClose={closeForm} />
    </motion.header>
  );
}
