#!/usr/bin/env node
// design-conductor state
// Keeps the run's state on disk, so nothing has to be held in the conversation,
// and reads the saved memory back in one call.
//
// Per project, in .design-conductor/:  state.md (where the run stands), runs/ (finished runs)
// Per person,  in ~/.design-conductor/: preferences.md, profile.md, notes.md
//
//   node scripts/state.mjs start                      what to read at the start of a run, or after the conversation was compacted
//   node scripts/state.mjs show                       the saved run, whole
//   node scripts/state.mjs init "<what is being made>"   start a run; a finished one is archived first
//   node scripts/state.mjs step <1-10|done> ["note"]  where the run is now
//   node scripts/state.mjs set url=... dev="npm run dev" concept="one line"
//   node scripts/state.mjs add <section> "<line>"     skills | sites | picks | turned-down | borrowed | done | left | learned
//   node scripts/state.mjs done "<text>"              moves the matching Left line to Done
//   node scripts/state.mjs checks "<the Finish checks line>"
//   node scripts/state.mjs archive                    moves state.md to runs/<date>-<name>.md
//   node scripts/state.mjs note "<site or component>: <what was learned>"
//   node scripts/state.mjs notes [word]               notes that mention the word
//
// It writes only state.md, runs/ and notes.md. preferences.md and profile.md are read, never written here.

import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const argv = process.argv.slice(2);
const cmd = argv[0] ?? "start";
const cwd = process.cwd();
const dir = join(cwd, ".design-conductor");
const file = join(dir, "state.md");
const home = process.env.DESIGN_CONDUCTOR_HOME || join(homedir(), ".design-conductor");

const STEPS = ["read the room", "intake", "skills", "concept and scout", "relay", "mocks", "palette", "build", "findability", "audit and check"];
const SECTIONS = { skills: "Skills loaded", sites: "Sites opened", picks: "Picks", "turned-down": "Turned down", borrowed: "Borrowed", done: "Done", left: "Left", learned: "Learned", checks: "Finish checks" };
const ORDER = ["Run", ...Object.values(SECTIONS)];
const RUN_KEYS = { target: "Target", started: "Started", updated: "Updated", step: "Step", status: "Status", concept: "Concept", url: "URL", dev: "Dev command" };

const today = () => new Date().toISOString().slice(0, 10);
const now = () => new Date().toISOString().slice(0, 16).replace("T", " ");
const read = (p) => (existsSync(p) ? readFileSync(p, "utf8") : null);
const fail = (message) => { console.error(message); process.exit(2); };

// ---------- state.md: "## Section" headings with "- line" items ----------

function load() {
  const text = read(file);
  if (text === null) return null;
  const sections = new Map();
  let current = null;
  for (const line of text.split(/\r?\n/)) {
    const heading = line.match(/^## (.+)$/);
    if (heading) { current = heading[1].trim(); sections.set(current, []); continue; }
    if (current && line.trim() && !line.startsWith("<!--")) sections.get(current).push(line.replace(/^\s*[-*]\s+/, ""));
  }
  return sections;
}

function save(sections) {
  const out = ["# Run state", "<!-- design-conductor state, format 1. Written by scripts/state.mjs. Plain text: safe to read and to edit by hand. -->", ""];
  const names = [...ORDER.filter((n) => sections.has(n)), ...[...sections.keys()].filter((n) => !ORDER.includes(n))];
  for (const name of names) {
    const lines = sections.get(name);
    if (!lines.length) continue;
    out.push(`## ${name}`, ...lines.map((l) => `- ${l}`), "");
  }
  const created = !existsSync(dir);
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, out.join("\n"));
  if (created) console.log("Created .design-conductor/ in this project. Tell the user once, and ask whether to commit it or add it to .gitignore.");
  const count = out.length;
  if (count > 160) console.log(`state.md is ${count} lines. It is read back on every resume: fold finished work into one Done line and drop Left lines that no longer apply.`);
}

