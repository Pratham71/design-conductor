#!/usr/bin/env node
// design-conductor doctor
// Reports which routed skills and tools are on this machine, and how to get the rest.
// It only reads, unless --write is passed, which saves the report to ~/.design-conductor/doctor.md.
//
//   node scripts/doctor.mjs            plain report
//   node scripts/doctor.mjs --json     the same data as JSON
//   node scripts/doctor.mjs --write    also save the report
//   node scripts/doctor.mjs --strict   exit with code 1 when the core set is incomplete

import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { delimiter, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const flags = new Set(process.argv.slice(2));
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const home = homedir();
const cwd = process.cwd();
const manifest = JSON.parse(readFileSync(join(root, "scripts", "skills.json"), "utf8"));

// ---------- skills named in the inventory ----------

function inventoryNames() {
  // The inventory lives in references/skills.md; older copies of the skill kept it in SKILL.md.
  const inventory = join(root, "references", "skills.md");
  const text = readFileSync(existsSync(inventory) ? inventory : join(root, "SKILL.md"), "utf8");
  const start = text.indexOf("### Skill inventory");
  const end = text.indexOf("**Credit.**", start);
  if (start < 0 || end < 0) return [];
  const names = new Set();
  for (const line of text.slice(start, end).split(/\r?\n/)) {
    if (!line.startsWith("|") || line.startsWith("|---") || line.startsWith("| Skill")) continue;
    const cells = line.replace(/^\||\|$/g, "").split("|").slice(0, 2);
    for (const cell of cells) {
      for (const m of cell.matchAll(/`([^`]+)`/g)) {
        const n = m[1];
        if (n.endsWith("*") || n.startsWith("references/") || n.includes(" ")) continue;
        names.add(n);
      }
    }
  }
  return [...names].sort();
}

// ---------- where skills can live ----------

const hasSkill = (dir, name) => existsSync(join(dir, name, "SKILL.md"));
const invocableDirs = [join(home, ".claude", "skills"), join(cwd, ".claude", "skills")];
const sharedDirs = [join(home, ".agents", "skills"), join(cwd, ".agents", "skills")];

function installedPlugins() {
  const found = new Map(); // plugin name -> folders that may hold its skills
  const add = (name, path) => found.set(name, [...(found.get(name) ?? []), path]);
  try {
    const file = JSON.parse(readFileSync(join(home, ".claude", "plugins", "installed_plugins.json"), "utf8"));
    for (const [key, installs] of Object.entries(file.plugins ?? {})) {
      for (const install of installs) if (install.installPath) add(key.split("@")[0], install.installPath);
    }
  } catch {}
  // Plugins the desktop app syncs sit one level down, next to marker files that are not folders.
  const synced = join(home, ".claude", "plugins", "synced");
  let groups = [];
  try {
    groups = readdirSync(synced, { withFileTypes: true }).filter((e) => e.isDirectory());
  } catch {}
  for (const group of groups) {
    try {
      for (const plugin of readdirSync(join(synced, group.name), { withFileTypes: true })) {
        if (plugin.isDirectory()) add(plugin.name, join(synced, group.name, plugin.name));
      }
    } catch {}
  }
  return found;
}

const plugins = installedPlugins();
const pluginSkillDirs = (name) =>
  (plugins.get(name) ?? []).flatMap((p) => [join(p, "skills"), join(p, ".claude", "skills")]);

function pluginThatHas(skill) {
  for (const name of plugins.keys()) {
    if (pluginSkillDirs(name).some((d) => hasSkill(d, skill))) return name;
  }
  return null;
}

// ---------- classify ----------

const repoOf = new Map();
for (const pkg of manifest.packages) for (const s of pkg.skills) repoOf.set(s, pkg.repo);
const subCommands = new Set(Object.values(manifest.notSkills).flat());

function classify(name) {
  if (subCommands.has(name)) return { name, state: "part of another skill" };
  if (manifest.builtIn.includes(name)) return { name, state: "built in" };
  if (name.includes(":")) {
    const [plugin, skill] = name.split(":");
    if (pluginSkillDirs(plugin).some((d) => hasSkill(d, skill))) return { name, state: "ready", via: `plugin ${plugin}` };
    if (plugins.has(plugin)) return { name, state: "ready", via: `plugin ${plugin}` };
    return { name, state: "cannot verify", source: manifest.plugins[plugin] ?? "a plugin or MCP server" };
  }
  if (invocableDirs.some((d) => hasSkill(d, name))) return { name, state: "ready" };
  const viaPlugin = pluginThatHas(name);
  if (viaPlugin) return { name, state: "ready", via: `plugin ${viaPlugin}` };
  const shared = sharedDirs.find((d) => hasSkill(d, name));
  if (shared) return { name, state: "on disk, not linked", path: join(shared, name, "SKILL.md") };
  return { name, state: "missing", repo: repoOf.get(name) ?? null };
}

// ---------- tools ----------

function which(command) {
  const exts = process.platform === "win32" ? ["", ...(process.env.PATHEXT ?? ".EXE;.CMD;.BAT").split(";")] : [""];
  for (const dir of (process.env.PATH ?? "").split(delimiter)) {
    if (!dir) continue;
    for (const ext of exts) {
      const full = join(dir, command + ext.toLowerCase());
      if (existsSync(full)) return full;
    }
  }
  return null;
}

function checkTool(tool) {
  for (const c of tool.commands) {
    const at = which(c);
    if (at) return { ...tool, state: "ok", at };
  }
  const elsewhere = (tool.paths ?? []).find((p) => existsSync(p));
  if (elsewhere) return { ...tool, state: tool.onPath === false ? "ok" : "installed, not on PATH", at: elsewhere };
  return { ...tool, state: "not found" };
}

// ---------- gather ----------

const skills = inventoryNames().map(classify);
const by = (state) => skills.filter((s) => s.state === state);
const core = manifest.core.map(classify);
const coreReady = core.filter((s) => s.state === "ready" || s.state === "on disk, not linked");
const tools = manifest.tools.map(checkTool);
const prefs = join(home, ".design-conductor", "preferences.md");

let catalog = null;
try {
  const head = readFileSync(join(root, "references", "catalog.md"), "utf8").split(/\r?\n/).slice(0, 6).join(" ");
  const date = head.match(/\d{4}-\d{2}-\d{2}/)?.[0];
  if (date) catalog = { date, days: Math.floor((Date.now() - Date.parse(date)) / 86400000) };
} catch {}

const missingByRepo = new Map();
for (const s of by("missing")) {
  const key = s.repo ?? "(no source recorded)";
  missingByRepo.set(key, [...(missingByRepo.get(key) ?? []), s.name]);
}

const report = {
  skillFolder: root,
  core: { ready: coreReady.length, of: core.length, skills: core },
  counts: Object.fromEntries(
    ["ready", "on disk, not linked", "missing", "cannot verify", "built in", "part of another skill"].map((s) => [s, by(s).length]),
  ),
  skills,
  install: [...missingByRepo].map(([repo, names]) => ({
    repo,
    skills: names,
    command: repo.startsWith("(") ? null : `npx skills add ${repo} --skill ${names.join(" ")} -g`,
  })),
  tools,
  preferences: { path: prefs, found: existsSync(prefs) },
  catalog,
};

// ---------- print ----------

function text() {
  const out = [];
  const line = (s = "") => out.push(s);
  line("design-conductor doctor");
  line(`Skill folder: ${root}`);
  line();
  line(`Core set: ${report.core.ready} of ${report.core.of} ready`);
  for (const s of core) line(`  ${s.name.padEnd(18)} ${s.state}${s.via ? ` (${s.via})` : ""}`);
  if (report.core.ready < report.core.of) {
    line("  The flow still runs without the core set, but the design rules then come from the model's defaults.");
  }
  line();
  line(`Skills named in the inventory: ${skills.length}`);
  for (const [state, n] of Object.entries(report.counts)) line(`  ${state.padEnd(24)} ${n}`);

  if (by("on disk, not linked").length) {
    line();
    line("On disk but not linked into this harness (the conductor reads these by path):");
    line("  " + by("on disk, not linked").map((s) => s.name).join(", "));
  }
  if (report.install.length) {
    line();
    line("Missing, with the command that installs them:");
    for (const item of report.install) {
      line(`  ${item.skills.join(", ")}`);
      line(`    ${item.command ?? "no source recorded in scripts/skills.json"}`);
    }
    line("  Read a skill's repository before installing it: a skill is instructions the agent will follow.");
  }
  if (by("cannot verify").length) {
    line();
    line("Cannot be checked from disk (they come from a plugin, the app or an MCP server):");
    for (const s of by("cannot verify")) line(`  ${s.name.padEnd(34)} ${s.source}`);
  }

  line();
  line("Tools");
  for (const t of tools) {
    const where = t.state === "installed, not on PATH" ? ` (${t.at})` : "";
    line(`  ${t.name.padEnd(8)} ${t.state.padEnd(22)} ${t.need.padEnd(9)} ${t.for}${where}`);
  }
  line(`  node version: ${process.version}`);
  line("  Lighthouse, Playwright and gltfjsx run through npx the first time they are used.");

  line();
  line(report.preferences.found
    ? `Preferences: found at ${prefs}`
    : `Preferences: none yet. Run /design-conductor setup to write ${prefs}`);
  if (catalog) {
    const stale = catalog.days > 120 ? " It is over four months old; confirm slugs on the live sites." : "";
    line(`Catalog: read from the sites on ${catalog.date}, ${catalog.days} days ago.${stale}`);
  }
  return out.join("\n");
}

if (flags.has("--json")) {
  console.log(JSON.stringify(report, null, 2));
} else {
  const body = text();
  console.log(body);
  if (flags.has("--write")) {
    mkdirSync(dirname(prefs), { recursive: true });
    const file = join(dirname(prefs), "doctor.md");
    writeFileSync(file, `# design-conductor doctor, ${new Date().toISOString().slice(0, 10)}\n\n\`\`\`\n${body}\n\`\`\`\n`);
    console.log(`\nSaved to ${file}`);
  }
}

if (flags.has("--strict") && report.core.ready < report.core.of) process.exit(1);
