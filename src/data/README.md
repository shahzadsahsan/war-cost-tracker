# src/data — reference JSON

These files are **source-of-truth reference data**, not runtime inputs.

The live UI reads hardcoded constants from `src/lib/cards.ts`. These JSON
files exist to:

1. Document where each number came from (sources, URLs, dates)
2. Give future research sessions a single place to diff against
3. Back the top-level `CHANGELOG.md` with structured provenance

**If you change a value here, also change the matching constant in
`src/lib/cards.ts`.** They will drift otherwise — and the UI wins.

A future refactor (see the phased-burn-rate prompt in `CHANGELOG.md`)
may migrate the app to read these files directly. Until then, treat
them as a research ledger.

## Files

| File | Contents |
|---|---|
| `war-costs.json` | Meta (anchor, burn rate), costBreakdown line items, weaponCosts, munitions, casualties |
| `timeline.json` | Event-by-event chronology with cumulative cost markers |
| `comparisons.json` | War-vs-domestic ratio definitions + domesticCosts reference table |
| `doge-cuts.json` | DOGE program cut tracking (separate from war cost) |
