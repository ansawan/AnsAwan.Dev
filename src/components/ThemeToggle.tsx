"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";
import { applyTheme, readStoredTheme, THEME_KEY, type Theme } from "@/lib/theme";
import { Icon } from "./primitives";

const currentTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/** <html data-theme> is the source of truth, so every toggle instance stays in sync. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

let switchTimer: ReturnType<typeof setTimeout>;

/** Fetches lazy light-mode photos first (waiting 800ms at most), so none pops in late. */
async function loadThemePhotos() {
  const photos = [...document.querySelectorAll<HTMLImageElement>("img[data-theme-photo]")];
  if (!photos.length) return;
  const loaded = Promise.all(
    photos.map((img) => {
      img.loading = "eager";
      return img.decode().catch(() => {});
    }),
  );
  await Promise.race([loaded, new Promise((resolve) => setTimeout(resolve, 800))]);
}

async function switchTo(theme: Theme) {
  if (theme === "light") await loadThemePhotos();
  const root = document.documentElement;
  root.classList.add("theme-switching");
  applyTheme(theme);
  clearTimeout(switchTimer);
  switchTimer = setTimeout(() => root.classList.remove("theme-switching"), 250);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}

/** Sun/moon button. Shows the theme you would switch to. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, currentTheme, () => "dark" as Theme);
  const pathname = usePathname();

  // React's dev remount can drop the attribute the <head> script set
  useLayoutEffect(() => applyTheme(readStoredTheme()), []);

  // Navigation re-renders the default meta tags, so set them again
  useEffect(() => applyTheme(currentTheme()), [pathname]);

  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={() => switchTo(theme === "dark" ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={`size-10 shrink-0 place-items-center rounded-full border border-line text-paper transition-colors hover:border-accent/60 hover:text-accent light:border-strong light:bg-surface ${className}`}
    >
      {/* CSS picks the icon, so it is right before React loads */}
      <Icon name="sun" className="size-[18px] light:hidden" />
      <Icon name="moon" className="hidden size-[18px] light:block" />
    </button>
  );
}
