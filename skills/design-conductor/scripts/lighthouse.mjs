#!/usr/bin/env node
// design-conductor lighthouse
// Runs Lighthouse on the phone profile (its default) and prints the scores the finish checks ask for.
// Lighthouse is fetched through npx the first time, which takes a minute and needs a network connection.
//
//   node scripts/lighthouse.mjs <url>
//   node scripts/lighthouse.mjs <url> --desktop
//   node scripts/lighthouse.mjs <url> --json
//
// Floors, from step 10 of SKILL.md: performance 90 (75 when the whole page is a WebGL or 3D scene),
// accessibility and best practices 95. Pass --scene to use the lower performance floor.

import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const argv = process.argv.slice(2);
const given = argv.find((a) => /^https?:/i.test(a));
let target = null;
try { target = given ? new URL(given) : null; } catch {}
if (!target || !/^https?:$/.test(target.protocol)) {
  console.error("Usage: node lighthouse.mjs <http url> [--desktop] [--scene] [--json]");
  process.exit(2);
}
const url = target.href;
const dir = mkdtempSync(join(tmpdir(), "dc-lh-"));
const out = join(dir, "report.json");

// The URL may come from a page or a tool result, so it never goes through a shell:
// every value below is passed to the child process as its own argument.
const args = [
  "--yes", "lighthouse", url,
  "--output=json", `--output-path=${out}`,
  "--only-categories=performance,accessibility,best-practices,seo",
  "--quiet", "--chrome-flags=--headless=new",
];
if (argv.includes("--desktop")) args.push("--preset=desktop");

// On Windows npx is a .cmd file, which cannot be started without a shell, so run npm's
// npx script with Node directly. Elsewhere npx is a real executable.
let command = "npx";
let commandArgs = args;
if (process.platform === "win32") {
  const nodeDir = dirname(process.execPath);
  const cli = [
    join(nodeDir, "node_modules", "npm", "bin", "npx-cli.js"),
    process.env.APPDATA ? join(process.env.APPDATA, "npm", "node_modules", "npm", "bin", "npx-cli.js") : null,
  ].find((p) => p && existsSync(p));
  if (!cli) {
    console.error("Could not find npm's npx-cli.js next to Node. Run Lighthouse yourself: npx lighthouse <url> --output=json");
    rmSync(dir, { recursive: true, force: true });
    process.exit(2);
  }
  command = process.execPath;
  commandArgs = [cli, ...args];
}

const child = spawn(command, commandArgs, { shell: false, stdio: ["ignore", "ignore", "pipe"] });
let stderr = "";
child.stderr.on("data", (c) => (stderr += c));
const code = await new Promise((ok) => {
  child.on("exit", ok);
  child.on("error", (error) => { stderr += `Could not start npx: ${error.message}`; ok(-1); });
});

let lhr;
try {
  lhr = JSON.parse(readFileSync(out, "utf8"));
} catch {
  console.error(`Lighthouse did not produce a report (exit code ${code}).`);
  if (stderr.trim()) console.error(stderr.trim().split("\n").slice(-6).join("\n"));
  rmSync(dir, { recursive: true, force: true });
  process.exit(1);
}
rmSync(dir, { recursive: true, force: true });

const score = (id) => (lhr.categories[id]?.score == null ? null : Math.round(lhr.categories[id].score * 100));
const audit = (id) => lhr.audits[id]?.displayValue ?? "n/a";
const scores = { performance: score("performance"), accessibility: score("accessibility"), bestPractices: score("best-practices"), seo: score("seo") };
const floors = { performance: argv.includes("--scene") ? 75 : 90, accessibility: 95, bestPractices: 95 };
const below = Object.entries(floors).filter(([k, floor]) => scores[k] != null && scores[k] < floor).map(([k, floor]) => `${k} ${scores[k]} is under ${floor}`);
const profile = argv.includes("--desktop") ? "desktop" : "phone";
const line = `Lighthouse ${profile} ${scores.performance}/${scores.accessibility}/${scores.bestPractices}, SEO ${scores.seo}`;

const failing = Object.values(lhr.audits)
  .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== "informative" && a.scoreDisplayMode !== "manual" && a.scoreDisplayMode !== "notApplicable")
  .sort((a, b) => a.score - b.score).slice(0, 8)
  .map((a) => `${a.title}${a.displayValue ? ` (${a.displayValue})` : ""}`);

const report = {
  url, profile, scores, floors, below, line,
  metrics: { lcp: audit("largest-contentful-paint"), cls: audit("cumulative-layout-shift"), tbt: audit("total-blocking-time"), weight: audit("total-byte-weight") },
  failing,
};

if (argv.includes("--json")) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(line);
  console.log(below.length ? `Below the floor: ${below.join("; ")}` : "All scores are at or above the floor.");
  console.log(`LCP ${report.metrics.lcp}, CLS ${report.metrics.cls}, blocking time ${report.metrics.tbt}, weight ${report.metrics.weight}`);
  if (failing.length) {
    console.log("Lowest-scoring audits:");
    for (const f of failing) console.log(`  ${f}`);
  }
}
process.exit(below.length ? 1 : 0);
