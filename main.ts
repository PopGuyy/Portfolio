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

const layer = document.getElementById("window-layer") as HTMLElement;
const win = layer.querySelector(".window") as HTMLElement;
const titleEl = document.getElementById("window-title") as HTMLElement;
const bodyEl = document.getElementById("window-body") as HTMLElement;
const closeBtn = layer.querySelector('[data-action="close"]') as HTMLButtonElement;
const maxBtn = layer.querySelector('[data-action="maximize"]') as HTMLButtonElement;
const dock = document.getElementById("window-dock") as HTMLButtonElement;
const dockTitle = document.getElementById("window-dock-title") as HTMLElement;
let lastTrigger: HTMLElement | null = null;

function openWindow(trigger: HTMLButtonElement): void {
  const template = trigger.dataset.detail ? document.getElementById(`detail-${trigger.dataset.detail}`) : null;
  if (!(template instanceof HTMLTemplateElement)) return;

  const name = trigger.closest(".card")?.querySelector(".card__title")?.textContent ?? "";
  titleEl.textContent = name;
  bodyEl.replaceChildren(template.content.cloneNode(true));
  lastTrigger = trigger;

  dock.hidden = true;
  dock.classList.remove("is-visible");
  layer.classList.remove("is-min", "is-max");
  maxBtn.setAttribute("aria-label", "Maximize window");
  layer.hidden = false;
  document.body.classList.add("has-window");
  requestAnimationFrame(() => layer.classList.add("is-open"));
  closeBtn.focus();
}

function closeWindow(): void {
  layer.classList.remove("is-open", "is-min", "is-max");
  dock.hidden = true;
  dock.classList.remove("is-visible");
  document.body.classList.remove("has-window");
  window.setTimeout(() => {
    if (!layer.classList.contains("is-open")) {
      layer.hidden = true;
      bodyEl.replaceChildren();
    }
  }, 250);
  lastTrigger?.focus();
}

function minimizeWindow(): void {
  layer.classList.remove("is-open");
  layer.classList.add("is-min");
  document.body.classList.remove("has-window");
  dockTitle.textContent = titleEl.textContent ?? "";
  dock.hidden = false;
  requestAnimationFrame(() => dock.classList.add("is-visible"));
  dock.focus();
}

function restoreWindow(): void {
  layer.classList.remove("is-min");
  layer.classList.add("is-open");
  dock.hidden = true;
  dock.classList.remove("is-visible");
  document.body.classList.add("has-window");
  closeBtn.focus();
}

function toggleMaximize(): void {
  const isMax = layer.classList.toggle("is-max");
  maxBtn.setAttribute("aria-label", isMax ? "Restore window" : "Maximize window");
}

layer.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  if (target === layer) {
    closeWindow();
    return;
  }
  const action = target.closest<HTMLElement>("[data-action]")?.dataset.action;
  if (action === "close") closeWindow();
  else if (action === "minimize") minimizeWindow();
  else if (action === "maximize") toggleMaximize();
});

layer.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeWindow();
    return;
  }
  if (event.key !== "Tab") return;
  const focusable = win.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])');
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

dock.addEventListener("click", restoreWindow);
dock.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeWindow();
});

document.querySelectorAll<HTMLButtonElement>(".card__open").forEach((button) => {
  button.addEventListener("click", () => openWindow(button));
});
