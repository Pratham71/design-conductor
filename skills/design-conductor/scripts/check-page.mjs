#!/usr/bin/env node
// design-conductor check-page
// Opens a page in headless Chrome and measures the finish checks a script can measure:
// page weight (first view and a full pass), phone tap targets, sideways overflow,
// reduced-motion handling, keyboard focus, console errors, and a screenshot per width.
// No dependencies: it talks to Chrome over the DevTools protocol. Needs Node 22 or newer.
//
//   node scripts/check-page.mjs <url>
//   node scripts/check-page.mjs <url> --widths 390,768,1440 --out ./shots
//   node scripts/check-page.mjs <url> --json
//
// It only reads the page. It writes screenshots to --out (default: .design-conductor/shots).

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join, resolve } from "node:path";

const argv = process.argv.slice(2);
const url = argv.find((a) => !a.startsWith("--") && /^(https?|file):/.test(a));
const opt = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};
const asJson = argv.includes("--json");
const widths = opt("widths", "1440,390").split(",").map(Number).filter(Boolean);
const outDir = resolve(opt("out", join(".design-conductor", "shots")));
const TAB_PRESSES = Number(opt("tabs", "25"));

if (!url) {
  console.error("Usage: node check-page.mjs <url> [--widths 1440,390] [--out dir] [--tabs 25] [--json]");
  process.exit(2);
}
if (typeof WebSocket === "undefined") {
  console.error("check-page needs Node 22 or newer (it uses the built-in WebSocket).");
  process.exit(2);
}

// ---------- find and start Chrome ----------

function findChrome() {
  const fixed = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  ].filter(Boolean);
  for (const p of fixed) if (existsSync(p)) return p;
  for (const name of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome", "msedge"]) {
    for (const dir of (process.env.PATH ?? "").split(delimiter)) {
      for (const ext of process.platform === "win32" ? [".exe", ""] : [""]) {
        const full = join(dir, name + ext);
        if (dir && existsSync(full)) return full;
      }
    }
  }
  return null;
}

const chromePath = findChrome();
if (!chromePath) {
  console.error("No Chrome, Chromium or Edge found. Set CHROME_PATH to the browser's executable.");
  process.exit(2);
}

const profile = mkdtempSync(join(tmpdir(), "dc-check-"));
const chrome = spawn(chromePath, [
  "--headless=new",
  "--remote-debugging-port=0",
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--no-default-browser-check",
  "--hide-scrollbars",
  "--mute-audio",
  "about:blank",
], { stdio: ["ignore", "ignore", "pipe"] });

const wsUrl = await new Promise((ok, fail) => {
  let buffer = "";
  const timer = setTimeout(() => fail(new Error("Chrome did not start within 20 seconds")), 20000);
  chrome.stderr.on("data", (chunk) => {
    buffer += chunk;
    const m = buffer.match(/DevTools listening on (ws:\/\/\S+)/);
    if (m) { clearTimeout(timer); ok(m[1]); }
  });
  chrome.on("exit", () => fail(new Error("Chrome exited before it was ready")));
});

// ---------- a very small DevTools client ----------

