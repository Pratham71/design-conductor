# findability

Checks whether a public page can be found and quoted: by search engines, by AI answer engines, and by the crawlers behind both. It is step 9 run on its own, on a page that already exists.

```
/design-conductor findability http://localhost:4173
/design-conductor findability https://example.com/pricing
```

Read `references/findability.md` first. It has the rendering decisions, the metadata and structured data, how to write content that can be quoted, and the pre-ship checks.

## Steps

1. **Ask what the page should be found for**: two or three searches or questions a real person would type or ask. Without that, there is nothing to check the content against.
2. **Read the page the way a crawler does.** Fetch the raw HTML without running JavaScript and compare it with the rendered page. Anything that exists only after scripts run (headline, body text, links) is the first finding, and usually the most serious.
3. **Run the pre-ship checks** in `references/findability.md`: title and description, one `h1` and an ordered heading outline, canonical link, social image, structured data that matches the visible content, `robots.txt` and `sitemap.xml`, image alt text, link text that says where it goes.
4. **Check the content against the questions from step 1.** Is each one answered in plain sentences near the top, in words a person would use? Are claims specific enough to quote (numbers, names, dates)? Is there anything an answer engine would have to guess?
5. **Run the measurable parts**: `node <skill-dir>/scripts/lighthouse.mjs <url>` for the SEO score and the performance numbers that affect ranking, and `node <skill-dir>/scripts/check-page.mjs <url>` for the page facts.
6. **Report by severity**, in the same table as `audit`: what, where, fix, size. Then stop and ask which to fix.

## What it cannot promise

Rankings and citations depend on things outside the page: the site's standing, links from elsewhere, competition, and how each engine works this month. Say that plainly. The check makes the page readable and quotable; it does not make it rank.

## Limits to respect

- Never write structured data that claims something the page does not show (ratings, prices, FAQs that are not there). It is the kind of thing that gets a site penalised.
- Do not stuff keywords or add hidden text.
- `llms.txt` is a proposal that few engines are known to read. Add it if the user wants one, and say it is unproven.
