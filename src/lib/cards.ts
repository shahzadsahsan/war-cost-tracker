export type CardFormat = 'square' | 'story';
export type CardCategory = 'weapon' | 'campaign' | 'doge' | 'daily';
export type CardStyle = 'default' | 'scoreboard' | 'receipt' | 'invoice' | 'maralago' | 'quote' | 'notification' | 'countdown' | 'amazon' | 'waffle' | 'timeline' | 'stacked' | 'beforeafter';

export interface Card {
  id: string;
  category: CardCategory;
  cardStyle?: CardStyle;       // visual format — default is the standard comparison card
  warEmoji: string;
  warLabel: string;
  warCost: number;
  warDetail?: string;
  kicker?: string;            // sardonic one-liner — OPTIONAL, some cards are stronger silent
  domesticEmoji: string;
  domesticLabel: string;
  domesticCount: number | string;
  domesticCostPer?: number;
  domesticDetail?: string;
  dogeNote?: string;
  separator?: string;          // override the random divider text
  swapAccent?: boolean;        // swap war/domestic highlight colors
  favorite?: boolean;          // front-loaded in the deck
  sources: { label: string; url?: string }[];
  // Special fields for aggregate card styles (receipt, invoice, maralago)
  lineItems?: { name: string; qty?: number | string; cost: string }[];
  compItems?: { name: string; cost: string }[];  // struck-through "comp'd" items on maralago card
  footerNote?: string;
  // Notification card fields
  notifications?: { app: string; emoji: string; message: string; ago: string }[];
  // Amazon card fields
  productName?: string;
  productSpecs?: string;
  recentPurchases?: string;
  alternatives?: { emoji: string; label: string; cost: string }[];
  // Waffle chart fields
  waffleSegments?: { label: string; cells: number; color: string }[];
  // Timeline fields
  timelineEvents?: { date: string; warEvent: string; domesticEvent: string }[];
  // Stacked bar fields
  stackedItems?: { label: string; count: number; color: string; unitCost: number }[];
  // Before/After fields
  beforeText?: string;
  afterText?: string;
  beforeValue?: string;
  afterValue?: string;
}

// ─── Weapon Unit Costs ──────────────────────────────────────
const TOMAHAWK     = 2_500_000;   // FY26 procurement (was 2.2M FY24); replacement cost ~$3.6M per CSIS
const THAAD        = 12_770_000;  // DoD FY26 P-1 (was 12.7M)
const SM3_IIA      = 27_900_000;
const PATRIOT_PAC3 = 5_000_000;   // Lockheed/Army Sep 2025 $9.8B/1,970 contract (was 4.2M)
const B2_HR        = 150_741;     // CenterSquare FY25 analysis (was 150K)
const CARRIER_DAY  = 6_500_000;
const F15EX        = 94_000_000;

// ─── Campaign-Level Costs (Pentagon-sourced) ─────────────────
const EPIC_FURY_PER_DAY = 1_880_000_000;
const EPIC_FURY_6_DAYS  = 11_300_000_000;

// ─── Domestic Unit Costs ─────────────────────────────────────
const TEACHER        = 65_000;
const NURSE          = 93_600;
const FIREFIGHTER    = 59_530;
const VACCINE_CHILD  = 65;
const WFP_MEAL       = 0.50;
const PEPFAR_TOTAL   = 7_100_000_000;
const SNAP_PERSON_YR = 2_244;
const CHIP_CHILD_YR  = 1_700;
const HEAD_START     = 12_000;
const PELL_GRANT     = 5_300;
const CLEAN_WATER    = 16;
const HOUSING_UNIT   = 100_000;
const HOMELESS_YR    = 16_479;
const SCHOOL_LUNCH   = 4.01;
const COLLEGE_YR     = 11_610;
const HEALTHCARE_YR  = 14_570;
const SCHOOL         = 35_000_000;

// ─── Budget Cut Figures ──────────────────────────────────────
const NIH_R01_GRANT    = 600_000;
const NIH_GRANTS_CUT   = 2_291;
const NIH_CUT_TOTAL    = 2_450_000_000;
const CLINICAL_TRIALS  = 383;
const SNAP_CUT         = 187_000_000_000;  // CBO-scored 10yr SNAP cut (enacted Jul 4 2025)
const MEDICAID_CUT     = 911_000_000_000;  // CBO-scored 10yr Medicaid cut (enacted Jul 4 2025)
const EPA_BUDGET       = 6_100_000_000;    // EPA annual budget before cuts
// SSA: 7,000 workers fired, 10→4 regional offices (executive action)
const FOREIGN_AID_CUT  = 12_700_000_000;   // documented USAID/State Dept rescissions ($3.9B FY24 + $8.8B FY25)
const CLEAN_ENERGY_CUT = 540_000_000_000;  // IRA clean energy credits repealed (10yr, signed law)
const CFPB_CUT         = 339_000_000;      // CFPB funding cut + 90% staff fired
const USDA_LOCAL_FOOD  = 1_160_000_000;    // USDA local food programs canceled
const FEMA_WITHHELD    = 10_900_000_000;   // FEMA disaster reimbursements withheld from 45 states (exec action)

