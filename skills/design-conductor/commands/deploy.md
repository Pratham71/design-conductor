# deploy

Gets the work onto a link other people can open. A page that ends at localhost cannot be shown to a friend or a client, and it has not been tested on a real phone.

```
/design-conductor deploy
/design-conductor deploy a preview, not production
```

Deploying publishes the work. Everything here is done with the user's own account, by the user or with their explicit yes at each step.

## Steps

1. **Read how the project deploys already.** Look for a host config (`vercel.json`, `netlify.toml`, `wrangler.toml`, a GitHub Pages workflow), a deploy script in `package.json`, and a remote on the repository. If there is an existing setup, use it and stop designing a new one.
2. **Check it is ready to be seen**:
   - The production build passes: run the project's build command and read the output.
   - No secrets in what will be published: search for keys, tokens and `.env` files in the build output and the tracked files. Stop and report if any are found.
   - The last `Finish checks:` line has no failures the user has not accepted.
   - Nothing marked "private use only" in the Borrowed list. A public link with unlicensed media is publishing it. Say which files block the deploy.
3. **If there is no setup, offer the options that fit the stack**, with what each needs:

| Host | Fits | Needs |
|---|---|---|
| Vercel | Next.js, Vite, most frameworks | An account; `npx vercel` |
| Netlify | Static sites, most frameworks | An account; `npx netlify deploy` |
| Cloudflare Pages | Static sites, edge functions | An account; `npx wrangler pages deploy` |
| GitHub Pages | Static sites from a repository | A GitHub repository; a workflow file |

   Read the host's own docs for the current command before giving one; these change.
4. **Let the user sign in.** The host's CLI opens a browser for it. Never type credentials, and never create an account or a project on a paid plan.
5. **Deploy a preview first**, not production, unless the user said production. Show the exact command and wait for a yes; or give it to them to run.
6. **Check the live link**: open it, run `node <skill-dir>/scripts/check-page.mjs <link>` and `node <skill-dir>/scripts/lighthouse.mjs <link>`. Real hosting changes the numbers (compression, caching, a CDN), usually for the better.
7. Print the link, what was deployed, and how to take it down.

## Limits to respect

- Ask before every action that publishes, changes DNS, or touches a production deployment. A yes for a preview is not a yes for production.
- Never commit or push for the user unless they ask. If the host deploys from git, say that a push is what triggers it.
- No tokens in files or command lines that end up in the shell history; let the CLI keep its own login.
