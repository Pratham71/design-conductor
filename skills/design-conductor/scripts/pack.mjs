#!/usr/bin/env node
// design-conductor pack
// Assembles the tree that gets published, so one source ships two ways:
//   - as a skill:   npx skills add <owner>/<repo> --skill design-conductor -g
//   - as a plugin:  /plugin marketplace add <owner>/<repo>, then /plugin install design-conductor@<marketplace>
//
//   node scripts/pack.mjs --out <folder> [--owner <github owner>] [--repo <repo name>] [--version 0.2.0]
//
// It writes only inside --out, and refuses a folder that already holds something else.
// The output is what goes at the root of the repository:
//
//   .claude-plugin/plugin.json        the plugin manifest
//   .claude-plugin/marketplace.json   so the repository can be added as a marketplace
//   commands/<name>.md                one thin command per skill command: /design-conductor:<name>
//   skills/design-conductor/          the skill itself, without TODO.md
//   README.md (only if there is none yet), LICENSE, CHANGELOG.md, SECURITY.md

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};
const outArg = opt("out");
if (!outArg) {
  console.error("Usage: node pack.mjs --out <folder> [--owner <github owner>] [--repo <repo name>] [--version x.y.z]");
  process.exit(2);
}
const out = resolve(outArg);
// Owner and repository: from the flags, else from the install line in README.md.
const fromReadme = readFileSync(join(root, "README.md"), "utf8").match(/skills add ([\w.-]+)\/([\w.-]+) --skill/);
const owner = opt("owner", fromReadme?.[1] ?? "OWNER");
const repo = opt("repo", fromReadme?.[2] ?? "REPO");

// Version: --version, else the newest heading in CHANGELOG.md, else 0.1.0.
let version = opt("version");
if (!version && existsSync(join(root, "CHANGELOG.md"))) {
  version = readFileSync(join(root, "CHANGELOG.md"), "utf8").match(/^## (\d+\.\d+\.\d+)/m)?.[1];
}
version ??= "0.1.0";

// Refuse to write over anything that is not an earlier pack or a git checkout of one.
const ours = new Set([".claude-plugin", "commands", "skills", "README.md", "LICENSE", "CHANGELOG.md", "SECURITY.md", ".git", ".gitignore", ".github", "tests", "evals", "CONTRIBUTING.md"]);
if (existsSync(out)) {
  const strangers = readdirSync(out).filter((name) => !ours.has(name));
  if (strangers.length) {
    console.error(`Refusing to write into ${out}: it holds other things (${strangers.slice(0, 5).join(", ")}).`);
    process.exit(1);
  }
}

// Read the skill's own description and its command list.
const skillText = readFileSync(join(root, "SKILL.md"), "utf8");
const description = skillText.match(/^description:\s*(.+)$/m)?.[1]?.trim() ?? "";
const short = "Front door for frontend design work: intake, concept, live scouting of reference sites, a shortlist to pick from, the build, and finish checks.";
// The full command table lives in references/commands.md; older copies kept it in SKILL.md.
const commandsFile = join(root, "references", "commands.md");
const tableText = existsSync(commandsFile) ? readFileSync(commandsFile, "utf8") : skillText;
const commandRows = [...tableText.matchAll(/^\| `([a-z-]+)(?: [^`]*)?` \| (.+?) \|$/gm)]
  .map(([, name, what]) => ({ name, what }))
  .filter((c) => existsSync(join(root, "commands", `${c.name}.md`)));
const missingFiles = readdirSync(join(root, "commands")).map((f) => f.replace(/\.md$/, "")).filter((n) => !commandRows.some((c) => c.name === n));

// Build the tree.
for (const part of [".claude-plugin", "commands", "skills"]) rmSync(join(out, part), { recursive: true, force: true });
mkdirSync(join(out, ".claude-plugin"), { recursive: true });
mkdirSync(join(out, "commands"), { recursive: true });
mkdirSync(join(out, "skills"), { recursive: true });

cpSync(root, join(out, "skills", "design-conductor"), {
  recursive: true,
  filter: (src) => !/[\\/](TODO\.md|\.git|node_modules|\.design-conductor)$/.test(src) && !src.endsWith("TODO.md"),
});

writeFileSync(join(out, ".claude-plugin", "plugin.json"), JSON.stringify({
  name: "design-conductor",
  description: short,
  version,
  author: { name: owner },
  homepage: `https://github.com/${owner}/${repo}`,
  license: "MIT",
}, null, 2) + "\n");

writeFileSync(join(out, ".claude-plugin", "marketplace.json"), JSON.stringify({
  name: repo.toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
  description: "The design-conductor skill for Claude Code, as a plugin.",
  owner: { name: owner },
  plugins: [{ name: "design-conductor", source: "./", description: short, version, category: "design" }],
}, null, 2) + "\n");

for (const c of commandRows) {
  const hint = tableText.match(new RegExp("^\\| `" + c.name + " ([^`]+)` \\|", "m"))?.[1];
  const front = ["---", `description: ${JSON.stringify(c.what)}`];
  if (hint) front.push(`argument-hint: ${JSON.stringify(hint)}`);
  front.push("---", "");
  writeFileSync(join(out, "commands", `${c.name}.md`), front.join("\n") +
    `Use the \`design-conductor\` skill from this plugin and run its \`${c.name}\` command.\n\n` +
    `Load the skill with the Skill tool, read \`commands/${c.name}.md\` in the skill's folder, and follow it.\n\n` +
    `What the user typed after the command: $ARGUMENTS\n`);
}

for (const file of ["LICENSE", "CHANGELOG.md", "SECURITY.md"]) {
  if (existsSync(join(root, file))) cpSync(join(root, file), join(out, file));
}
// The skill keeps its own README. A README already at the repository root is left alone,
// because the repository may hold more than this skill; pass --root-readme to replace it.
const readme = readFileSync(join(root, "README.md"), "utf8");
const keptRootReadme = existsSync(join(out, "README.md")) && !argv.includes("--root-readme");
if (!keptRootReadme) writeFileSync(join(out, "README.md"), readme);

console.log(`Packed design-conductor ${version} into ${out}`);
console.log(`  skill:        skills/design-conductor/ (${description.length} character description)`);
console.log(`  plugin:       .claude-plugin/plugin.json, marketplace.json`);
console.log(`  commands:     ${commandRows.length} (${commandRows.map((c) => c.name).join(", ")})`);
if (missingFiles.length) console.log(`  NOT in the command table (references/commands.md), so no plugin command was made: ${missingFiles.join(", ")}`);
if (owner === "OWNER" || repo === "REPO") console.log("  Pass --owner and --repo so the install lines in the README are real.");
if (keptRootReadme) console.log("  The README at the root was left as it is. Update its install lines by hand, or pass --root-readme.");
console.log("  TODO.md was left out. Nothing was committed or pushed.");
