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
const TOMAHAWK     = 2_200_000;
const THAAD        = 12_700_000;
const SM3_IIA      = 27_900_000;
const PATRIOT_PAC3 = 4_200_000;
const B2_HR        = 150_000;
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
    warLabel: '1 Aircraft Carrier per Day',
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
    warLabel: '1 Patriot PAC-3 Interceptor',
    warCost: PATRIOT_PAC3,
    kicker: 'we fired ~100 of these per day',
    domesticEmoji: '🎓',
    domesticLabel: 'Pell Grants for college students',
    domesticCount: n(PATRIOT_PAC3 / PELL_GRANT),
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
    kicker: '17% of the entire US stockpile',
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
    warLabel: '1 Aircraft Carrier per Day',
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
    kicker: 'wouldn\'t cover 2 days of bombing Iran',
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
    // kicker removed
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
    id: 'medicaid-cut-in-tomahawks',
    category: 'doge',
    favorite: true,
    warEmoji: '🏥',
    warLabel: 'Medicaid Cut — signed into law ($911B)',
    warCost: MEDICAID_CUT,
    kicker: 'signed July 4, 2025 — 10M more uninsured by 2034',
    domesticEmoji: '🚀',
    domesticLabel: 'Tomahawk missiles — that\'s what $911B over 10 years buys',
    domesticCount: n(MEDICAID_CUT / TOMAHAWK),
    domesticCostPer: TOMAHAWK,
    sources: [
      { label: 'CBO Medicaid Spending Projections 2025', url: 'https://www.cbo.gov/topics/health-care/medicaid' },
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
    ],
  },

  {
    id: 'snap-cut-in-tomahawks',
    category: 'doge',
    warEmoji: '🛒',
    warLabel: 'SNAP Cut — signed into law ($187B)',
    warCost: SNAP_CUT,
    kicker: 'signed July 4, 2025 — food stamps for 42 million people',
    domesticEmoji: '🚀',
    domesticLabel: 'Tomahawk missiles — that\'s $187B over 10 years',
    domesticCount: n(SNAP_CUT / TOMAHAWK),
    domesticCostPer: TOMAHAWK,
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
    // no kicker — the numbers speak
    domesticEmoji: '🌀',
    domesticLabel: 'FEMA disaster reimbursements withheld from 45 states',
    domesticCount: `$${(FEMA_WITHHELD / 1_000_000_000).toFixed(1)}B`,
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
    kicker: 'CFPB returned $21B to scammed consumers on a $339M budget. That budget? Gone.',
    domesticEmoji: '🏦',
    domesticLabel: 'CFPB annual budget — returned $21B to scammed consumers, now gutted',
    domesticCount: '$339M',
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
    // kicker removed — card speaks for itself
    domesticEmoji: '🌾',
    domesticLabel: 'USDA local food programs — fresh food to schools and food banks, gone',
    domesticCount: `$${(USDA_LOCAL_FOOD / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'CNBC USDA Cuts 2025', url: 'https://www.cnbc.com/2025/03/11/usda-cuts-over-1-billion-in-funding-for-schools-local-food-purchases.html' },
    ],
  },


  // ════════════════════════════════════════════════════════════════
  // ── SCOREBOARD CARDS — split screen comparisons ────────────────
  // ════════════════════════════════════════════════════════════════

  // --- War spending vs Trump budget cuts (enacted/exec action only) ---

  {
    id: 'score-war-vs-fema',
    category: 'campaign',
    cardStyle: 'scoreboard',
    favorite: true,
    warEmoji: '💣',
    warLabel: '6 Days of Epic Fury',
    warCost: EPIC_FURY_6_DAYS,
    // kicker removed
    domesticEmoji: '🌀',
    domesticLabel: 'FEMA disaster reimbursements — withheld from 45 states',
    domesticCount: `$${(FEMA_WITHHELD / 1_000_000_000).toFixed(1)}B withheld`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'E&E News FEMA Cancellations 2025', url: 'https://www.eenews.net/articles/fema-canceled-11b-in-disaster-payments-to-states/' },
    ],
  },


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

  {
    id: 'quote-fema-canceled',
    category: 'doge',
    cardStyle: 'quote',
    favorite: true,
    warEmoji: '🌀',
    warLabel: 'Quote',
    warCost: FEMA_WITHHELD,
    domesticEmoji: '💣',
    domesticLabel: 'FEMA disaster reimbursements to 45 states: withheld. Tomahawk missiles to Iran: 850. Priorities.',
    domesticCount: '',
    sources: [
      { label: 'E&E News FEMA Cancellations 2025', url: 'https://www.eenews.net/articles/fema-canceled-11b-in-disaster-payments-to-states/' },
      { label: 'Stars & Stripes Mar 2026', url: 'https://www.stripes.com/' },
    ],
  },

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
      { app: 'DEPT. OF DEFENSE', emoji: '🏛', message: 'Deposited **$2,200,000** into Raytheon account ending in ••4501', ago: 'now' },
      { app: 'SCHOOL LUNCH PROGRAM', emoji: '🍎', message: 'Reminder: **548,628 meals** will not be served today due to funding', ago: '2m' },
      { app: 'U.S. TREASURY', emoji: '💸', message: 'Your household\'s share: **$0.02**', ago: '5m' },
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
      { emoji: '💉', label: 'childhood vaccines', cost: '$65 each' },
      { emoji: '🍎', label: 'school lunches', cost: '$4.01 each' },
      { emoji: '👩‍🏫', label: 'teacher salaries (1 yr)', cost: '$65K each' },
    ],
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'CDC VFC Price List 2024', url: 'https://www.cdc.gov/vaccines/programs/vfc/awardees/vaccine-management/price-list/index.html' },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── WAFFLE CHART — your tax dollar, visualized ────────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'waffle-epic-fury-budget',
    category: 'campaign',
    cardStyle: 'waffle',
    favorite: true,
    warEmoji: '📊',
    warLabel: 'What Went Up vs. What Got Cut',
    warCost: EPIC_FURY_6_DAYS,
    domesticEmoji: '📉',
    domesticLabel: 'budget cuts',
    domesticCount: '',
    // Proportional: $11.3B war vs $26.5B in near-term cuts (no 10yr projections)
    // War: 11.3 / 37.8 * 100 ≈ 30 cells
    // FEMA: 10.9 / 37.8 * 100 ≈ 29 cells
    // Foreign Aid: 12.7 / 37.8 * 100 ≈ 34 cells
    // NIH: 2.45 / 37.8 * 100 ≈ 6 cells
    // CFPB: 0.339 / 37.8 * 100 ≈ 1 cell
    waffleSegments: [
      { label: '6 Days of Epic Fury — $11.3B', cells: 30, color: '#c0392b' },
      { label: 'Foreign Aid Rescinded — $12.7B', cells: 34, color: '#3498db' },
      { label: 'FEMA Withheld — $10.9B', cells: 29, color: '#95a5a6' },
      { label: 'NIH Grants Frozen — $2.45B', cells: 6, color: '#4ecdc4' },
      { label: 'CFPB Gutted — $339M', cells: 1, color: '#2ecc71' },
    ],
    sources: [
      { label: 'CBO Budget Analysis 2025', url: 'https://www.cbo.gov/' },
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── TIMELINE — what happened on the same days ─────────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'timeline-week1',
    category: 'campaign',
    cardStyle: 'timeline',
    favorite: true,
    warEmoji: '📅',
    warLabel: 'Week 1 of Operation Epic Fury',
    warCost: EPIC_FURY_6_DAYS,
    domesticEmoji: '✂️',
    domesticLabel: 'what got cut in the same period',
    domesticCount: '',
    timelineEvents: [
      { date: 'Feb 28', warEvent: 'First strike — 400+ Tomahawks launched ($880M)', domesticEvent: 'NIH grants frozen — 2,291 grants ($2.45B)' },
      { date: 'Mar 1', warEvent: 'THAAD interceptors deployed ($1.17B)', domesticEvent: 'USDA local food programs canceled ($1.16B)' },
      { date: 'Mar 3', warEvent: 'Carrier strike group at $6.5M/day', domesticEvent: 'CFPB gutted — 90% of staff fired ($339M)' },
      { date: 'Mar 5', warEvent: 'Day 6 total: $11.3B spent', domesticEvent: 'FEMA withholding $10.9B from 45 states' },
    ],
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'Various (see individual cards)', url: '' },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── STACKED BAR — what one missile buys ───────────────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'stacked-tomahawk',
    category: 'weapon',
    cardStyle: 'stacked',
    favorite: true,
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    domesticEmoji: '📊',
    domesticLabel: 'domestic alternatives',
    domesticCount: '',
    // 34% vaccines + 33% SNAP + remainder lunches ≈ $2.2M
    stackedItems: [
      { label: 'Vaccines', count: n(TOMAHAWK * 0.34 / VACCINE_CHILD), color: '#4ecdc4', unitCost: VACCINE_CHILD },
      { label: 'School lunches', count: n((TOMAHAWK - n(TOMAHAWK * 0.34 / VACCINE_CHILD) * VACCINE_CHILD - n(TOMAHAWK * 0.33 / SNAP_PERSON_YR) * SNAP_PERSON_YR) / SCHOOL_LUNCH), color: '#45b7aa', unitCost: SCHOOL_LUNCH },
      { label: 'Families fed (SNAP, 1yr)', count: n(TOMAHAWK * 0.33 / SNAP_PERSON_YR), color: '#e67e22', unitCost: SNAP_PERSON_YR },
    ],
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'Various federal sources', url: '' },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── BEFORE/AFTER — what changed ───────────────────────────────
  // ════════════════════════════════════════════════════════════════

  // REMOVED: beforeafter-pepfar — no war comparison built in

];

// ── Helper: find a card by ID ─────────────────────────────────
export function getCardById(id: string): Card | undefined {
  return ALL_CARDS.find(c => c.id === id);
}

// ── Favorites: cards front-loaded in the deck ─────────────────
export function getFavoriteIds(): string[] {
  return ALL_CARDS.filter(c => c.favorite).map(c => c.id);
}
