# states

Designs the states a screen is in when things are not going well: loading, empty, wrong, slow, offline, too long. For product UI. Models and people both build the successful screen and stop, and the rest gets found later by a critique or a customer.

```
/design-conductor states the dashboard
/design-conductor states audit the checkout flow
```

`audit` reports which states exist and which are missing, and changes nothing.

## Steps

1. **List every piece of the screen that holds data or takes input**: each list, table, card, chart, form and action.
2. **For each one, go through the checklist** and mark it present, missing or not applicable:

| State | What to design |
|---|---|
| Loading | A skeleton in the shape of the real content. A spinner only for something under a second |
| Empty, first time | Says what will appear here and how to add the first one, with the action right there |
| Empty, after a filter | Says nothing matched, shows the filter, offers to clear it |
| Error | What happened, in plain words, and what to do next. Inline for forms; never only a colour |
| Partial | Some loaded, some failed: show what there is and mark what is missing |
| Success | A state, not a toast: the message in a live region, focus moved to it, and what happens next |
| Disabled | Why it is disabled, where a person can find out, not just greyed out |
| Slow or offline | What still works, what is waiting, and that nothing was lost |
| Undo | For anything destructive that can be undone, an undo within reach instead of a confirmation dialog |
| Too much | Long names, big numbers, 500 rows, a missing avatar, text in a longer language |
| No permission | What they cannot see and who can grant it |

3. **Design the missing ones in the project's own components and tokens.** Each state keeps the layout's shape so the screen does not jump when it resolves.
4. **Make them reachable.** A state nobody can trigger never gets reviewed: add a way to see each one in development (a query flag, a story, a fixture) and say how.
5. **Check each state** with the keyboard and at 390px, and that errors and status changes are announced to assistive tech.

## What it prints

```
Orders table: loading MISSING | empty-first pass | empty-filter MISSING | error MISSING | too much: breaks at 40-character names
Export button: disabled has no reason | success MISSING
Added: 5 states. See them at /orders?state=loading|empty|error
```

## Limits to respect

- Optimistic updates are for actions that almost always succeed and can be rolled back. Payments, irreversible deletions and anything the server decides get honest progress instead. See "Optimistic UI and perceived speed" in `references/techniques.md`.
- Do not invent error cases the product cannot have; ask what actually fails.
