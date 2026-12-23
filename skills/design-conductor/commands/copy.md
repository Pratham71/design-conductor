# copy

Writes or reviews the words, before the layout is fixed around them. Copy changes how a page reads more than any component does, and a layout designed around placeholder text has to be redone when the real text arrives.

```
/design-conductor copy the landing page
/design-conductor copy review the onboarding screens
/design-conductor copy the error and empty states
```

Load `design:ux-copy` for interface text, and `humanizer` for the last pass. Print `Skills loaded:`.

## Steps

1. **Collect the facts first.** Ask for what only the user knows, in one batch: what the product does in their words, who it is for, what it replaces, real numbers and names, price, and what must not be claimed. Read the brief, the README and any existing site.
2. **Decide the voice in one line**, from the brief's feel and the audience ("plain, a little dry, no exclamation marks"). One register for the whole page.
3. **Write in this order**, since each depends on the one before:
   - The one sentence that says what this is and who it is for.
   - The headline and subhead (the subhead in 20 words or fewer).
   - One primary call to action. One label for it, used everywhere on the page.
   - Section headings that could be read on their own and still tell the story.
   - Body copy, short.
   - Interface text: button labels, form labels, errors, empty states, confirmations.
4. **Check every line**:
   - Is it true, and can the user back it up? No invented statistics, customers, awards or quotes.
   - Would a person say it out loud? Cut "seamless", "elevate", "unleash", "next-generation".
   - Does an error say what happened and what to do next, without blaming the user?
   - Does a button say what it does ("Create invoice"), not "Submit"?
5. **Mark what is a draft.** Anything written without a fact from the user is labelled as a draft for them to confirm, in the output and in a comment in the code.
6. **Run `humanizer`** over the longer text, then show the copy as a list the user can edit, section by section.

## What it prints

```
Voice: plain, a little dry, second person
Headline: ...
Subhead: ...
Primary action: "Start a trial" (used in nav, hero, footer)
Sections: ...
Drafts to confirm: the "40% faster" claim, the testimonial names
```

## Limits to respect

- Never invent a testimonial, a customer logo, a number or a guarantee. Leave a marked gap and ask.
- Do not replace the user's existing factual copy without asking; improve around it.
- Real text stays real text in the page, in the DOM, so search engines and screen readers get it.