const ws = new WebSocket(wsUrl);
await new Promise((ok, fail) => { ws.onopen = ok; ws.onerror = () => fail(new Error("Could not connect to Chrome")); });
let nextId = 0;
const pending = new Map();
const listeners = new Set();
ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const { ok, fail } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? fail(new Error(msg.error.message)) : ok(msg.result);
  } else if (msg.method) {
    for (const fn of listeners) fn(msg);
  }
};
const send = (method, params = {}, sessionId) =>
  new Promise((ok, fail) => {
    const id = ++nextId;
    pending.set(id, { ok, fail });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function cleanup() {
  try { await Promise.race([send("Browser.close"), sleep(1500)]); } catch {}
  try { ws.close(); } catch {}
  try { chrome.kill(); } catch {}
  await sleep(300);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}

// ---------- the checks that run inside the page ----------

const PAGE_FACTS = `(() => {
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" && Number(s.opacity) > 0.05;
  };
  const label = (el) => {
    const text = (el.getAttribute("aria-label") || el.innerText || el.value || el.getAttribute("title") || "").trim().replace(/\\s+/g, " ").slice(0, 40);
    return el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (text ? ' "' + text + '"' : "");
  };
  const targets = [...document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=link], [role=tab], summary')]
    .filter(visible)
    .filter((el) => {
      // A link inside a sentence is exempt from the target-size rule.
      if (el.tagName !== "A") return true;
      const own = (el.innerText || "").trim().length;
      const parent = (el.parentElement?.innerText || "").trim().length;
      return getComputedStyle(el).display !== "inline" || parent - own < 20;
    })
    .map((el) => { const r = el.getBoundingClientRect(); return { label: label(el), w: Math.round(r.width), h: Math.round(r.height) }; });
  const small = targets.filter((t) => Math.min(t.w, t.h) < 44);
  let reducedMotionRules = 0, unreadableSheets = 0;
  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = sheet.cssRules; } catch { unreadableSheets++; continue; }
    const walk = (list) => { for (const rule of list) {
      if (rule.media && /prefers-reduced-motion/.test(rule.conditionText || rule.media.mediaText || "")) reducedMotionRules++;
      if (rule.cssRules) walk(rule.cssRules);
    } };
    walk(rules);
  }
  const imgs = [...document.images].filter(visible);
  return {
    title: document.title,
    lang: document.documentElement.lang || null,
    description: document.querySelector('meta[name=description]')?.content?.length || 0,
    h1: document.querySelectorAll("h1").length,
    imagesWithoutAlt: imgs.filter((i) => !i.hasAttribute("alt")).length,
    images: imgs.length,
    scrollWidth: document.documentElement.scrollWidth,
    pageHeight: document.documentElement.scrollHeight,
    targets: targets.length,
    smallTargets: small.length,
    tinyTargets: small.filter((t) => Math.min(t.w, t.h) < 24).length,
    smallTargetSamples: small.sort((a, b) => Math.min(a.w, a.h) - Math.min(b.w, b.h)).slice(0, 8),
    reducedMotionRules, unreadableSheets,
    canvases: document.querySelectorAll("canvas").length,
    runningAnimations: document.getAnimations().filter((a) => a.playState === "running").length,
  };
})()`;

const FOCUS_FACT = `(() => {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return { where: "body" };
  const s = getComputedStyle(el);
  const text = (el.getAttribute("aria-label") || el.innerText || el.value || "").trim().replace(/\\s+/g, " ").slice(0, 30);
  const outlined = s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0;
  return { where: el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (text ? ' "' + text + '"' : ""), indicator: outlined || s.boxShadow !== "none" };
})()`;

// ---------- one pass at one width ----------

async function pass(width) {
  const phone = width < 768;
  const height = phone ? 844 : 900;
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const S = (method, params) => send(method, params, sessionId);

  const requests = new Map();
  const errors = [];
  let lastActivity = Date.now();
  let loaded = false;
  const onEvent = (msg) => {
    if (msg.sessionId !== sessionId) return;
    const p = msg.params;
    if (msg.method === "Network.requestWillBeSent") { requests.set(p.requestId, { url: p.request.url, bytes: 0 }); lastActivity = Date.now(); }
    if (msg.method === "Network.loadingFinished") { const r = requests.get(p.requestId); if (r) r.bytes = p.encodedDataLength; lastActivity = Date.now(); }
    if (msg.method === "Page.loadEventFired") loaded = true;
    if (msg.method === "Runtime.exceptionThrown") errors.push(p.exceptionDetails?.exception?.description?.split("\n")[0] ?? p.exceptionDetails?.text ?? "exception");
    if (msg.method === "Log.entryAdded" && p.entry.level === "error") errors.push(p.entry.text);
  };
  listeners.add(onEvent);

  await S("Page.enable"); await S("Runtime.enable"); await S("Log.enable"); await S("Network.enable");
  await S("Network.setCacheDisabled", { cacheDisabled: true });
  await S("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: phone });
  if (phone) await S("Emulation.setTouchEmulationEnabled", { enabled: true });

  const settle = async (quietMs, maxMs) => {
    const start = Date.now();
    while (Date.now() - start < maxMs) {
      if (Date.now() - lastActivity > quietMs) return;
      await sleep(150);
    }
  };
  const evaluate = async (expression) => (await S("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result?.value;
  const weight = () => {
    const all = [...requests.values()].filter((r) => !r.url.startsWith("data:"));
    return { bytes: all.reduce((sum, r) => sum + r.bytes, 0), requests: all.length };
  };

  await S("Page.navigate", { url });
  const t0 = Date.now();
  while (!loaded && Date.now() - t0 < 30000) await sleep(100);
  await settle(1200, 10000);

  const firstView = weight();
  const facts = await evaluate(PAGE_FACTS);
  // Phone emulation zooms out to fit wide content, so compare against the width that was asked for.
  facts.overflowX = Math.max(0, facts.scrollWidth - width);

  mkdirSync(outDir, { recursive: true });
  const shot = join(outDir, `${width}.png`);
  const { data } = await S("Page.captureScreenshot", { format: "png" });
  writeFileSync(shot, Buffer.from(data, "base64"));

  // Keyboard: press Tab and see where focus goes.
  const focus = { stops: [], body: 0, noIndicator: [] };
  for (let i = 0; i < TAB_PRESSES; i++) {
    await S("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    await S("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    await sleep(40);
    const f = await evaluate(FOCUS_FACT);
    if (!f || f.where === "body") { focus.body++; continue; }
    if (!focus.stops.includes(f.where)) focus.stops.push(f.where);
    if (!f.indicator && !focus.noIndicator.includes(f.where)) focus.noIndicator.push(f.where);
  }

  // Reduced motion: ask for it, reload, and count what still moves.
  await S("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  loaded = false;
  await S("Page.reload");
  const t1 = Date.now();
  while (!loaded && Date.now() - t1 < 30000) await sleep(100);
  await settle(1000, 6000);
  await sleep(600);
  const reduced = await evaluate(`({ running: document.getAnimations().filter((a) => a.playState === "running").length, matches: matchMedia("(prefers-reduced-motion: reduce)").matches })`);
  await S("Emulation.setEmulatedMedia", { features: [] });

  // Full pass: reload fresh, then scroll to the bottom so lazy content loads.
  requests.clear();
  loaded = false;
  await S("Page.reload");
  const t2 = Date.now();
  while (!loaded && Date.now() - t2 < 30000) await sleep(100);
  await settle(1000, 8000);
  for (let step = 0; step < 60; step++) {
    const done = await evaluate(`(() => { window.scrollBy(0, innerHeight); return scrollY + innerHeight >= document.documentElement.scrollHeight - 2; })()`);
    await sleep(250);
    if (done) break;
  }
  await settle(1500, 15000);
  const fullPass = weight();
  const largest = [...requests.values()].sort((a, b) => b.bytes - a.bytes).slice(0, 5)
    .map((r) => ({ file: decodeURIComponent(r.url.split("?")[0].split("/").pop() || "(the page itself)").slice(0, 60), bytes: r.bytes }));

  listeners.delete(onEvent);
  await send("Target.closeTarget", { targetId });
  return { width, phone, screenshot: shot, firstView, fullPass, largest, facts, focus, reduced, errors: [...new Set(errors)].slice(0, 10) };
}

// ---------- run and report ----------

const mb = (bytes) => (bytes / 1048576).toFixed(bytes < 104858 ? 2 : 1);
let results;
try {
  results = [];
  for (const w of widths) results.push(await pass(w));
} catch (error) {
  await cleanup();
  console.error(`check-page failed: ${error.message}`);
  process.exit(1);
}
await cleanup();

const desktop = results.find((r) => !r.phone) ?? results[0];
const phone = results.find((r) => r.phone);
const heaviest = results.reduce((a, b) => (b.fullPass.bytes > a.fullPass.bytes ? b : a));

const verdicts = {};
if (phone) {
  const problems = [];
  if (phone.facts.overflowX > 1) problems.push(`page is ${phone.facts.overflowX}px wider than the screen`);
  if (phone.facts.smallTargets) problems.push(`${phone.facts.smallTargets} of ${phone.facts.targets} tap targets under 44px`);
  verdicts.phone = problems.length ? `fail (${problems.join("; ")})` : "pass";
} else {
  verdicts.phone = "not run (no width under 768 was checked)";
}
verdicts.weight = `${mb(heaviest.firstView.bytes)} MB first view, ${mb(heaviest.fullPass.bytes)} MB full pass`;
const moving = Math.max(...results.map((r) => r.reduced?.running ?? 0));
const rules = Math.max(...results.map((r) => r.facts.reducedMotionRules));
verdicts.reducedMotion = moving > 0
  ? `fail (${moving} animations still running with reduced motion on)`
  : rules > 0 ? "pass" : (desktop.facts.runningAnimations > 0 || desktop.facts.canvases > 0)
    ? "check by hand (no reduced-motion CSS rule found; script-driven motion cannot be measured here)"
    : "pass (nothing animates)";
const f = desktop.focus;
verdicts.focus = f.stops.length === 0
  ? "fail (Tab never reached a control)"
  : f.noIndicator.length ? `check by hand (${f.noIndicator.length} of ${f.stops.length} stops show no outline or shadow when focused)`
  : `pass (${f.stops.length} stops reached, each with a visible indicator)`;

const report = { url, checked: new Date().toISOString(), verdicts, results };

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  const out = [];
  out.push(`check-page  ${url}`, "");
  out.push(`Finish checks (the measurable ones):`);
  out.push(`  focus ${verdicts.focus} | reduced motion ${verdicts.reducedMotion} | phone ${verdicts.phone} | weight ${verdicts.weight}`, "");
  for (const r of results) {
    out.push(`${r.width}px${r.phone ? " (phone)" : ""}`);
    out.push(`  weight         ${mb(r.firstView.bytes)} MB in ${r.firstView.requests} requests at first view; ${mb(r.fullPass.bytes)} MB in ${r.fullPass.requests} after scrolling to the bottom`);
    out.push(`  largest files  ${r.largest.filter((l) => l.bytes > 0).map((l) => `${l.file} ${mb(l.bytes)} MB`).join(", ") || "none measured"}`);
    out.push(`  layout         ${r.facts.overflowX > 1 ? `${r.facts.overflowX}px wider than the screen` : "no sideways overflow"}; page is ${r.facts.pageHeight}px tall`);
    if (r.phone) {
      out.push(`  tap targets    ${r.facts.smallTargets} of ${r.facts.targets} under 44px, ${r.facts.tinyTargets} under 24px`);
      for (const t of r.facts.smallTargetSamples) out.push(`                 ${t.w}x${t.h}  ${t.label}`);
    }
    out.push(`  motion         ${r.facts.runningAnimations} animations running, ${r.facts.canvases} canvas; ${r.facts.reducedMotionRules} reduced-motion CSS rules; ${r.reduced?.running ?? "?"} still running with reduced motion on`);
    out.push(`  keyboard       ${r.focus.stops.length} different stops in ${TAB_PRESSES} Tab presses, ${r.focus.body} landed on the page body`);
    if (r.focus.noIndicator.length) out.push(`                 no outline or shadow on: ${r.focus.noIndicator.slice(0, 5).join(", ")}`);
    out.push(`  page           title ${r.facts.title ? "yes" : "MISSING"}, lang ${r.facts.lang ?? "MISSING"}, description ${r.facts.description ? "yes" : "MISSING"}, ${r.facts.h1} h1, ${r.facts.imagesWithoutAlt} of ${r.facts.images} images without alt`);
    out.push(`  console        ${r.errors.length ? r.errors.length + " errors: " + r.errors.slice(0, 3).join(" | ").slice(0, 300) : "no errors"}`);
    out.push(`  screenshot     ${r.screenshot}`, "");
  }
  out.push("Not measured here: contrast of text over imagery, empty space, the fresh-session check, media licences, and anything a person has to hear or feel.");
  out.push("The focus and reduced-motion results are heuristics. Read a 'check by hand' as exactly that.");
  console.log(out.join("\n"));
}
