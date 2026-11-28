type Theme = "light" | "dark";

const root = document.documentElement;
const toggle = document.getElementById("theme-toggle") as HTMLButtonElement | null;

function readTheme(): Theme | null {
  try {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* storage unavailable (private mode) */
  }
}

function applyTheme(theme: Theme): void {
  root.dataset.theme = theme;
  toggle?.setAttribute("aria-pressed", String(theme === "dark"));
  toggle?.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(readTheme() ?? (prefersDark ? "dark" : "light"));

toggle?.addEventListener("click", () => {
  const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  saveTheme(next);
});

const MIN_LOAD_MS = 900;

const loader = document.getElementById("loader");
const start = performance.now();

function reveal(): void {
  document.body.classList.add("is-ready");
  setTimeout(() => loader?.remove(), 600);
}

function finish(): void {
  const remaining = Math.max(0, MIN_LOAD_MS - (performance.now() - start));
  setTimeout(reveal, remaining);
}

if (document.readyState === "complete") {
  finish();
} else {
  window.addEventListener("load", finish, { once: true });
}
