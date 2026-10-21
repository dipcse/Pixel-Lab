import { useCallback, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "pixel-lab-theme";
const listeners = new Set<() => void>();

const read = (): Theme =>
  typeof document !== "undefined" &&
  document.documentElement.classList.contains("dark")
    ? "dark"
    : "light";

function apply(theme: Theme, persist: boolean) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage unavailable (private mode) — theme still applies for the session */
    }
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);

  // Follow the OS setting until the user picks a theme explicitly.
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystem = (e: MediaQueryListEvent) => {
    let stored: string | null = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch { /* ignore */ }
    if (stored !== "light" && stored !== "dark") {
      apply(e.matches ? "dark" : "light", false);
    }
  };
  mq.addEventListener("change", onSystem);

  return () => {
    listeners.delete(cb);
    mq.removeEventListener("change", onSystem);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore<Theme>(subscribe, read, () => "light");
  const setTheme = useCallback((t: Theme) => apply(t, true), []);
  const toggle = useCallback(() => apply(read() === "dark" ? "light" : "dark", true), []);
  return { theme, setTheme, toggle };
}
