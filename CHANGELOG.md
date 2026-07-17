# Changelog

All notable changes to the war cost tracker data layer.

## [2026-04-16] Data Refresh — Primary Source Rebuild

### Context
Last refresh was 2026-03-31, pre-ceasefire. Upstream `koverda/iranwarcost.com` GitHub repo last updated 2026-03-05 and appears stalled at the Mar 4 anchor, so this pass is a rebuild from primary sources rather than an upstream sync. Scope: `src/data/war-costs.json`, `src/data/timeline.json`, `src/data/comparisons.json`, `cards-edit.csv`. `doge-cuts.json` left alone (no new DOGE activity in window).

### Meta changes
- **Anchor date:** 2026-03-04 → **2026-04-16**
- **Anchor amount:** $35.73B → **$60.13B** (sum of revised line items; within AEI's $22.3–31B incremental range layered on $29B pre-Epic-Fury baseline)
- **Burn rate:** Flat `{low: 180M, mid: 220M, high: 280M}` → **`{low: 300M, mid: 500M, high: 900M}`** with explicit `context` note that the band reflects Epic Fury surge tempo. Old numbers materially understated actual spending rate.
  - Source: CSIS (Cancian) cites ~$500M/day average during active strikes. AEI's Apr 8 estimate implies ~$625–875M/day for the 40-day campaign. Pre-surge baseline was ~$26M/day.
  - **Known limitation:** flat band misrepresents pre-Feb-28 baseline. A phased burn-rate model upgrade is pending.

### Cost breakdown — line-item changes

| # | Entry | Before | After | Why |
|---|---|---|---|---|
| 5 | Op. Midnight Hammer | $400M | **$200M** | CRS IN12571 + CenterSquare open-source analysis: 14 GBU-57 + 25 Tomahawks + 7 B-2 sorties totals closer to $150–200M |
| 9 | Op. Epic Fury | $4.3B (3-day framing) | **$25B** (full 40-day campaign through Apr 8 ceasefire) | Replaced speculative 3-day estimate with AEI low-end of $22.3–31B range |
| 10 | Iranian strikes on US equipment | $1.9B single line | Split into 3 lines totaling **$3.3B** | Damage expanded materially after Mar 4 snapshot |
| 10a | Radars destroyed | — | **$2.0B** | AN/FPS-132 ($1.1B) + 4× AN/TPY-2 ($485M each replacement) |
| 10b | USS Ford + E-3 AWACS | — | **$1.0B** | E-3 Sentry >$700M replacement (hit at Prince Sultan Mar 27), USS Ford repairs ~$300M |
| 10c | Aircraft & misc | — | **$300M** | 3× F-15E ($282M replacement), 16× MQ-9 Reapers, refueler damage |
| 11 | Post-ceasefire theater posture (Apr 8–16) | — | **$2.5B** | NEW: 3 CSG + 2 ARG + blockade prep, ~$300M/day × 8 days |

Unchanged (verified and sources intact): H.R.8034 ($17.23B), True Promise II ($600M), FY25 FMF ($3.3B), Twelve-Day War air defense ($3.5B), Rough Rider ($1.5B), FY25 drawdown ($1B), Theater Force Presence 2 CSG ($2B).

Every changed entry now carries a `sourceUrl` and a `note` field where judgment calls were made.

### Weapons

| Weapon | Unit cost before | After | Fired before | After | Source |
|---|---|---|---|---|---|
| Tomahawk | $2.2M | **$2.5M** (FY26 procurement) | 850 | 850 (unchanged) | DoD FY26 P-1 |
| THAAD | $12.7M | $12.77M | 92 | 92 (Twelve-Day War only; Epic Fury classified) | DoD FY26 P-1 |
| SM-3 Block IIA | $27.9M | $27.9M | 45 | **243** | JINSA + Military Times (45 Twelve-Day + 198 Epic Fury first 16 days) |
| Patriot PAC-3 MSE | $4.2M | **$5.0M** | 402 | 402 | Lockheed/Army Sep 2025 $9.8B / 1,970 contract |
| B-2 flight hour | $150,000 | $150,741 | — | — | CenterSquare FY25 |

**Biggest weapon-data correction:** SM-3 fired jumped 45 → 243. Our prior figure captured only the Twelve-Day War subset and missed Epic Fury's 198 first-16-days expenditure (~40% of pre-war SM-3 stockpile).

### Timeline (`timeline.json`)
Existing events renumbered where needed. Added:
- **2026-03-15** — CSIS Day-12 Cost Update ($16.5B) with 319 Tomahawk correction
- **2026-03-27** — USS Ford damaged + E-3 AWACS hit at Prince Sultan AB
- **2026-04-07** — Pentagon $200B supplemental request (not counted in tracker — not appropriated)
- **2026-04-08** — Ceasefire: Epic Fury active ops end after 40 days (Pakistan-mediated)
- **2026-04-13** — Islamabad Talks fail; Trump declares naval blockade
- **2026-04-16** — Current status anchor

Equipment-destroyed event at 2026-03-04 rewritten with expanded radar loss description.

### Casualties (new `casualties` block in `war-costs.json`)
- 15 US killed, 538 wounded, 17 US sites hit (per Wikipedia + Irish Times Apr 7)
- Previously implicit in timeline only; now a structured field for UI surfacing if desired.

### Comparisons (`comparisons.json`)
All 7 existing ratios recomputed with new unit costs and war totals. Added 1 new comparison: `sm3-vs-healthcare` (243 SM-3 × $27.9M = $6.78B vs. healthcare covered). Daily-war-cost comparisons now use $500M/day mid rather than $220M/day, with labels updated to "Epic Fury tempo" where honest.

### Cards (`cards-edit.csv`)
51 cards → 53 cards. All dollar figures and derived counts updated for:
- Tomahawk $2.2M → $2.5M (and all derived ratios: 33,846 vaccines → 38,461, etc.)
- Patriot PAC-3 $4.2M → $5.0M
- 850-Tomahawk total $1.87B → $2.125B, 53 schools → 60 schools
- Medicaid/SNAP/Foreign-Aid Tomahawk ratios rebased
- Epic Fury "3 days / $4.3B" framing replaced with "40 days / $25B"
- F-15E "$180M original" replaced with "$282M F-15EX replacement cost"
- CSIS "319 Tomahawks in 6 days" figure surfaced in timeline and clinical-trials cards
- Receipt/mar-a-lago cards rebased to new cumulative total
- Added: `ceasefire-status-apr16` (current status)
- Added: `equipment-losses-split` (itemized $3.3B breakdown)

Card narrative/voice not rewritten — only derived math. Cards still in `YOUR_NOTES` column flag where updates happened.

### Sources added to `meta.sources`
- AEI (aei.org)
- JINSA Cost Estimates Report Jul 2025
- FPRI Iran Strike Analysis Mar 2026
- DoD FY2026 Budget Justification (P-1)
- Atlantic Council Iran War Tracker

### Known outliers / unresolved
- **THAAD Epic Fury count is classified.** JINSA estimates 150+ total across Twelve-Day War + Epic Fury. Our 92 is Twelve-Day War only; true cumulative is probably 110–150. Left at 92 with a note rather than guess.
- **Op. Rough Rider $1.5B** is the weakest-sourced remaining line item. USNI + NYT imply $1.0–1.5B for the 52-day campaign; $1.5B is defensible but not airtight.
- **Tomahawk cost basis:** tracker uses $2.5M FY26 procurement. CSIS implies $3.6M replacement when production lag is priced in. Procurement number is what Congress authorizes; replacement number is what Raytheon charges in a stressed supply chain. Procurement chosen for defensibility.
- **Casualty count** updated through Apr 14. Active blockade phase may produce additional incidents.
