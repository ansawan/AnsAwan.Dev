"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Suspense, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { profile, socials } from "@/data/content";
import { ContactForm } from "./ContactForm";
import { Icon } from "./primitives";
import { ease } from "./motion";

/**
 * "Start a Project" pop-up holding the full enquiry form. Rendered into <body>
 * so it isn't trapped by the header's backdrop-filter (which would otherwise
 * become the containing block for `position: fixed`).
 */
export function ProjectModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const returnTo = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // Keep Tab focus inside the dialog
      if (e.key === "Tab" && panel.current) {
        const items = panel.current.querySelectorAll<HTMLElement>("button, input, select, textarea, a[href]");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    // Focus the first field once the panel has animated in
    const t = setTimeout(() => panel.current?.querySelector<HTMLElement>("input")?.focus(), 150);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      returnTo?.focus();
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div aria-hidden onClick={onClose} className="absolute inset-0 bg-black/75 backdrop-blur-sm light:bg-[#111]/55" />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
            className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-[2rem] border border-line bg-ink shadow-[0_0_80px_rgba(255,31,61,0.18)] light:border-2 light:border-strong light:shadow-none sm:rounded-[2rem]"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-ink/95 px-6 py-5 backdrop-blur md:px-10">
              <div>
                <h2 id="project-modal-title" className="font-display text-2xl font-bold tracking-tight text-strong">
                  Start a project
                </h2>
                <p className="mt-1 text-sm text-muted wrap-anywhere">
                  Tell me about your workflow. I&apos;ll reply within 24 hours, or email{" "}
                  <a href={socials.email} className="text-paper underline-offset-4 hover:text-accent hover:underline">
                    {profile.email}
                  </a>
                </p>
                <a
                  href={socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5b] light:text-[#111]"
                >
                  <Icon name="whatsapp" className="size-4" />
                  Prefer to chat? WhatsApp me
                </a>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close form"
                className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-paper transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Icon name="close" className="size-5" />
              </button>
            </div>
            <Suspense>
              <ContactForm idPrefix="modal-" className="!rounded-none !border-0 !bg-transparent light:!shadow-none" />
            </Suspense>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
