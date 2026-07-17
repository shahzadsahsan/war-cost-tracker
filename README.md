# missilelago.com — what this is

**Website:** https://www.missilelago.com

A site that shows what the U.S. war with Iran is costing — in dollars —
and what those same dollars could have paid for at home. Swipe-through
cards. One comparison at a time.

If you got a text from me with a link and are wondering what it is:
this is it.

---

## Why I made it

The numbers coming out of Washington are big and abstract. "Billions"
stops meaning anything. One Tomahawk missile costs $2.5 million. That
same $2.5 million is 38 teacher salaries for a year. Or 623,441 school
lunches. Or 25 affordable homes. The cards just do that math, over and
over, with real figures.

Every number on the site comes from an official source — the Defense
Department, the Congressional Budget Office, the Congressional Research
Service, or policy shops like CSIS and AEI. Each card lists its sources.
Nothing is made up. No "economic impact" inflation — just direct,
trackable spending.

See `/methodology` on the site for the full explanation of how we count
and what we deliberately exclude. See `/sources` for the complete
source index.

## How often it updates

Every **2 weeks during active military operations**, monthly when things
are quieter. Each refresh is logged in `CHANGELOG.md` with old value,
new value, and the source that moved it. If you find a number that looks
wrong, tell me what source says otherwise and I'll check.

---

## What it doesn't do

- It doesn't take a side on whether the war should be happening.
- It doesn't tell you how to vote.
- It doesn't ask for money or sign-ups.
- It doesn't argue with you.

It just shows receipts.

---

## The numbers, in plain English (as of April 17, 2026)

- **Total U.S. direct war cost so far:** about **$60.4 billion**, since
  April 2024 when the first Israel aid package was signed.
- **The active strike phase** (Operation Epic Fury, Feb 28 – Apr 8)
  cost around **$25 billion** — roughly $625 million a day for 40 days.
- **A ceasefire started April 8.** It's shaky. A naval blockade of
  Iran was announced April 13. We're still spending about $300 million
  a day keeping three aircraft carriers in the region.
- **850 Tomahawk missiles** have been fired — about 25% of the entire
  U.S. stockpile. It will take 2–3 years to replace them.
- **15 U.S. service members** have been killed, 538 wounded, 17 U.S.
  bases hit by Iranian strikes.

If one of those numbers goes up or down, the site gets updated.

---

## Who's asking me about this

If you're family: thanks for clicking. The short version of what I do
is I build websites that turn complicated stuff into something you can
read on your phone in 90 seconds. This is one of those.

If you don't like the politics of it, that's fair — but the numbers
are the numbers, and they're public. I'd rather people know what their
tax dollars bought than not know.

If you want to talk about it, call me.

---

## For developers

<details>
<summary>Technical stuff (click to expand)</summary>

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind v4.
framer-motion for card transitions. All static — no database, no auth,
no backend.

### Run locally

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
npm start      # run production build
```

### Deploy

```bash
npx vercel@latest --yes --prod --scope shahzadsahsans-projects
```

Deploys to `www.missilelago.com` (aliased).

### Data layer

- `src/lib/cards.ts` — the **live** card data the UI reads. Edit here
  to change numbers.
- `src/data/*.json` — reference data + provenance. See `src/data/README.md`.
- `CHANGELOG.md` — every data refresh is logged here with sources.

### Update the numbers

See `CHANGELOG.md` for the verification-first workflow. Short version:
research from primary sources → flag outliers → edit `src/lib/cards.ts`
constants → `npm run build` → deploy.

</details>
