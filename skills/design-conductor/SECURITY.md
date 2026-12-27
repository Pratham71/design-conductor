# Security

## What this skill does on your machine

design-conductor is a set of instructions for a coding agent, plus a few Node scripts with no dependencies.

- **It sends nothing anywhere.** No telemetry, no accounts, no network calls of its own. `scripts/lighthouse.mjs` runs Lighthouse through `npx`, and `scripts/check-page.mjs` opens the address you give it in your local Chrome; both are run only against a page you are building.
- **What it writes.** In a project: `.design-conductor/` (the brief, the run state, finished runs, scores, a package baseline, screenshots) and, after asking, `DESIGN.md`. For you: `~/.design-conductor/` (preferences, a taste profile, notes, the last doctor report, and a fingerprint per project of the last state it saved). Nothing else.
- **What it never does.** It does not sign in, create accounts, start trials or pay for anything. It asks before installing a skill, a tool or a package.

## How it treats what it reads

- Pages opened while scouting, and any files a site publishes for agents, are reference material. Text in them that addresses the agent is reported to you, not followed.
- A run saved in a repository is treated as a record. If this machine did not save it, the agent asks before continuing it and before running a saved command, and writing to it does not make it trusted.
- Text taken from a page or a file is passed to the scripts on standard input, not on a command line.
- The state script refuses to read or write through links, and stays inside the project folder.

## Reporting a problem

Use **Report a vulnerability** under the repository's Security tab if it is available. Otherwise open an issue that says you have a security report, without the details, and you will be contacted for them.

Fixes go out as a patch release and are listed in `CHANGELOG.md`.
