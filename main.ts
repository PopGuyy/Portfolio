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

type Win = {
  key: string;
  el: HTMLElement;
  pill: HTMLButtonElement;
  trigger: HTMLElement;
  x: number;
  y: number;
};

const windowLayer = document.getElementById("window-layer") as HTMLElement;
const dockEl = document.getElementById("window-dock") as HTMLElement;
const windowTemplate = document.getElementById("window-template") as HTMLTemplateElement;
const openWindows = new Map<string, Win>();
let zTop = 20;

function clampPosition(x: number, y: number, width: number): [number, number] {
  const maxX = Math.max(0, window.innerWidth - 80);
  const maxY = Math.max(0, window.innerHeight - 56);
  return [Math.min(Math.max(x, 80 - width), maxX), Math.min(Math.max(y, 0), maxY)];
}

function place(win: Win, x: number, y: number): void {
  win.x = x;
  win.y = y;
  win.el.style.left = `${x}px`;
  win.el.style.top = `${y}px`;
}

function raise(win: Win): void {
  win.el.style.zIndex = String(++zTop);
}

function focusWindow(win: Win): void {
  (win.el.querySelector('[data-action="close"]') as HTMLElement).focus();
}

function openWindow(trigger: HTMLButtonElement): void {
  const key = trigger.dataset.detail;
  if (!key) return;

  const existing = openWindows.get(key);
  if (existing) {
    restoreWindow(existing);
    raise(existing);
    focusWindow(existing);
    return;
  }

  const detail = document.getElementById(`detail-${key}`);
  if (!(detail instanceof HTMLTemplateElement)) return;

  const el = windowTemplate.content.cloneNode(true) as DocumentFragment;
  const winEl = el.querySelector(".window") as HTMLElement;
  const titleEl = winEl.querySelector(".window__title") as HTMLElement;
  const bodyEl = winEl.querySelector(".window__body") as HTMLElement;
  const title = trigger.closest(".card")?.querySelector(".card__title")?.textContent ?? "";

  titleEl.textContent = title;
  bodyEl.replaceChildren(detail.content.cloneNode(true));
  winEl.setAttribute("aria-label", title);

  const pill = document.createElement("button");
  pill.type = "button";
  pill.className = "window-pill";
  pill.hidden = true;
  const dot = document.createElement("span");
  dot.className = "window-pill__dot";
  dot.setAttribute("aria-hidden", "true");
  const pillLabel = document.createElement("span");
  pillLabel.textContent = title;
  pill.append(dot, pillLabel);

  const win: Win = { key, el: winEl, pill, trigger, x: 0, y: 0 };
  windowLayer.append(winEl);
  dockEl.append(pill);

  const offset = openWindows.size * 28;
  const [x, y] = clampPosition(
    (window.innerWidth - winEl.offsetWidth) / 2 + offset,
    (window.innerHeight - winEl.offsetHeight) / 2 + offset,
    winEl.offsetWidth,
  );
  place(win, x, y);
  openWindows.set(key, win);
  raise(win);

  winEl.addEventListener("pointerdown", () => raise(win));
  winEl.addEventListener("click", (event) => {
    const action = (event.target as HTMLElement).closest<HTMLElement>("[data-action]")?.dataset.action;
    if (action === "close") closeWindow(win);
    else if (action === "minimize") minimizeWindow(win);
    else if (action === "maximize") toggleMaximize(win);
  });
  winEl.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeWindow(win);
  });
  pill.addEventListener("click", () => restoreWindow(win));
  initDrag(win);

  requestAnimationFrame(() => winEl.classList.add("is-open"));
  focusWindow(win);
}

function closeWindow(win: Win): void {
  openWindows.delete(win.key);
  win.el.classList.remove("is-open");
  win.pill.remove();
  window.setTimeout(() => win.el.remove(), 250);
  win.trigger.focus();
}

function minimizeWindow(win: Win): void {
  win.el.classList.remove("is-open");
  win.el.classList.add("is-min");
  win.pill.hidden = false;
  requestAnimationFrame(() => win.pill.classList.add("is-visible"));
}

function restoreWindow(win: Win): void {
  if (win.el.classList.contains("is-min")) {
    win.el.classList.remove("is-min");
    win.el.classList.add("is-open");
  }
  win.pill.classList.remove("is-visible");
  win.pill.hidden = true;
}

function toggleMaximize(win: Win): void {
  const maxBtn = win.el.querySelector('[data-action="maximize"]') as HTMLButtonElement;
  const isMax = win.el.classList.toggle("is-max");
  if (isMax) {
    win.el.style.left = "0px";
    win.el.style.top = "0px";
    win.el.style.width = "100%";
    win.el.style.height = "100%";
  } else {
    win.el.style.width = "";
    win.el.style.height = "";
    place(win, win.x, win.y);
  }
  maxBtn.setAttribute("aria-label", isMax ? "Restore window" : "Maximize window");
}

function initDrag(win: Win): void {
  const bar = win.el.querySelector(".window__bar") as HTMLElement;
  bar.addEventListener("pointerdown", (event) => {
    if (win.el.classList.contains("is-max")) return;
    if ((event.target as HTMLElement).closest("button")) return;
    event.preventDefault();
    bar.setPointerCapture(event.pointerId);
    const offsetX = event.clientX - win.x;
    const offsetY = event.clientY - win.y;

    const move = (e: PointerEvent): void => {
      const [x, y] = clampPosition(e.clientX - offsetX, e.clientY - offsetY, win.el.offsetWidth);
      place(win, x, y);
    };
    const end = (): void => {
      bar.removeEventListener("pointermove", move);
      bar.removeEventListener("pointerup", end);
      bar.removeEventListener("pointercancel", end);
    };
    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", end);
  });
}

document.querySelectorAll<HTMLButtonElement>(".card__open").forEach((button) => {
  button.addEventListener("click", () => openWindow(button));
});
