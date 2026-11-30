import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const js = fs.readFileSync(path.join(root, "main.js"), "utf8");

let failures = 0;
const ok = (cond, msg) => {
  if (cond) {
    console.log("ok:", msg);
  } else {
    failures += 1;
    console.error("FAIL:", msg);
  }
};

const dom = new JSDOM(html, { url: "https://example.com/", runScripts: "outside-only", pretendToBeVisual: true });
const { window } = dom;
window.matchMedia = () => ({ matches: false });
window.eval(js);

const d = window.document;
const layer = d.getElementById("window-layer");
const dock = d.getElementById("window-dock");
const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
const raf = () => new Promise((resolve) => window.requestAnimationFrame(() => resolve()));
const wins = () => [...layer.querySelectorAll(".window")];

const open = async (key) => {
  d.querySelector(`[data-detail="${key}"]`).click();
  await raf();
  await raf();
};

ok(wins().length === 0, "starts with no windows");

await open("about");
ok(wins().length === 1 && wins()[0].classList.contains("is-open"), "opens about window");
ok(wins()[0].getAttribute("aria-label") === "About", "window titled from card");
ok(window.location.hash === "#about", "open writes the hash");

await open("projects");
ok(wins().length === 2, "opens a second window alongside the first");
ok(window.location.hash === "#projects", "second open updates the hash");

const aboutBefore = wins()[0].style.zIndex;
await open("about");
ok(wins().length === 2, "reopening a section does not duplicate it");
ok(Number(wins()[0].style.zIndex) > Number(aboutBefore), "reopened window comes to front");

const projWin = wins()[1];
projWin.querySelector('[data-action="minimize"]').click();
await raf();
ok(projWin.classList.contains("is-min"), "minimize hides the window");
const pill = [...dock.querySelectorAll(".window-pill")].find((p) => !p.hidden);
ok(!!pill, "minimized window appears in the dock");
pill.click();
ok(!projWin.classList.contains("is-min"), "dock pill restores the window");

const aboutWin = wins()[0];
aboutWin.querySelector('[data-action="maximize"]').click();
ok(aboutWin.classList.contains("is-max") && aboutWin.style.width === "100%", "maximize fills the viewport");
aboutWin.querySelector('[data-action="maximize"]').click();
ok(!aboutWin.classList.contains("is-max") && aboutWin.style.width === "", "maximize toggles back");

wins()[1].querySelector('[data-action="close"]').click();
await wait(400);
ok(wins().length === 1, "closing one window leaves the other");

window.history.replaceState(null, "", "/");
window.dispatchEvent(new window.PopStateEvent("popstate"));
await wait(400);
ok(wins().length === 0, "popstate with no hash closes all windows");

window.location.hash = "#social";
window.dispatchEvent(new window.PopStateEvent("popstate"));
await raf();
await raf();
ok(wins().some((w) => w.getAttribute("aria-label") === "Social"), "popstate opens the hashed section");

wins()[0].dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
await wait(400);
ok(wins().length === 0, "escape closes the focused window");

if (failures > 0) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log("\nall checks passed");
