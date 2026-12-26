export type Theme = "dark" | "light";

export const THEME_KEY = "theme";

/** Browser UI colour per theme. Dark matches `viewport.themeColor` in the layout. */
const themeColors: Record<Theme, string> = { dark: "#0c0b0b", light: "#fbf8f5" };

export function readStoredTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

/** Dark is the default, so it is expressed by having no data-theme attribute. */
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[theme]);
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", theme);
}

/**
 * Runs in <head> before the first paint so light-mode visitors never see a dark
 * flash. The meta tags may not be parsed yet, so they are updated again once
 * the document is ready.
 */
export const themeScript = `(function(){try{if(localStorage.getItem("${THEME_KEY}")!=="light")return;var d=document;d.documentElement.setAttribute("data-theme","light");var m=function(){var a=d.querySelector('meta[name="theme-color"]'),b=d.querySelector('meta[name="color-scheme"]');if(a)a.setAttribute("content","${themeColors.light}");if(b)b.setAttribute("content","light")};m();d.addEventListener("DOMContentLoaded",m)}catch(e){}})()`;
