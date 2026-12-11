# Findability: SEO, AEO, GEO

How to make a public page findable by search engines, answer engines and generative AI, without giving up the design. Read this before building a public page and again before shipping it.

Skip it for logged-in product UI, internal tools and prototypes nobody will search for.

## Contents

- [The three terms](#the-three-terms)
- [Why a design skill carries this](#why-a-design-skill-carries-this)
- [Ask the user](#ask-the-user)
- [Decide before building: rendering](#decide-before-building-rendering)
- [SEO foundation](#seo-foundation)
- [Structured data](#structured-data)
- [AEO: being the answer](#aeo-being-the-answer)
- [GEO: being cited by AI](#geo-being-cited-by-ai)
- [Showpiece design without losing findability](#showpiece-design-without-losing-findability)
- [Pre-ship checks](#pre-ship-checks)
- [What not to do](#what-not-to-do)

## The three terms

| Term | Goal | Where it shows up |
|---|---|---|
| **SEO** - search engine optimisation | Rank in classic search results | Google, Bing result lists |
| **AEO** - answer engine optimisation | Be the direct answer to a question | Featured snippets, "People also ask", voice assistants, AI overviews |
| **GEO** - generative engine optimisation | Be used and cited when an AI writes an answer | ChatGPT, Claude, Perplexity, Gemini, AI overviews |

They share one foundation: content a machine can fetch, parse and trust. Do the foundation once and most of AEO and GEO follows. The differences are in how content is written and structured, covered in their own sections below.

## Why a design skill carries this

The choices that make a page impressive are the ones that most often hide it:

- text rendered inside a canvas, a video or an image has no words a crawler can read
- content that only exists after JavaScript runs is invisible to any crawler that does not run JavaScript, and it is safest to assume most AI crawlers do not
- sections that stay at `opacity: 0` until a scroll script fires may never be seen
- a heavy hero (3D, shaders, large video) wrecks loading metrics that search ranking uses

None of this means toning the design down. It means deciding the rendering approach first and layering the spectacle on top of real HTML.

## Ask the user

Only what is not already known:

- What should people be searching or asking when they find this? (three to five real queries or questions)
- Which markets and languages?
- Should AI crawlers be allowed to read the site? Separately: to train on it? (see the robots section; this is the user's call, not a default)
- Is there analytics and a search console set up, or should that be part of the work?

## Decide before building: rendering

- Serve the meaningful content in the initial HTML: static generation or server rendering for every page that should be found. Client-only rendering is fine for app screens behind a login.
- Treat animation, 3D and interactivity as enhancement on top of that HTML. With JavaScript disabled the page should still show its headings, copy and links.
- Navigation uses real links (`<a href>`), so crawlers can follow them. Buttons with click handlers are not links.

## SEO foundation

**Per page**

- One `<h1>` that says what the page is. Headings in order, used for structure and not for size.
- A unique `<title>` (roughly 50-60 characters) and meta description (roughly 150-160) written for a human deciding whether to click.
- A canonical URL. One URL per piece of content.
- Semantic landmarks: `header`, `nav`, `main`, `article`, `section`, `footer`.
- Images: descriptive `alt`, explicit width and height, modern formats, lazy loading below the fold. The hero image loads eagerly.
- Open Graph and Twitter card tags with a real share image, so links look right when pasted.

**Per site**

- `sitemap.xml` and `robots.txt`, both reachable, with the sitemap referenced from robots.
- Clean, readable URLs. Redirects for anything that moved. A real 404 page that returns a 404 status.
- HTTPS everywhere, mobile-first layout, `lang` attribute set, `hreflang` if there is more than one language.
- Internal links between related pages with descriptive link text.

**Speed** - Core Web Vitals, measured on real mobile hardware

- LCP (largest contentful paint): 2.5 seconds or less
- INP (interaction to next paint): 200 milliseconds or less
- CLS (cumulative layout shift): 0.1 or less

The performance budget in `references/techniques.md` says how to keep animation-heavy pages inside these.

## Structured data

Add JSON-LD using schema.org types so machines know what the page is about, not just what words are on it.

- Common types: `Organization`, `WebSite`, `BreadcrumbList`, `Article`, `Product`, `SoftwareApplication`, `FAQPage`, `HowTo`, `LocalBusiness`, `Person`, `Event`.
- The markup has to match what is visible on the page. Marking up content that is not there is a policy violation and gets ignored or penalised.
- Validate with Google's Rich Results Test and the schema.org validator.
- Structured data describes the page to machines; it does not guarantee a rich result. Search engines choose which types they display and change this over time, so do not promise the user a specific snippet.

## AEO: being the answer

Answer engines lift a short passage that directly answers a question. Write so there is one to lift.

- Use the real question as a heading, phrased the way people ask it.
- Put a direct, complete answer in the first sentence or two under it (around 40-60 words), then the detail.
- Match the shape of the answer to the question: steps as a numbered list, comparisons as a table, definitions as a single clear sentence.
- Include an FAQ section built from questions people actually ask (support inbox, sales calls, "People also ask"), not invented ones.
- Keep each answer self-contained. A passage that only makes sense after reading the previous three paragraphs cannot be quoted.

## GEO: being cited by AI

Generative engines assemble an answer from passages they can understand and trust, then cite some of the sources. Published research on GEO found that adding citations, quotations from relevant sources and statistics made content noticeably more likely to appear in generated answers, while keyword stuffing did not help.

**Content**

- Be specific. Concrete facts, numbers with their source, dates, named examples. Vague marketing copy gives a model nothing to cite.
- Publish something original where possible: data, a benchmark, a worked example, a clear opinion with reasons.
- Write in self-contained chunks: each section states its subject by name instead of leaning on "it" and "this" from earlier.
- Show dates, and keep important pages current.

**Entity clarity**

- Say plainly who is behind the site and what the product is, in the same words everywhere: home page, about page, footer, structured data, and profiles elsewhere on the web.
- Give real about, contact and author pages. Trust signals matter more when a machine is choosing whom to quote.

**Access**

- Do not put the content that should be found behind a login, an interstitial or a script.
- `robots.txt` controls which AI crawlers may fetch the site. Vendors publish separate user agents for search-style retrieval and for model training (for example OpenAI's `OAI-SearchBot` and `GPTBot`, Anthropic's `ClaudeBot`, `PerplexityBot`, and Google's `Google-Extended` token). Names change, so check each vendor's documentation, and let the user decide which to allow: blocking retrieval crawlers removes the site from those AI answers.
- `llms.txt`: a proposed convention, a markdown file at `/llms.txt` that summarises the site and links to its key pages in a form that is easy for a model to read. It is cheap to add and several of the reference sites ship one, but it is not a standard every engine reads, so treat it as an extra and not a substitute for good HTML.

## Showpiece design without losing findability

- Keep words as real text in the DOM. If a headline is drawn in WebGL, also have it in the HTML (visually hidden duplicates are acceptable when they match exactly).
- Reveal animations start from a visible state unless JavaScript has loaded: add the "hidden" class with script, not in the base CSS.
- Load 3D scenes, shaders and video after the main content has painted, and give them a poster or placeholder with reserved dimensions so nothing shifts.
- Scroll effects must not break the basics: anchor links, the back button, keyboard scrolling, find-in-page.
- Respect `prefers-reduced-motion`.
- Fonts: preload the one or two that matter, use `font-display: swap`, and avoid layout shift from late-loading fonts.

## Pre-ship checks

- View the page source (not the inspector): are the headline, copy and links in the HTML?
- Load the page with JavaScript disabled: is it still readable?
- Run Lighthouse on mobile for performance, SEO and accessibility; fix what it flags.
- Run the structured data through the Rich Results Test.
- Open `/robots.txt` and `/sitemap.xml` directly.
- Paste the URL into a chat app or a share-preview tool: do the title, description and image look right?
- Check titles and descriptions are unique across pages.

Report results to the user plainly, including anything that could not be checked from here (search console data, real-user metrics).

## What not to do

- Keyword stuffing, hidden text, or pages written for crawlers and not for people.
- Structured data that does not match the visible page, or fake reviews and ratings.
- Mass-produced filler pages to capture queries.
- Promising rankings or citations. These can be improved, not guaranteed.
