"use strict";
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
function readTheme() {
    try {
        const saved = localStorage.getItem("theme");
        return saved === "light" || saved === "dark" ? saved : null;
    }
    catch {
        return null;
    }
}
function saveTheme(theme) {
    try {
        localStorage.setItem("theme", theme);
    }
    catch {
        /* storage unavailable (private mode) */
    }
}
function applyTheme(theme) {
    root.dataset.theme = theme;
    toggle?.setAttribute("aria-pressed", String(theme === "dark"));
    toggle?.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(readTheme() ?? (prefersDark ? "dark" : "light"));
toggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
});
const MIN_LOAD_MS = 900;
const loader = document.getElementById("loader");
const start = performance.now();
function reveal() {
    document.body.classList.add("is-ready");
    setTimeout(() => loader?.remove(), 600);
}
function finish() {
    const remaining = Math.max(0, MIN_LOAD_MS - (performance.now() - start));
    setTimeout(reveal, remaining);
}
if (document.readyState === "complete") {
    finish();
}
else {
    window.addEventListener("load", finish, { once: true });
}
const layer = document.getElementById("window-layer");
const win = layer.querySelector(".window");
const titleEl = document.getElementById("window-title");
const bodyEl = document.getElementById("window-body");
const closeBtn = layer.querySelector('[data-action="close"]');
const maxBtn = layer.querySelector('[data-action="maximize"]');
const dock = document.getElementById("window-dock");
const dockTitle = document.getElementById("window-dock-title");
let lastTrigger = null;
function openWindow(trigger) {
    const template = trigger.dataset.detail ? document.getElementById(`detail-${trigger.dataset.detail}`) : null;
    if (!(template instanceof HTMLTemplateElement))
        return;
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
function closeWindow() {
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
function minimizeWindow() {
    layer.classList.remove("is-open");
    layer.classList.add("is-min");
    document.body.classList.remove("has-window");
    dockTitle.textContent = titleEl.textContent ?? "";
    dock.hidden = false;
    requestAnimationFrame(() => dock.classList.add("is-visible"));
    dock.focus();
}
function restoreWindow() {
    layer.classList.remove("is-min");
    layer.classList.add("is-open");
    dock.hidden = true;
    dock.classList.remove("is-visible");
    document.body.classList.add("has-window");
    closeBtn.focus();
}
function toggleMaximize() {
    const isMax = layer.classList.toggle("is-max");
    maxBtn.setAttribute("aria-label", isMax ? "Restore window" : "Maximize window");
}
layer.addEventListener("click", (event) => {
    const target = event.target;
    if (target === layer) {
        closeWindow();
        return;
    }
    const action = target.closest("[data-action]")?.dataset.action;
    if (action === "close")
        closeWindow();
    else if (action === "minimize")
        minimizeWindow();
    else if (action === "maximize")
        toggleMaximize();
});
layer.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        event.preventDefault();
        closeWindow();
        return;
    }
    if (event.key !== "Tab")
        return;
    const focusable = win.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
    if (focusable.length === 0)
        return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    }
    else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
});
dock.addEventListener("click", restoreWindow);
dock.addEventListener("keydown", (event) => {
    if (event.key === "Escape")
        closeWindow();
});
document.querySelectorAll(".card__open").forEach((button) => {
    button.addEventListener("click", () => openWindow(button));
});
