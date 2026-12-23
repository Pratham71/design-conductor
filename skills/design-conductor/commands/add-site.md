# add-site

Adds a reference site to the skill's notes, so the next scout knows it exists.

```
/design-conductor add-site https://example-ui.dev
```

## Steps

1. **Open the site** in the browser, in this session. Open its components or gallery page, its docs or install page, its pricing page and its repository if it has one.
2. **Decide what it is**: an inspiration gallery (ideas only), a component library (code), an asset source (images, 3D, icons), or a tool. That decides how it may be used: ideas are taken and rebuilt, code is used under its licence.
3. **Read the facts**, each from a page opened today:
   - What it is good for, in one line.
   - How to get things from it, with the exact command or path.
   - Stack it needs (React only? Tailwind? a specific version?).
   - Cost, and whether an account is needed.
   - Licence. "Not stated" if it could not be found.
   - Agent tooling: skill, MCP server, CLI, `llms.txt`.
4. **Add it to `references/sites.md`**: a row in the main table, a line in the pick-by-need table where it fits, and an entry in the same shape as the others, with today's date.
5. **Add its inventory to `references/catalog.md`** if it is a library: the component names by category, and its candidates in the "Find by need" table.
6. **Report** what was added and anything to be careful about (paid tiers, unclear licence, React-only).

## Limits to respect

- Read a site's skill or MCP server before suggesting it; installing one is the user's decision, and `setup` or the user runs the command.
- A site that sells other people's work without clear licensing, or mirrors paid components for free, does not go in. Say why.
- These edits are to the skill's own files. If the skill came from a repository, they are local until sent upstream.
