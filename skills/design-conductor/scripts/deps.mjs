#!/usr/bin/env node
// design-conductor deps
// Shows what the project's packages weigh and how they are licensed, and what was added
// since a saved baseline. Borrowed components bring packages with them; this is the gate.
//
//   node scripts/deps.mjs            list packages, and what changed since the baseline
//   node scripts/deps.mjs --save     save the current list as the baseline
//   node scripts/deps.mjs --json
//
// Run it in the project folder (where package.json is). Sizes are of the installed folder in
// node_modules, not of what ends up in the bundle, so read them as "how much came along".

import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const cwd = process.cwd();
const argv = process.argv.slice(2);
if (!existsSync(join(cwd, "package.json"))) {
  console.error("No package.json in this folder. Run this from the project root.");
  process.exit(2);
}
const pkg = JSON.parse(readFileSync(join(cwd, "package.json"), "utf8"));
const names = [
  ...Object.keys(pkg.dependencies ?? {}).map((n) => [n, "dep"]),
  ...Object.keys(pkg.devDependencies ?? {}).map((n) => [n, "dev"]),
];

function folderSize(dir) {
  let total = 0;
  let entries = [];
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return 0; }
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== "node_modules") total += folderSize(full); }
    else { try { total += statSync(full).size; } catch {} }
  }
  return total;
}

const permissive = /^(MIT|ISC|0BSD|BSD-2-Clause|BSD-3-Clause|Apache-2\.0|Unlicense|CC0-1\.0|OFL-1\.1|BlueOak-1\.0\.0)$/i;
const list = names.map(([name, kind]) => {
  const dir = join(cwd, "node_modules", name);
  let meta = null;
  try { meta = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")); } catch {}
  const licence = typeof meta?.license === "string" ? meta.license : meta?.license?.type ?? (meta ? "not stated" : "not installed");
  return { name, kind, version: meta?.version ?? null, licence, kb: meta ? Math.round(folderSize(dir) / 1024) : 0, readFirst: !!meta && !permissive.test(licence) };
}).sort((a, b) => b.kb - a.kb);

const baseFile = join(cwd, ".design-conductor", "deps.json");
const baseline = existsSync(baseFile) ? JSON.parse(readFileSync(baseFile, "utf8")) : null;
const added = baseline ? list.filter((p) => !baseline.packages.some((b) => b.name === p.name)) : [];

if (argv.includes("--save")) {
  mkdirSync(join(cwd, ".design-conductor"), { recursive: true });
  writeFileSync(baseFile, JSON.stringify({ saved: new Date().toISOString().slice(0, 10), packages: list.map(({ name, version }) => ({ name, version })) }, null, 2));
  console.log(`Baseline saved to ${baseFile} (${list.length} packages).`);
  process.exit(0);
}

if (argv.includes("--json")) {
  console.log(JSON.stringify({ packages: list, baseline: baseline?.saved ?? null, added }, null, 2));
  process.exit(0);
}

const size = (kb) => (kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`);
const row = (p) => `  ${p.name.padEnd(34)} ${String(p.version ?? "-").padEnd(10)} ${size(p.kb).padStart(9)}  ${p.licence}${p.readFirst ? "  <- read the licence before shipping" : ""}`;
console.log(`${list.length} packages in package.json (${list.filter((p) => p.kind === "dep").length} shipped, ${list.filter((p) => p.kind === "dev").length} dev only)\n`);
if (baseline) {
  console.log(added.length ? `Added since the baseline of ${baseline.saved}:` : `Nothing added since the baseline of ${baseline.saved}.`);
  for (const p of added) console.log(row(p));
  console.log();
} else {
  console.log("No baseline yet. Run with --save before adding a borrowed component, then run again after.\n");
}
console.log("Largest installed:");
for (const p of list.slice(0, 12)) console.log(row(p));
const unclear = list.filter((p) => p.readFirst);
if (unclear.length) console.log(`\n${unclear.length} with a licence that is not plainly permissive: ${unclear.map((p) => `${p.name} (${p.licence})`).join(", ")}`);