const runGet = (sections, key) => sections.get("Run")?.find((l) => l.startsWith(`${RUN_KEYS[key]}: `))?.slice(RUN_KEYS[key].length + 2);
function runSet(sections, key, value) {
  const label = RUN_KEYS[key];
  const lines = (sections.get("Run") ?? []).filter((l) => !l.startsWith(`${label}: `));
  if (value !== "") lines.push(`${label}: ${value}`);
  const order = Object.values(RUN_KEYS);
  lines.sort((a, b) => order.indexOf(a.split(": ")[0]) - order.indexOf(b.split(": ")[0]));
  sections.set("Run", lines);
}
const touch = (sections) => runSet(sections, "updated", now());
function need() {
  const sections = load();
  if (!sections) fail(`No saved run in this project. Start one with:  node state.mjs init "<what is being made>"`);
  return sections;
}

function archive(sections) {
  const runs = join(dir, "runs");
  mkdirSync(runs, { recursive: true });
  const slug = (runGet(sections, "target") ?? "run").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "run";
  let target = join(runs, `${today()}-${slug}.md`);
  for (let i = 2; existsSync(target); i++) target = join(runs, `${today()}-${slug}-${i}.md`);
  renameSync(file, target);
  return target;
}

// ---------- printing ----------

function summary(sections, { full }) {
  const out = [];
  for (const key of ["target", "step", "status", "updated", "concept", "url", "dev"]) {
    const value = runGet(sections, key);
    if (value) out.push(`  ${RUN_KEYS[key]}: ${value}`);
  }
  for (const name of ORDER.slice(1)) {
    const lines = sections.get(name) ?? [];
    if (!lines.length) { if (full) out.push(`  ${name}: none`); continue; }
    // Sites opened is long and only needed in full for the end summary.
    if (!full && name === "Sites opened") { out.push(`  ${name}: ${lines.length} (state.mjs show lists them)`); continue; }
    out.push(`  ${name}:`, ...lines.map((l) => `    - ${l}`));
  }
  return out;
}