// ─── Firing Rates (Operation Epic Fury averages) ─────────────
// 850 Tomahawks in ~96 hours = ~212/day = ~9/hour
// 92 THAAD interceptors in ~96 hours = ~23/day
// 402 Patriot PAC-3 in ~96 hours = ~100/day = ~4/hour

function n(x: number) { return Math.floor(x); }

// DoD source URLs
const DOD_PROCUREMENT = 'https://www.gao.gov/products/gao-24-106831';
const BLS = 'https://www.bls.gov/ooh/';
const MILITARY_TIMES = 'https://www.militarytimes.com/';
const CSIS_EPIC_FURY = 'https://www.csis.org/analysis/37-billion-estimated-cost-epic-furys-first-100-hours';

export const ALL_CARDS: Card[] = [

  // ── SINGLE WEAPON COMPARISONS ─────────────────────────────

  {
    id: 'tomahawk-vaccines',
    category: 'weapon',
    favorite: true,
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    // NO KICKER — 33,846 speaks for itself
    domesticEmoji: '💉',
    domesticLabel: 'children fully vaccinated',
    domesticCount: n(TOMAHAWK / VACCINE_CHILD),
    domesticCostPer: VACCINE_CHILD,
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'CDC VFC Price List 2024', url: 'https://www.cdc.gov/vaccines/programs/vfc/awardees/vaccine-management/price-list/index.html' },
    ],
  },

  {
    id: 'tomahawk-teachers',
    category: 'weapon',
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    // kicker removed — card speaks for itself
    domesticEmoji: '👩‍🏫',
    domesticLabel: 'teacher salaries, one full year',
    domesticCount: n(TOMAHAWK / TEACHER),
    domesticCostPer: TEACHER,
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'BLS Occupational Outlook 2024', url: 'https://www.bls.gov/ooh/education-training-and-library/high-school-teachers.htm' },
    ],
  },

  {
    id: 'tomahawk-school-lunches',
    category: 'weapon',
    favorite: true,
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    kicker: 'Mach 0.75, 1,000-mile range',
    domesticEmoji: '🍎',
    domesticLabel: 'school lunches served',
    domesticCount: n(TOMAHAWK / SCHOOL_LUNCH),
    domesticCostPer: SCHOOL_LUNCH,
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'USDA FNS Reimbursement Rates FY2024', url: 'https://www.fns.usda.gov/cn/rates-reimbursement' },
    ],
  },

  // DROPPED: tomahawk-nurses (23 nurses — weak number)
  // DROPPED: tomahawk-water (137,500 — weak framing)

  // ── CONVERTED: bigger weapon systems for variety ──────────

  {
    id: 'thaad-homes',
    category: 'weapon',
    warEmoji: '🛡️',
    warLabel: '1 THAAD Interceptor',
    warCost: THAAD,
    // kicker removed — restates warCost
    domesticEmoji: '🏠',
    domesticLabel: 'affordable homes built',
    domesticCount: n(THAAD / HOUSING_UNIT),
    domesticCostPer: HOUSING_UNIT,
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'NAHB Cost of Construction 2024', url: 'https://www.nahb.org/news-and-economics/housing-economics' },
    ],
  },

  {
    id: 'hour-epic-fury-college',
    category: 'campaign',
    warEmoji: '⏱️',
    warLabel: '1 Hour of Operation Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY / 24),
    domesticEmoji: '🎓',
    domesticLabel: 'full years of in-state college tuition',
    domesticCount: n((EPIC_FURY_PER_DAY / 24) / COLLEGE_YR),
    domesticCostPer: COLLEGE_YR,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'College Board Pricing 2024-25', url: 'https://research.collegeboard.org/trends/college-pricing' },
    ],
  },

  {
    id: 'carrier-day-snap',
    category: 'weapon',
    warEmoji: '🚢',
    warLabel: 'Deploying 1 Aircraft Carrier per Day',
    warCost: CARRIER_DAY,
    domesticEmoji: '🛒',
    domesticLabel: 'people on food stamps for a year',
    domesticCount: n(CARRIER_DAY / SNAP_PERSON_YR),
    domesticCostPer: SNAP_PERSON_YR,
    sources: [
      { label: 'Navy Carrier Operating Costs FY2024', url: 'https://www.navy.mil/' },
      { label: 'USDA ERS SNAP Data 2024', url: 'https://www.ers.usda.gov/topics/food-nutrition-assistance/supplemental-nutrition-assistance-program-snap/' },
    ],
  },

  {
    id: 'tomahawk-wfp',
    category: 'weapon',
    favorite: true,
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    // NO KICKER — 4,400,000 meals speaks for itself
    domesticEmoji: '🍲',
    domesticLabel: 'meals for people in food crisis',
    domesticCount: n(TOMAHAWK / WFP_MEAL),
    domesticCostPer: WFP_MEAL,
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'WFP USA Cost Per Meal 2024', url: 'https://www.wfpusa.org/' },
    ],
  },

  // ── THAAD — ~23 fired per day ─────────────────────────────

  {
    id: 'thaad-headstart',
    category: 'weapon',
    warEmoji: '🛡️',
    warLabel: '1 THAAD Interceptor',
    warCost: THAAD,
    kicker: 'we fired ~23 of these per day',
    domesticEmoji: '🧒',
    domesticLabel: 'kids in Head Start for a year',
    domesticCount: n(THAAD / HEAD_START),
    domesticCostPer: HEAD_START,
    sources: [
      { label: 'JINSA Iran Strike Analysis 2025', url: 'https://jinsa.org/jinsa_report/operation-epic-fury/' },
      { label: 'ACF Head Start FY2024', url: 'https://www.acf.hhs.gov/ohs' },
    ],
  },

  {
    id: 'thaad-snap',
    category: 'weapon',
    warEmoji: '🛡️',
    warLabel: '1 THAAD Interceptor',
    warCost: THAAD,
    kicker: '$12.7M, mid-air, in seconds',
    domesticEmoji: '🛒',
    domesticLabel: 'people fed for a year on food stamps',
    domesticCount: n(THAAD / SNAP_PERSON_YR),
    domesticCostPer: SNAP_PERSON_YR,
    sources: [
      { label: 'JINSA Iran Strike Analysis 2025', url: 'https://jinsa.org/jinsa_report/operation-epic-fury/' },
      { label: 'USDA ERS SNAP 2024', url: 'https://www.ers.usda.gov/topics/food-nutrition-assistance/supplemental-nutrition-assistance-program-snap/' },
    ],
  },

  // ── SM-3 ───────────────────────────────────────────────────

  {
    id: 'sm3-healthcare',
    category: 'weapon',
    warEmoji: '🚀',
    warLabel: '1 SM-3 Block IIA Interceptor',
    warCost: SM3_IIA,
    kicker: 'exo-atmospheric intercept, Mach 13.5',
    domesticEmoji: '🏥',
    domesticLabel: "Americans' healthcare covered for a year",
    domesticCount: n(SM3_IIA / HEALTHCARE_YR),
    domesticCostPer: HEALTHCARE_YR,
    sources: [
      { label: 'DoD Budget Justification FY2025', url: 'https://comptroller.defense.gov/Budget-Materials/' },
      { label: 'CMS Health Expenditures 2023', url: 'https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data' },
    ],
  },

  // ── PATRIOT PAC-3 — ~100 fired per day ─────────────────────

  {
    id: 'patriot-pell',
    category: 'weapon',
    warEmoji: '🛡️',
    warLabel: '~100 Patriot PAC-3 Interceptors (1 day)',
    warCost: PATRIOT_PAC3 * 100,
    kicker: 'we fired ~100 of these per day',
    domesticEmoji: '🎓',
    domesticLabel: 'Pell Grants for college students',
    domesticCount: n((PATRIOT_PAC3 * 100) / PELL_GRANT),
    domesticCostPer: PELL_GRANT,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'Dept of Ed Pell Grant AY2023-24', url: 'https://studentaid.gov/understand-aid/types/grants/pell' },
    ],
  },

  // ── CAMPAIGN-LEVEL ──────────────────────────────────────────

  {
    id: '850-tomahawks-schools',
    category: 'campaign',
    favorite: true,
    warEmoji: '🚀',
    warLabel: '850 Tomahawks Fired',
    warCost: TOMAHAWK * 850,
    kicker: '17% of the entire US Tomahawk stockpile — this is the actual number fired',
    domesticEmoji: '🏫',
    domesticLabel: 'public schools that could be built',
    domesticCount: n((TOMAHAWK * 850) / SCHOOL),
    domesticCostPer: SCHOOL,
    sources: [
      { label: 'Stars & Stripes Mar 30 2026', url: 'https://www.stripes.com/' },
      { label: 'NCES School Construction Report 2024', url: 'https://nces.ed.gov/' },
    ],
  },


  {
    id: 'epic-fury-3days-headstart',
    category: 'campaign',
    favorite: true,
    warEmoji: '💥',
    warLabel: 'First 3 Days of Epic Fury',
    warCost: EPIC_FURY_PER_DAY * 3,
    kicker: 'three days, five point six billion',
    domesticEmoji: '🧒',
    domesticLabel: 'children in Head Start for a year',
    domesticCount: n((EPIC_FURY_PER_DAY * 3) / HEAD_START),
    domesticCostPer: HEAD_START,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate Mar 2026', url: CSIS_EPIC_FURY },
      { label: 'ACF Head Start FY2024', url: 'https://www.acf.hhs.gov/ohs' },
    ],
  },

  {
    id: 'carrier-day-firefighters',
    category: 'daily',
    warEmoji: '⚓',
    warLabel: 'Deploying 1 Aircraft Carrier per Day',
    warCost: CARRIER_DAY,
    // kicker removed — editorial filler
    domesticEmoji: '🚒',
    domesticLabel: 'firefighter salaries for one year',
    domesticCount: n(CARRIER_DAY / FIREFIGHTER),
    domesticCostPer: FIREFIGHTER,
    sources: [
      { label: 'CRS Navy Ship Operating Costs 2024', url: 'https://crsreports.congress.gov/' },
      { label: 'BLS Firefighters 2024', url: 'https://www.bls.gov/ooh/protective-service/firefighters.htm' },
    ],
  },

  {
    id: 'b2-sortie-chip',
    category: 'weapon',
    warEmoji: '✈️',
    warLabel: '1 B-2 Bomber (30hr mission)',
    warCost: B2_HR * 30,
    kicker: 'one round trip from Diego Garcia',
    domesticEmoji: '👶',
    domesticLabel: "kids on children's health insurance for a year",
    domesticCount: n((B2_HR * 30) / CHIP_CHILD_YR),
    domesticCostPer: CHIP_CHILD_YR,
    sources: [
      { label: 'USAF B-2 Fact Sheet', url: 'https://www.af.mil/About-Us/Fact-Sheets/Display/Article/104482/b-2-spirit/' },
      { label: 'CMS CHIP Enrollment FY2024', url: 'https://www.medicaid.gov/chip/index.html' },
    ],
  },

  {
    id: 'f15ex-homeless',
    category: 'weapon',
    warEmoji: '✈️',
    warLabel: '1 F-15EX Fighter Jet',
    warCost: F15EX,
    // kicker removed — unverified friendly fire claim
    domesticEmoji: '🏠',
    domesticLabel: 'people housed for a full year',
    domesticCount: n(F15EX / HOMELESS_YR),
    domesticCostPer: HOMELESS_YR,
    sources: [
      { label: 'Air & Space Forces Magazine 2024', url: 'https://www.airandspaceforces.com/' },
      { label: 'Natl Alliance to End Homelessness', url: 'https://endhomelessness.org/' },
    ],
  },

  // ── FLIPPED: "What the cuts could buy" ─────────────────────

  {
    id: 'pepfar-vs-epic-fury',
    category: 'doge',
    favorite: true,
    warEmoji: '🎗️',
    warLabel: 'PEPFAR Frozen (~$3.5B disrupted)',
    warCost: 3_500_000_000,
    kicker: 'credited with saving 25 million lives and 20.6 million on treatment right now',
    domesticEmoji: '💣',
    domesticLabel: 'days of Operation Epic Fury at $1.88B/day',
    domesticCount: '~2',
    sources: [
      { label: 'KFF PEPFAR Status Report 2025', url: 'https://www.kff.org/global-health-policy/the-trump-administrations-foreign-aid-review-status-of-pepfar/' },
      { label: 'UNAIDS Impact of US Funding Cuts 2025', url: 'https://www.unaids.org/en/impact-US-funding-cuts' },
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
    ],
  },

  // ── BUDGET CUTS vs WAR COSTS — enacted/executive action only ──

  {
    id: 'epic-fury-day-nih-grants',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '1 Day of Epic Fury',
    warCost: EPIC_FURY_PER_DAY,
    // kicker removed
    domesticEmoji: '🔬',
    domesticLabel: 'NIH research grants funded for a year',
    domesticCount: n(EPIC_FURY_PER_DAY / NIH_R01_GRANT),
    domesticCostPer: NIH_R01_GRANT,
    sources: [
      { label: 'Military Times Mar 12 2026', url: MILITARY_TIMES },
      { label: 'NIH Data Book FY2023', url: 'https://report.nih.gov/nihdatabook/' },
    ],
  },

  {
    id: '30hrs-vs-nih-terminated',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '~30 Hours of Epic Fury',
    warCost: NIH_CUT_TOTAL,
    // kicker removed
    domesticEmoji: '🧬',
    domesticLabel: 'NIH grants terminated in 2025',
    domesticCount: NIH_GRANTS_CUT.toLocaleString(),
    sources: [
      { label: 'Military Times Mar 2026', url: MILITARY_TIMES },
      { label: 'PNAS NIH Terminations 2025', url: 'https://www.pnas.org/doi/10.1073/pnas.2527755123' },
    ],
  },


  {
    id: 'epic-fury-day1-pepfar',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: 'Day 1 of Operation Epic Fury',
    warCost: 1_500_000_000,
    kicker: 'Day 1 alone cost $1.5B. PEPFAR saves 25 million lives for $7.1B a year.',
    domesticEmoji: '🎗️',
    domesticLabel: 'of PEPFAR\'s annual budget — now frozen',
    domesticCount: '21%',
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate Mar 2026', url: CSIS_EPIC_FURY },
      { label: 'KFF PEPFAR Status Report 2025', url: 'https://www.kff.org/global-health-policy/fact-sheet/the-u-s-presidents-emergency-plan-for-aids-relief-pepfar/' },
    ],
  },

  {
    id: '5197-munitions-water',
    category: 'campaign',
    warEmoji: '💣',
    warLabel: '1,344 Missiles in 96 Hours',
    warCost: 850 * TOMAHAWK + 402 * PATRIOT_PAC3 + 92 * THAAD,
    // NO KICKER — the numbers are staggering enough
    domesticEmoji: '💧',
    domesticLabel: 'people given clean water for a year',
    domesticCount: `${((850 * TOMAHAWK + 402 * PATRIOT_PAC3 + 92 * THAAD) / CLEAN_WATER / 1_000_000).toFixed(0)}M`,
    sources: [
      { label: 'FPRI Iran Strike Analysis Mar 2026', url: 'https://www.fpri.org/' },
      { label: 'World Bank Water Report 2023', url: 'https://www.worldbank.org/en/topic/water' },
    ],
  },


  {
    id: 'clinical-trials-vs-tomahawks',
    category: 'doge',
    warEmoji: '🚀',
    warLabel: '400+ Tomahawks (Week 1)',
    warCost: 400 * TOMAHAWK,
    separator: 'paid for by',
    swapAccent: true,
    domesticEmoji: '💊',
    domesticLabel: 'clinical trials interrupted by NIH cuts',
    domesticCount: CLINICAL_TRIALS,
    sources: [
      { label: 'GovFacts Congressional Tracker 2026', url: 'https://govfacts.org/' },
      { label: 'CBS News NIH Cuts 2025', url: 'https://www.cbsnews.com/news/nih-cuts-impact-research-2025/' },
    ],
  },

  // ── NEW: MORE BUDGET CUT CARDS ─────────────────────────────


  {
    id: 'medicaid-cut-vs-defense-growth',
    category: 'doge',
    favorite: true,
    warEmoji: '🛡️',
    warLabel: 'Defense Budget — $1.04 Trillion (FY2026)',
    warCost: 1_040_000_000_000,
    kicker: 'same bill that funded this cut $911B from Medicaid',
    domesticEmoji: '🏥',
    domesticLabel: 'cut from Medicaid over 10 years — signed the same day',
    domesticCount: '$911B',
    sources: [
      { label: 'CBO Medicaid Spending Projections 2025', url: 'https://www.cbo.gov/topics/health-care/medicaid' },
      { label: 'NPR Trump FY2027 Defense Budget', url: 'https://www.npr.org/2026/04/03/nx-s1-5772701/trump-budget-defense-spending' },
      { label: 'Breaking Defense Reconciliation 2025', url: 'https://breakingdefense.com/2025/04/150b-defense-boost-in-reconciliation-bill-to-immediately-go-towards-golden-dome-shipbuilding/' },
    ],
  },

  {
    id: 'snap-cut-vs-epic-fury',
    category: 'doge',
    warEmoji: '🛒',
    warLabel: 'SNAP Cut — $187B over 10 years',
    warCost: SNAP_CUT,
    kicker: 'at current pace, the war costs this much in ~100 days',
    domesticEmoji: '💣',
    domesticLabel: 'days of Epic Fury at $1.88B/day to equal the SNAP cut',
    domesticCount: '~100',
    sources: [
      { label: 'CBPP SNAP Analysis 2025', url: 'https://www.cbpp.org/research/food-assistance/snap-is-effective-and-efficient' },
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
    ],
  },

  // ── MORE BUDGET CUT CARDS — Trump 2nd Term ─────────────────


  {
    id: 'foreign-aid-in-tomahawks',
    category: 'doge',
    warEmoji: '🌍',
    warLabel: 'Foreign Aid Rescinded ($12.7B)',
    warCost: FOREIGN_AID_CUT,
    kicker: 'USAID shut down, 5,000+ contracts terminated',
    domesticEmoji: '🚀',
    domesticLabel: 'Tomahawk missiles — that\'s what $12.7B in foreign aid buys',
    domesticCount: n(FOREIGN_AID_CUT / TOMAHAWK),
    domesticCostPer: TOMAHAWK,
    sources: [
      { label: 'Brookings USAID Dismantling 2025', url: 'https://www.brookings.edu/articles/the-dismantling-of-usaid/' },
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
    ],
  },

  // ── RESEARCH-BACKED CUTS — signed/enacted ─────────────────

  // REMOVED: clean-energy-in-tomahawks — no war connection, same number both sides

  {
    id: 'fema-canceled-vs-epic-fury',
    category: 'campaign',
    favorite: true,
    warEmoji: '💥',
    warLabel: '6 Days of Epic Fury',
    warCost: EPIC_FURY_6_DAYS,
    separator: 'paid for by removing',
    swapAccent: true,
    // no kicker — the numbers speak
    domesticEmoji: '🌀',
    domesticLabel: 'FEMA disaster reimbursements withheld from 45 states',
    domesticCount: `−$${(FEMA_WITHHELD / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'E&E News FEMA Cancellations 2025', url: 'https://www.eenews.net/articles/fema-canceled-11b-in-disaster-payments-to-states/' },
    ],
  },

  {
    id: 'cfpb-vs-epic-fury',
    category: 'doge',
    warEmoji: '💥',
    warLabel: '~4 Hours of Epic Fury',
    warCost: CFPB_CUT,
    kicker: 'the CFPB returned $21B to scammed consumers. It cost $339M/year to run. Gone.',
    separator: 'that\'s the same as',
    swapAccent: true,
    domesticEmoji: '🏦',
    domesticLabel: 'CFPB annual budget — 90% of staff fired',
    domesticCount: '−$339M',
    sources: [
      { label: 'CBS News CFPB Cuts 2025', url: 'https://www.cbsnews.com/news/trump-administration-cutting-nearly-90-percent-consumer-financial-protection-bureau/' },
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
    ],
  },


  {
    id: 'epic-fury-vs-usda-food',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '15 Hours of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * (15 / 24)),
    separator: 'this was the actual cut',
    swapAccent: true,
    domesticEmoji: '🌾',
    domesticLabel: 'USDA local food programs — fresh food to schools and food banks, gone',
    domesticCount: `−$${(USDA_LOCAL_FOOD / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'CNBC USDA Cuts 2025', url: 'https://www.cnbc.com/2025/03/11/usda-cuts-over-1-billion-in-funding-for-schools-local-food-purchases.html' },
    ],
  },


  // REMOVED: score-war-vs-fema — per user request


  // ════════════════════════════════════════════════════════════════
  // ── RECEIPT CARD — "Department of War" ─────────────────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'receipt-dept-of-war',
    category: 'campaign',
    cardStyle: 'receipt',
    favorite: true,
    warEmoji: '🧾',
    warLabel: 'Department of War — Receipt',
    warCost: 850 * TOMAHAWK + 92 * THAAD + 402 * PATRIOT_PAC3 + 48 * SM3_IIA + CARRIER_DAY * 6 + B2_HR * 30,
    domesticEmoji: '👩‍🏫',
    domesticLabel: 'teacher salaries for one year',
    domesticCount: n((850 * TOMAHAWK + 92 * THAAD + 402 * PATRIOT_PAC3 + 48 * SM3_IIA + CARRIER_DAY * 6 + B2_HR * 30) / TEACHER),
    domesticCostPer: TEACHER,
    lineItems: [
      { name: 'Tomahawk Missile', qty: 850, cost: '$1.87B' },
      { name: 'THAAD Interceptor', qty: 92, cost: '$1.17B' },
      { name: 'PAC-3 Interceptor', qty: 402, cost: '$1.69B' },
      { name: 'SM-3 Block IIA', qty: 48, cost: '$1.34B' },
      { name: 'Carrier Strike Group (6 days)', cost: '$39M' },
      { name: 'B-2 Sorties (est.)', cost: '$4.5M' },
    ],
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'BLS Teachers 2024', url: BLS },
    ],
  },


  // ════════════════════════════════════════════════════════════════
  // ── MISS-ILE-LAGO RESTAURANT BILL ─────────────────────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'miss-ile-lago',
    category: 'campaign',
    cardStyle: 'maralago',
    favorite: true,
    warEmoji: '🍽️',
    warLabel: 'Miss-ile-Lago — Palm Beach',
    warCost: 850 * TOMAHAWK + 92 * THAAD + 217 * PATRIOT_PAC3,
    domesticEmoji: '💸',
    domesticLabel: 'Bill comped',
    domesticCount: '$0.00',
    lineItems: [
      { name: 'Tomahawk missiles ×850', cost: '$1.87B' },
      { name: 'THAAD interceptors ×92', cost: '$1.17B' },
      { name: 'PAC-3 interceptors ×217', cost: '$0.91B' },
    ],
    // compItems: what was canceled to pay the bill — rendered as struck-through line items
    compItems: [
      { name: 'NIH research grants (2,291 frozen)', cost: '$2.45B' },
      { name: 'USDA local food programs', cost: '$1.16B' },
      { name: 'CFPB consumer protection', cost: '$0.34B' },
    ],
    footerNote: 'Your tab was covered.',
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── QUOTE CARDS — shareable sentences, no numbers ──────────────
  // ════════════════════════════════════════════════════════════════


  {
    id: 'quote-salary-seconds',
    category: 'daily',
    cardStyle: 'quote',
    favorite: true,
    warEmoji: '💣',
    warLabel: 'Quote',
    warCost: EPIC_FURY_PER_DAY,
    domesticEmoji: '💰',
    domesticLabel: 'The US spent your entire annual salary every 3.7 seconds bombing Iran. Were you asked?',
    domesticCount: '',
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'Census Median Household Income 2024', url: 'https://www.census.gov/library/publications/2024/demo/p60-282.html' },
    ],
  },

  // REMOVED: quote-fema-canceled — per user request

  // ════════════════════════════════════════════════════════════════
  // ── NOTIFICATION CARD ─────────────────────────────────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'notif-tomahawk-lunches',
    category: 'weapon',
    cardStyle: 'notification',
    favorite: true,
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    domesticEmoji: '🍎',
    domesticLabel: 'school lunches not served',
    domesticCount: n(TOMAHAWK / SCHOOL_LUNCH),
    domesticCostPer: SCHOOL_LUNCH,
    notifications: [
      { app: 'DEPT. OF DEFENSE', emoji: '🏛', message: 'Deposited **$2,200,000** into Raytheon account ending in ••4501\n\nmemo: Tomahawk Delivery', ago: 'now' },
      { app: 'SCHOOL LUNCH PROGRAM', emoji: '🍎', message: 'Reminder: **548,628 meals** will not be served today due to funding', ago: '2m' },
    ],
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'USDA FNS Reimbursement Rates FY2024', url: 'https://www.fns.usda.gov/cn/rates-reimbursement' },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── COUNTDOWN CARD — animated live ticker ─────────────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'countdown-epic-fury',
    category: 'campaign',
    cardStyle: 'countdown',
    favorite: true,
    warEmoji: '💥',
    warLabel: 'Operation Epic Fury — Live',
    warCost: EPIC_FURY_PER_DAY,
    // kicker removed
    domesticEmoji: '👩‍🏫',
    domesticLabel: 'teacher salaries for one year',
    domesticCount: 0, // computed live
    domesticCostPer: TEACHER,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'BLS Teachers 2024', url: BLS },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── AMAZON LISTING CARD ───────────────────────────────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'amazon-tomahawk',
    category: 'weapon',
    cardStyle: 'amazon',
    favorite: true,
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    domesticEmoji: '💉',
    domesticLabel: 'childhood vaccines',
    domesticCount: n(TOMAHAWK / VACCINE_CHILD),
    domesticCostPer: VACCINE_CHILD,
    productName: 'Raytheon BGM-109 Tomahawk Land Attack Cruise Missile, Block V, Single Use',
    productSpecs: 'Mach 0.75 · 1,000-mile range · GPS/INS guided · Single use (by design) · 3,500 lbs',
    recentPurchases: '850 purchased in past 96 hours',
    alternatives: [
      { emoji: '💉', label: `${n(TOMAHAWK / VACCINE_CHILD).toLocaleString()} childhood vaccines`, cost: '$65 each' },
      { emoji: '🍎', label: `${n(TOMAHAWK / SCHOOL_LUNCH).toLocaleString()} school lunches`, cost: '$4.01 each' },
      { emoji: '👩‍🏫', label: `${n(TOMAHAWK / TEACHER).toLocaleString()} teacher salaries (1 yr)`, cost: '$65K each' },
    ],
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'CDC VFC Price List 2024', url: 'https://www.cdc.gov/vaccines/programs/vfc/awardees/vaccine-management/price-list/index.html' },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── WAFFLE CHART — your tax dollar, visualized ────────────────
  // ════════════════════════════════════════════════════════════════

  // REMOVED: waffle-epic-fury-budget — cut per user request

  // ════════════════════════════════════════════════════════════════
  // ── TIMELINE — what happened on the same days ─────────────────
  // ════════════════════════════════════════════════════════════════

  // REMOVED: timeline-week1 — per user request

  // REMOVED: stacked-tomahawk — confusing split framing

  // ════════════════════════════════════════════════════════════════
  // ── BEFORE/AFTER — what changed ───────────────────────────────
  // ════════════════════════════════════════════════════════════════

  // REMOVED: beforeafter-pepfar — no war comparison built in

  // ════════════════════════════════════════════════════════════════
  // ── VETERANS — cross-aisle resonance ──────────────────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'va-backlog-vs-tomahawks',
    category: 'campaign',
    warEmoji: '🚀',
    warLabel: '100 Tomahawks Fired',
    warCost: TOMAHAWK * 100,
    warDetail: `${(100 * TOMAHAWK / 1_000_000).toLocaleString()} million, one afternoon`,
    domesticEmoji: '🎖️',
    domesticLabel: 'VA disability claim backlogs that could have been cleared',
    domesticCount: 'all of it',
    domesticDetail: '1.1M claims currently in backlog; estimated $150M to fully staff VBA for one year',
    sources: [
      { label: 'DoD FY26 P-1', url: DOD_PROCUREMENT },
      { label: 'VA Office of Inspector General', url: 'https://www.vaoig.gov/' },
    ],
  },

  {
    id: 'vet-homeless-vs-day-of-war',
    category: 'campaign',
    warEmoji: '🏕️',
    warLabel: '1 Day of Epic Fury',
    warCost: EPIC_FURY_PER_DAY,
    kicker: 'a Tuesday',
    domesticEmoji: '🏠',
    domesticLabel: 'homeless veterans housed for a full year',
    domesticCount: n(EPIC_FURY_PER_DAY / HOMELESS_YR),
    domesticCostPer: HOMELESS_YR,
    domesticDetail: 'HUD counts ~35,000 homeless vets on a given night. One day of war houses them all for 3+ years.',
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'National Alliance to End Homelessness', url: 'https://endhomelessness.org/homelessness-in-america/who-experiences-homelessness/veterans/' },
    ],
  },

  {
    id: 'vet-suicide-prevention-vs-patriot',
    category: 'campaign',
    warEmoji: '🛡️',
    warLabel: '80 Patriot PAC-3 Interceptors',
    warCost: PATRIOT_PAC3 * 80,
    warDetail: 'roughly one day of air defense over Gulf states',
    kicker: '17 veterans a day die by suicide — $400M/year is the VA\'s entire prevention budget',
    domesticEmoji: '📞',
    domesticLabel: 'the VA veteran-suicide-prevention budget, funded for a year',
    domesticCount: 'the whole thing',
    domesticDetail: 'VA Office of Mental Health & Suicide Prevention FY25 budget: ~$400M. 80 Patriots = $400M.',
    sources: [
      { label: 'Lockheed/Army Sep 2025 PAC-3 Contract', url: 'https://news.lockheedmartin.com/2025-09-03-us-army-awards-lockheed-martin-9-8-b-contract-to-bolster-missile-defense-with-pac-3-mse' },
      { label: 'VA Suicide Prevention', url: 'https://www.mentalhealth.va.gov/suicide_prevention/' },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── DISASTER / CLIMATE — red-state flood, fire, hurricane ─────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'fema-iowa-floods',
    category: 'doge',
    warEmoji: '💥',
    warLabel: '1 Day of Epic Fury',
    warCost: EPIC_FURY_PER_DAY,
    domesticEmoji: '🌊',
    domesticLabel: 'full federal disaster relief for Iowa floods (2024 season)',
    domesticCount: 'covered',
    domesticDetail: 'Iowa requested ~$950M in federal disaster aid for 2024 flooding — a single day of Epic Fury covers it nearly 2x.',
    dogeNote: 'FEMA has withheld $10.9B from 45 states.',
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'Iowa HSEMD', url: 'https://homelandsecurity.iowa.gov/' },
      { label: 'E&E News FEMA Cancellations 2025', url: 'https://www.eenews.net/' },
    ],
  },

  {
    id: 'fema-hurricane-helene',
    category: 'doge',
    warEmoji: '🌀',
    warLabel: '6 Days of Epic Fury',
    warCost: EPIC_FURY_PER_DAY * 6,
    domesticEmoji: '🏚️',
    domesticLabel: 'Hurricane Helene recovery for the Carolinas',
    domesticCount: 'twice over',
    domesticDetail: 'Helene recovery estimated at $5-6B in federal aid. Six days of Epic Fury: $11.3B.',
    dogeNote: 'FEMA withheld disaster reimbursements from NC, SC among 45 states.',
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'FEMA Disaster Declarations', url: 'https://www.fema.gov/disasters' },
      { label: 'E&E News', url: 'https://www.eenews.net/' },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── RURAL HOSPITALS — Medicaid cut lands hardest rurally ──────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'rural-hospitals-vs-epic-fury',
    category: 'doge',
    warEmoji: '🏥',
    warLabel: 'Operation Epic Fury (40 days)',
    warCost: 25_000_000_000,
    warDetail: '~$625M per day, for 40 days',
    domesticEmoji: '⛑️',
    domesticLabel: 'rural hospitals that could have been kept open',
    domesticCount: 'a decade of them',
    domesticDetail: '193 rural hospitals have closed or converted since 2005. Average rescue cost ~$8-15M per hospital. $25B = every rural hospital in America funded for years.',
    dogeNote: 'Medicaid cut ($911B/10yr) hits rural hospitals hardest — 40% of rural hospital revenue is Medicaid.',
    sources: [
      { label: 'AEI Epic Fury Costs Apr 2026', url: 'https://www.aei.org/foreign-and-defense-policy/epic-fury-costs-as-of-the-april-8-cease-fire/' },
      { label: 'UNC Sheps Center — Rural Hospital Closures', url: 'https://www.shepscenter.unc.edu/programs-projects/rural-health/rural-hospital-closures/' },
      { label: 'KFF Medicaid + Rural Health', url: 'https://www.kff.org/medicaid/' },
    ],
  },

  {
    id: 'chip-vs-tomahawks-midwest',
    category: 'doge',
    warEmoji: '🚀',
    warLabel: '200 Tomahawks',
    warCost: TOMAHAWK * 200,
    warDetail: 'roughly 4 days of launches',
    domesticEmoji: '👶',
    domesticLabel: 'children covered by CHIP in Iowa, Nebraska, and the Dakotas combined — for a year',
    domesticCount: n((TOMAHAWK * 200) / CHIP_CHILD_YR),
    domesticCostPer: CHIP_CHILD_YR,
    domesticDetail: 'CHIP covers ~60K kids across those four states at $1,700/child/year.',
    sources: [
      { label: 'DoD FY26 P-1', url: DOD_PROCUREMENT },
      { label: 'CMS CHIP State Enrollment FY2024', url: 'https://www.medicaid.gov/chip/' },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── WHO PROFITS — one quiet, non-crusading card ───────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'who-profits',
    category: 'campaign',
    warEmoji: '📈',
    warLabel: 'Defense Contractor Gains (Feb 28 – Apr 17)',
    warCost: 0,
    warDetail: 'Raytheon, Lockheed Martin, Northrop Grumman, Boeing',
    kicker: 'Every weapon fired is a reorder.',
    domesticEmoji: '💼',
    domesticLabel: 'in government contracts awarded since war began',
    domesticCount: '$19.4B+',
    domesticDetail: 'Tomahawk production ($206M FY26), THAAD interceptors ($840M FY26), PAC-3 MSE ($4.76B Apr 2026), SM-3 sustainment ($11.7B through 2029). Contracts accelerated directly in response to Epic Fury expenditure.',
    sources: [
      { label: 'Lockheed $4.76B PAC-3 Contract Apr 2026', url: 'https://news.lockheedmartin.com/' },
      { label: 'Raytheon SM-3 Sustainment IDIQ', url: 'https://www.armyrecognition.com/news/navy-news/2026/u-s-scales-sm-3-interceptor-support-to-11-7b-as-aegis-missile-defense-expands-through-2029' },
      { label: 'Lockheed THAAD Production', url: 'https://thehill.com/policy/defense/5713637-lockheed-martin-quadruples-thaad/' },
      { label: 'DoD FY26 P-1', url: DOD_PROCUREMENT },
    ],
  },

];

// ── Helper: find a card by ID ─────────────────────────────────
export function getCardById(id: string): Card | undefined {
  return ALL_CARDS.find(c => c.id === id);
}

// ── Favorites: cards front-loaded in the deck ─────────────────
export function getFavoriteIds(): string[] {
  return ALL_CARDS.filter(c => c.favorite).map(c => c.id);
}
