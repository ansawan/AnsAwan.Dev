"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { projectCategories, projects } from "@/data/content";
import { ProjectCard } from "./ProjectCard";
import { ease } from "./motion";

type Filter = (typeof projectCategories)[number]["id"];

const isFilter = (v: string | null): v is Filter => projectCategories.some((c) => c.id === v);

/** Filter bar + animated project grid. The active filter is mirrored to ?category= for shareable links. */
export function ProjectsExplorer() {
  const [filter, setFilter] = useState<Filter>("all");

  // Restore the filter from the URL on first load
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("category");
    if (isFilter(fromUrl)) setFilter(fromUrl);
  }, []);

  const choose = (id: Filter) => {
    setFilter(id);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", id);
    window.history.replaceState(null, "", url);
  };

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const count = (id: Filter) => (id === "all" ? projects.length : projects.filter((p) => p.category === id).length);
  const activeLabel = projectCategories.find((c) => c.id === filter)!.label;

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
        {projectCategories.map((c) => {
          const on = c.id === filter;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => choose(c.id)}
              className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2.5 font-display text-sm font-semibold transition-colors ${
                on ? "border-accent-deep text-white" : "border-line bg-surface text-muted hover:border-accent/50 hover:text-strong light:text-paper"
              }`}
            >
              {on && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-accent-deep"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{c.label}</span>
              <span className={`relative text-xs tabular-nums ${on ? "text-white/80 light:text-white" : "text-muted/70 light:text-faint"}`}>{count(c.id)}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mb-6 text-sm text-muted">
        Showing <span className="text-paper">{visible.length}</span>{" "}
        {filter === "all" ? "projects" : `${activeLabel} projects`}
      </p>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease }}
              className="flex"
            >
              <ProjectCard project={p} index={projects.indexOf(p)} animate={false} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
