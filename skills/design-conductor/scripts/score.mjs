#!/usr/bin/env node
// design-conductor score
// Keeps one line per run in .design-conductor/scores.jsonl in the current project,
// so runs can be compared and the skill can be seen getting better or worse.
//
//   node scripts/score.mjs                          show the history
//   node scripts/score.mjs add label="waitlist v2" performance=94 accessibility=100 best=100 seo=100 firstMB=1.8 fullMB=6.2 failed=1 notrun=2
//   node scripts/score.mjs add --from lighthouse.json --from check.json label="..."
//
// --from reads the JSON output of lighthouse.mjs or check-page.mjs and takes the numbers from it.

import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(process.cwd(), ".design-conductor");
const file = join(dir, "scores.jsonl");
const argv = process.argv.slice(2);
const numeric = ["performance", "accessibility", "best", "seo", "firstMB", "fullMB", "failed", "notrun", "critique"];

function history() {
  if (!existsSync(file)) return [];
  return readFileSync(file, "utf8").split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
}

if (argv[0] === "add") {
  const run = { date: new Date().toISOString().slice(0, 10) };
  for (let i = 1; i < argv.length; i++) {
    if (argv[i] === "--from" && argv[i + 1]) {
      const data = JSON.parse(readFileSync(argv[++i], "utf8"));
      if (data.scores) {
        Object.assign(run, { performance: data.scores.performance, accessibility: data.scores.accessibility, best: data.scores.bestPractices, seo: data.scores.seo });
      }
      if (data.results) {
        const heaviest = data.results.reduce((a, b) => (b.fullPass.bytes > a.fullPass.bytes ? b : a));
        run.firstMB = +(heaviest.firstView.bytes / 1048576).toFixed(2);
        run.fullMB = +(heaviest.fullPass.bytes / 1048576).toFixed(2);
        run.url = data.url;
      }
      continue;
    }
    const eq = argv[i].indexOf("=");
    if (eq < 0) continue;
    const key = argv[i].slice(0, eq);
    const value = argv[i].slice(eq + 1);
    run[key] = numeric.includes(key) ? Number(value) : value;
  }
  mkdirSync(dir, { recursive: true });
  appendFileSync(file, JSON.stringify(run) + "\n");
  console.log(`Recorded in ${file}`);
}

const runs = history();
if (!runs.length) {
  console.log("No runs recorded yet in this project.");
  process.exit(0);
}

const cols = [["date", 10], ["label", 22], ["performance", 5], ["accessibility", 5], ["best", 5], ["seo", 4], ["firstMB", 7], ["fullMB", 7], ["failed", 6], ["notrun", 6]];
const heads = { performance: "perf", accessibility: "a11y", best: "best", seo: "seo", firstMB: "1st MB", fullMB: "all MB", failed: "failed", notrun: "notrun" };
const cell = (v, w) => String(v ?? "-").slice(0, w).padEnd(w);
console.log(cols.map(([k, w]) => cell(heads[k] ?? k, w)).join("  "));
for (const r of runs.slice(-12)) console.log(cols.map(([k, w]) => cell(r[k], w)).join("  "));

if (runs.length > 1) {
  const [prev, last] = runs.slice(-2);
  const better = { performance: 1, accessibility: 1, best: 1, seo: 1, firstMB: -1, fullMB: -1, failed: -1, notrun: -1 };
  const changes = [];
  for (const [key, direction] of Object.entries(better)) {
    if (typeof prev[key] !== "number" || typeof last[key] !== "number" || prev[key] === last[key]) continue;
    const delta = +(last[key] - prev[key]).toFixed(2);
    changes.push(`${heads[key]} ${delta > 0 ? "+" : ""}${delta} (${delta * direction > 0 ? "better" : "worse"})`);
  }
  console.log(changes.length ? `\nSince the run before: ${changes.join(", ")}` : "\nNo change in the numbers since the run before.");
}
