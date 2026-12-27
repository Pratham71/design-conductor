#!/usr/bin/env node
// design-conductor ref
// Reads one section of a reference file instead of the whole file.
// The catalog, the site list and the techniques file are long; a step needs a few sections of them.
//
//   node scripts/ref.mjs                               the reference files and their sizes
//   node scripts/ref.mjs catalog                       the headings in catalog.md, with line counts
//   node scripts/ref.mjs catalog "Find by need"        that section only
//   node scripts/ref.mjs catalog "React Bits" amicro   several sections
//   node scripts/ref.mjs catalog --find pricing        every line that mentions the word, under its heading
//
// A heading matches when it contains the words given, in any letter case. It only reads.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const folders = ["references", "flow", "commands"];
const argv = process.argv.slice(2);

function locate(name) {
  const base = name.replace(/\.md$/, "");
  for (const folder of folders) {
    const path = join(root, folder, `${base}.md`);
    if (existsSync(path)) return path;
  }
  // "commands/scout" or "flow/scout" picks a folder when two files share a name.
  const direct = join(root, `${base}.md`);
  return existsSync(direct) ? direct : null;
}

if (!argv.length) {
  for (const folder of folders.slice(0, 2)) {
    for (const f of readdirSync(join(root, folder)).filter((f) => f.endsWith(".md"))) {
      const lines = readFileSync(join(root, folder, f), "utf8").split(/\r?\n/).length;
      console.log(`${`${folder}/${f}`.padEnd(28)} ${String(lines).padStart(4)} lines`);
    }
  }
  console.log('\nRead one section:  node ref.mjs <file> "<heading>"');
  process.exit(0);
}

const path = locate(argv[0]);
if (!path) {
  console.error(`No reference file called "${argv[0]}". Run ref.mjs with no arguments to list them.`);
  process.exit(2);
}
const lines = readFileSync(path, "utf8").split(/\r?\n/);
const heads = [];
let fenced = false;
lines.forEach((line, i) => {
  if (line.startsWith("```")) fenced = !fenced;
  const m = !fenced && line.match(/^(#{1,4}) (.+)$/);
  if (m) heads.push({ level: m[1].length, title: m[2].trim(), at: i });
});
const endOf = (h) => heads.find((o) => o.at > h.at && o.level <= h.level)?.at ?? lines.length;

if (argv[1] === "--find") {
  const word = (argv[2] ?? "").toLowerCase();
  if (!word) { console.error("Usage:  node ref.mjs <file> --find <word>"); process.exit(2); }
  let last = null;
  let hits = 0;
  lines.forEach((line, i) => {
    if (!line.toLowerCase().includes(word) || /^#{1,4} /.test(line)) return;
    const owner = [...heads].reverse().find((h) => h.at < i);
    if (owner && owner !== last) { console.log(`\n[${owner.title}]`); last = owner; }
    console.log(line.length > 420 ? `${line.slice(0, 420)} ...` : line);
    hits++;
  });
  if (!hits) console.log(`Nothing in ${argv[0]} mentions "${argv[2]}".`);
  process.exit(0);
}

if (argv.length === 1) {
  for (const h of heads) console.log(`${"  ".repeat(h.level - 1)}${h.title}  (${endOf(h) - h.at} lines)`);
  console.log(`\n${lines.length} lines in all. Read one section:  node ref.mjs ${argv[0]} "<heading>"`);
  process.exit(0);
}

let missing = 0;
for (const want of argv.slice(1)) {
  const w = want.toLowerCase();
  const h = heads.find((o) => o.title.toLowerCase() === w) ?? heads.find((o) => o.title.toLowerCase().includes(w));
  if (!h) { console.error(`No heading in ${argv[0]} contains "${want}".`); missing++; continue; }
  console.log(lines.slice(h.at, endOf(h)).join("\n").trimEnd() + "\n");
}
if (missing) {
  console.error(`Headings: ${heads.filter((h) => h.level <= 3).map((h) => h.title).join(" | ")}`);
  process.exit(1);
}