function topOfProfile(text) {
  // The top sections are defaults for every run. "By project" is history, and only `profile` reads it.
  const keep = [];
  let on = false;
  for (const line of text.split(/\r?\n/)) {
    const heading = line.match(/^## (.+)$/);
    if (heading) on = /^(holds|leans|turned down)/i.test(heading[1]);
    if (on && line.trim()) keep.push(line);
  }
  return keep;
}

function start() {
  const out = ["design-conductor: what is saved", ""];
  const prefs = read(join(home, "preferences.md"));
  out.push("Preferences (standing choices; they outrank this skill's defaults):");
  if (prefs === null) out.push("  none. Carry on with the defaults and mention `setup` once.");
  else out.push(...prefs.split(/\r?\n/).filter((l) => l.trim() && !/^# /.test(l)).slice(0, 40).map((l) => `  ${l}`));

  const profile = read(join(home, "profile.md"));
  out.push("", "Taste profile (defaults and leanings; the brief and the user's words outrank it):");
  if (profile === null) out.push("  none yet. `profile learn` at the end of a run starts one.");
  else {
    const top = topOfProfile(profile);
    out.push(...(top.length ? top.slice(0, 45).map((l) => `  ${l}`) : ["  nothing under Holds, Leans or Turned down yet."]));
    const total = profile.split(/\r?\n/).length;
    if (top.length > 45 || total > 200) out.push(`  (profile.md is ${total} lines, ${top.length} of them read on every run. Offer \`profile tidy\`.)`);
  }

  const notes = read(join(home, "notes.md"));
  const noteCount = notes ? notes.split(/\r?\n/).filter((l) => l.startsWith("- ")).length : 0;
  out.push("", `Notes on sites and components: ${noteCount ? `${noteCount} saved. Before opening a site:  node state.mjs notes <site>` : "none"}`);

  out.push("", "This project:");
  const has = (p) => existsSync(join(cwd, p));
  const brief = join(dir, "brief.md");
  const facts = [
    `brief.md ${existsSync(brief) ? `yes (${statSync(brief).mtime.toISOString().slice(0, 10)})` : "no"}`,
    `DESIGN.md ${has("DESIGN.md") ? "yes" : "no"}`,
    `choices.md ${existsSync(join(dir, "choices.md")) ? "yes" : "no"}`,
    `scores ${existsSync(join(dir, "scores.jsonl")) ? readFileSync(join(dir, "scores.jsonl"), "utf8").split(/\r?\n/).filter(Boolean).length + " runs" : "none"}`,
  ];
  const past = existsSync(join(dir, "runs")) ? readdirSync(join(dir, "runs")).filter((f) => f.endsWith(".md")).length : 0;
  if (past) facts.push(`${past} finished run${past > 1 ? "s" : ""} in runs/`);
  out.push(`  ${facts.join(" | ")}`);

  const sections = load();
  if (!sections) {
    out.push("  No saved run.", "", existsSync(brief)
      ? "Next: read .design-conductor/brief.md, then start at the step it has not reached (flow/start.md)."
      : "Next: flow/start.md.");
  } else {
    out.push(...summary(sections, { full: false }));
    const updated = runGet(sections, "updated");
    const days = updated ? Math.floor((Date.now() - Date.parse(updated.replace(" ", "T") + "Z")) / 86400000) : 0;
    if (days >= 3) out.push(`  (saved ${days} days ago. The project is the truth; check the state against it before trusting it.)`);
    const status = runGet(sections, "status");
    out.push("", status === "done"
      ? "Next: the last run here is finished. A new brief starts a new run (`init` archives this one); a change to the same page continues it."
      : "Next: a run is in progress. Read .design-conductor/brief.md and follow commands/resume.md instead of starting over.");
  }
  console.log(out.join("\n"));
}

// ---------- commands ----------

if (cmd === "start") {
  start();
} else if (cmd === "show") {
  const sections = need();
  console.log(["Saved run (.design-conductor/state.md):", ...summary(sections, { full: true })].join("\n"));
} else if (cmd === "init") {
  const target = argv[1] || fail('Say what is being made:  node state.mjs init "<what is being made>"');
  const old = load();
  if (old) {
    if (runGet(old, "status") !== "done" && !argv.includes("--archive")) {
      fail(`A run is already in progress here: "${runGet(old, "target") ?? "unnamed"}", ${runGet(old, "step") ?? "no step"}.\nContinue it (commands/resume.md), or pass --archive to file it under runs/ and start a new one.`);
    }
    console.log(`Archived the earlier run to ${archive(old)}`);
  }
  const sections = new Map([["Run", []]]);
  runSet(sections, "target", target);
  runSet(sections, "started", today());
  runSet(sections, "status", "active");
  runSet(sections, "step", `1 of 10, ${STEPS[0]}`);
  touch(sections);
  save(sections);
  console.log(`Started: ${target}`);
} else if (cmd === "step") {
  const sections = need();
  const which = argv[1];
  const note = argv[2] ? ` (${argv[2]})` : "";
  if (which === "done") {
    runSet(sections, "status", "done");
    runSet(sections, "step", `done${note}`);
  } else {
    const n = Number(which);
    if (!Number.isInteger(n) || n < 1 || n > 10) fail("Step is a number from 1 to 10, or done.");
    runSet(sections, "status", "active");
    runSet(sections, "step", `${n} of 10, ${STEPS[n - 1]}${note}`);
  }
  touch(sections);
  save(sections);
  console.log(`Step: ${runGet(sections, "step")}`);
} else if (cmd === "set") {
  const sections = need();
  for (const pair of argv.slice(1)) {
    const eq = pair.indexOf("=");
    const key = eq > 0 ? pair.slice(0, eq).toLowerCase() : "";
    if (!RUN_KEYS[key] || key === "updated" || key === "started") fail(`Cannot set "${pair}". Keys: target, concept, url, dev, status.`);
    runSet(sections, key, pair.slice(eq + 1).replace(/\s+/g, " ").trim());
  }
  touch(sections);
  save(sections);
  console.log("Saved.");
} else if (cmd === "add") {
  const sections = need();
  const name = SECTIONS[argv[1]];
  if (!name || argv[1] === "checks") fail(`Section is one of: ${Object.keys(SECTIONS).filter((k) => k !== "checks").join(", ")}.`);
  let added = 0;
  for (const raw of argv.slice(2)) {
    let line = raw.replace(/\s+/g, " ").trim();
    if (!line) continue;
    if (argv[1] === "learned") line = `${today()}: ${line}`;
    const lines = sections.get(name) ?? [];
    const same = (l) => l.replace(/^\d{4}-\d{2}-\d{2}: /, "").toLowerCase() === line.replace(/^\d{4}-\d{2}-\d{2}: /, "").toLowerCase();
    if (lines.some(same)) continue;
    lines.push(line);
    sections.set(name, lines);
    added++;
  }
  if (!added && argv.length < 3) fail(`Nothing to add. Usage:  node state.mjs add ${argv[1]} "<line>"`);
  touch(sections);
  save(sections);
  console.log(`${name}: ${sections.get(name)?.length ?? 0} line${(sections.get(name)?.length ?? 0) === 1 ? "" : "s"}${added ? "" : " (already there)"}`);
} else if (cmd === "done") {
  const sections = need();
  const text = (argv[1] ?? "").trim() || fail('Say what is done:  node state.mjs done "<text>"');
  const left = sections.get("Left") ?? [];
  const hit = left.findIndex((l) => l.toLowerCase().includes(text.toLowerCase()));
  const line = hit >= 0 ? left.splice(hit, 1)[0] : text;
  sections.set("Left", left);
  const done = sections.get("Done") ?? [];
  if (!done.includes(line)) done.push(line);
  sections.set("Done", done);
  touch(sections);
  save(sections);
  console.log(`Done: ${line}${hit >= 0 ? " (moved from Left)" : ""}. Left: ${left.length}`);
} else if (cmd === "checks") {
  const sections = need();
  const line = (argv[1] ?? "").replace(/\s+/g, " ").trim() || fail("Pass the whole Finish checks line in quotes.");
  sections.set("Finish checks", [`${today()}: ${line.replace(/^Finish checks:\s*/i, "")}`]);
  touch(sections);
  save(sections);
  console.log("Finish checks saved.");
} else if (cmd === "archive") {
  console.log(`Archived to ${archive(need())}`);
} else if (cmd === "note") {
  const text = (argv[1] ?? "").replace(/\s+/g, " ").trim() || fail('Usage:  node state.mjs note "<site or component>: <what was learned>"');
  mkdirSync(home, { recursive: true });
  const notes = join(home, "notes.md");
  if (!existsSync(notes)) writeFileSync(notes, "# design-conductor notes\n\nWhat this machine learned about sites and components while working. One line each, newest last.\nThe skill's own catalog is replaced when the skill is updated; this file is not.\n\n");
  appendFileSync(notes, `- ${today()}: ${text}\n`);
  console.log(`Noted in ${notes}`);
} else if (cmd === "notes") {
  const text = read(join(home, "notes.md"));
  const word = (argv[1] ?? "").toLowerCase();
  const lines = (text ?? "").split(/\r?\n/).filter((l) => l.startsWith("- ") && l.toLowerCase().includes(word));
  console.log(lines.length ? lines.slice(-30).join("\n") : `No notes${word ? ` mentioning "${argv[1]}"` : ""}.`);
} else {
  fail("Commands: start, show, init, step, set, add, done, checks, archive, note, notes. The top of this file has the usage.");
}
