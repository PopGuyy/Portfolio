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
