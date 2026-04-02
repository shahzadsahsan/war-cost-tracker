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
    kicker: 'gone in one shot',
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

  {
    id: 'tomahawk-nurses',
    category: 'weapon',
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    kicker: 'single use, by design',
    domesticEmoji: '🩺',
    domesticLabel: 'nurse salaries, one full year',
    domesticCount: n(TOMAHAWK / NURSE),
    domesticCostPer: NURSE,
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'BLS Occupational Handbook 2024', url: 'https://www.bls.gov/ooh/healthcare/registered-nurses.htm' },
    ],
  },

  {
    id: 'tomahawk-homes',
    category: 'weapon',
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    kicker: 'destroys a building, obviously',
    domesticEmoji: '🏠',
    domesticLabel: 'affordable homes built',
    domesticCount: n(TOMAHAWK / HOUSING_UNIT),
    domesticCostPer: HOUSING_UNIT,
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'NAHB Cost of Construction 2024', url: 'https://www.nahb.org/news-and-economics/housing-economics' },
    ],
  },

  {
    id: 'tomahawk-water',
    category: 'weapon',
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    kicker: 'weighs 3,500 pounds',
    domesticEmoji: '💧',
    domesticLabel: 'people given clean water for a year',
    domesticCount: n(TOMAHAWK / CLEAN_WATER),
    domesticCostPer: CLEAN_WATER,
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'World Bank Water Report 2023', url: 'https://www.worldbank.org/en/topic/water' },
    ],
  },

  {
    id: 'tomahawk-college',
    category: 'weapon',
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    kicker: 'no degree required to launch',
    domesticEmoji: '🎓',
    domesticLabel: 'years of in-state college tuition',
    domesticCount: n(TOMAHAWK / COLLEGE_YR),
    domesticCostPer: COLLEGE_YR,
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'College Board Pricing 2024-25', url: 'https://research.collegeboard.org/trends/college-pricing' },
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

  {
    id: 'tomahawk-snap-family',
    category: 'weapon',
    warEmoji: '🚀',
    warLabel: '1 Tomahawk Missile',
    warCost: TOMAHAWK,
    kicker: 'travels 1,000 miles in 75 minutes',
    domesticEmoji: '🛒',
    domesticLabel: 'families on food stamps for a year',
    domesticCount: n(TOMAHAWK / SNAP_PERSON_YR),
    domesticCostPer: SNAP_PERSON_YR,
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'USDA ERS SNAP Data 2024', url: 'https://www.ers.usda.gov/topics/food-nutrition-assistance/supplemental-nutrition-assistance-program-snap/' },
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
    domesticLabel: 'families fed for a year on food stamps',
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
    kicker: 'blink and it\'s gone — literally',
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
    warCost: 4_300_000_000,
    kicker: 'three days, four point three billion',
    domesticEmoji: '🧒',
    domesticLabel: 'children in Head Start for a year',
    domesticCount: n(4_300_000_000 / HEAD_START),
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
    kicker: 'every single day, rain or shine',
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
    kicker: 'this one was shot down by friendly fire',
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
    id: 'pepfar-in-tomahawks',
    category: 'doge',
    favorite: true,
    warEmoji: '🎗️',
    warLabel: 'PEPFAR Gutted (~$1.9B proposed cut)',
    warCost: 1_900_000_000,
    kicker: 'saved 25 million lives since 2003 — 71% of HIV grants terminated',
    domesticEmoji: '🚀',
    domesticLabel: 'Tomahawk missiles — that\'s where the money went',
    domesticCount: n(1_900_000_000 / TOMAHAWK),
    domesticCostPer: TOMAHAWK,
    sources: [
      { label: 'KFF PEPFAR Status Report 2025', url: 'https://www.kff.org/global-health-policy/fact-sheet/the-u-s-presidents-emergency-plan-for-aids-relief-pepfar/' },
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
    ],
  },

  // ── BUDGET CUTS vs WAR COSTS — enacted/executive action only ──

  {
    id: 'epic-fury-day-nih-grants',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '1 Day of Epic Fury',
    warCost: EPIC_FURY_PER_DAY,
    kicker: "that's a Tuesday",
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
    kicker: 'about a day and a quarter',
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
    kicker: 'one thousand targets in 24 hours',
    domesticEmoji: '🎗️',
    domesticLabel: "of PEPFAR — saved 25M lives since 2003, 71% of grants now terminated",
    domesticCount: `${(1_500_000_000 / PEPFAR_TOTAL * 100).toFixed(0)}%`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate Mar 2026', url: CSIS_EPIC_FURY },
      { label: 'KFF PEPFAR Status Report 2025', url: 'https://www.kff.org/global-health-policy/fact-sheet/the-u-s-presidents-emergency-plan-for-aids-relief-pepfar/' },
    ],
  },

  {
    id: '5197-munitions-water',
    category: 'campaign',
    warEmoji: '💣',
    warLabel: '5,197 Munitions in 96 Hours',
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
    kicker: 'almost a 1:1 ratio',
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
    domesticLabel: 'Tomahawk missiles — that\'s what $911 billion buys',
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
    domesticLabel: 'Tomahawk missiles over 10 years',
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
    domesticLabel: 'Tomahawk missiles — we defunded diplomacy and funded this instead',
    domesticCount: n(FOREIGN_AID_CUT / TOMAHAWK),
    domesticCostPer: TOMAHAWK,
    sources: [
      { label: 'Brookings USAID Dismantling 2025', url: 'https://www.brookings.edu/articles/the-dismantling-of-usaid/' },
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
    ],
  },

  // ── RESEARCH-BACKED CUTS — signed/enacted ─────────────────

  {
    id: 'clean-energy-in-tomahawks',
    category: 'doge',
    favorite: true,
    warEmoji: '⚡',
    warLabel: 'Clean Energy Credits Repealed ($540B)',
    warCost: CLEAN_ENERGY_CUT,
    kicker: 'solar panels, EVs, heat pumps — signed away July 4th',
    domesticEmoji: '🏠',
    domesticLabel: 'in energy savings for American families — repealed to fund tax cuts',
    domesticCount: '$540B',
    sources: [
      { label: 'CNBC OBBBA Energy Credits Jul 2025', url: 'https://www.cnbc.com/2025/07/03/trump-one-big-beautiful-bill-oil-gas-coal-solar-wind-ira-tax-incentive-repeal.html' },
      { label: 'CRFB OBBBA Analysis 2025', url: 'https://www.crfb.org/blogs/whats-one-big-beautiful-bill-act' },
    ],
  },

  {
    id: 'fema-canceled-vs-epic-fury',
    category: 'campaign',
    favorite: true,
    warEmoji: '💥',
    warLabel: '6 Days of Epic Fury',
    warCost: EPIC_FURY_6_DAYS,
    kicker: 'hurricanes don\'t wait for budget talks',
    domesticEmoji: '🌀',
    domesticLabel: 'FEMA disaster reimbursements withheld from 45 states',
    domesticCount: `$${(FEMA_WITHHELD / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'E&E News FEMA Cancellations 2025', url: 'https://www.eenews.net/articles/fema-canceled-11b-in-disaster-payments-to-states/' },
    ],
  },

  {
    id: 'cfpb-vs-tomahawks',
    category: 'doge',
    warEmoji: '🏦',
    warLabel: 'CFPB Gutted ($339M cut, 90% fired)',
    warCost: 339_000_000,
    kicker: 'returned $21B to scammed consumers — now 90% of staff fired',
    domesticEmoji: '🚀',
    domesticLabel: 'Tomahawk missiles — predatory lenders send their thanks',
    domesticCount: n(339_000_000 / TOMAHAWK),
    domesticCostPer: TOMAHAWK,
    sources: [
      { label: 'CBS News CFPB Cuts 2025', url: 'https://www.cbsnews.com/news/trump-administration-cutting-nearly-90-percent-consumer-financial-protection-bureau/' },
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
    ],
  },


  {
    id: 'epic-fury-vs-usda-food',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '15 Hours of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * (15 / 24)),
    kicker: 'fed kids and farmers — canceled',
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
    kicker: 'spent on bombing Iran',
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
    warCost: 850 * TOMAHAWK + 92 * THAAD + 402 * PATRIOT_PAC3 + 48 * SM3_IIA,
    domesticEmoji: '👩‍🏫',
    domesticLabel: 'teacher salaries for one year',
    domesticCount: n((850 * TOMAHAWK + 92 * THAAD + 402 * PATRIOT_PAC3 + 48 * SM3_IIA) / TEACHER),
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
    warCost: 850 * TOMAHAWK + 92 * THAAD + 402 * PATRIOT_PAC3 + CARRIER_DAY * 6,
    domesticEmoji: '💸',
    domesticLabel: 'Bill comped',
    domesticCount: '$0.00',
    lineItems: [
      { name: 'Tomahawk missiles ×850', cost: '$1.87B' },
      { name: 'Interceptors ×494', cost: '$2.86B' },
      { name: 'Carrier group + sorties', cost: '$43M' },
    ],
    footerNote: 'Comp\'d by cutting SNAP ($187B), Medicaid ($911B), and withholding FEMA ($10.9B)',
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
    domesticLabel: 'The US spent your entire annual salary every 3.5 seconds bombing Iran. Were you asked?',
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
      { app: 'U.S. TREASURY', emoji: '💸', message: 'Your household\'s share: **$87.42**', ago: '5m' },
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
    kicker: 'and counting',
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
    recentPurchases: '849 purchased in past 96 hours',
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
    warLabel: 'Epic Fury vs. What Was Cut',
    warCost: EPIC_FURY_6_DAYS,
    domesticEmoji: '📉',
    domesticLabel: 'budget cuts',
    domesticCount: '',
    waffleSegments: [
      { label: '6 Days of Epic Fury', cells: 38, color: '#ff4444' },
      { label: 'Medicaid Cut (10yr)', cells: 30, color: '#c0392b' },
      { label: 'Clean Energy Repealed (10yr)', cells: 18, color: '#e67e22' },
      { label: 'SNAP Cut (10yr)', cells: 6, color: '#f39c12' },
      { label: 'FEMA Withheld', cells: 4, color: '#95a5a6' },
      { label: 'NIH Grants Canceled', cells: 1, color: '#4ecdc4' },
      { label: 'Foreign Aid Rescinded', cells: 2, color: '#3498db' },
      { label: 'CFPB Gutted', cells: 1, color: '#2ecc71' },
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
    domesticLabel: 'budget cuts that same week',
    domesticCount: '',
    timelineEvents: [
      { date: 'Feb 28', warEvent: 'First strike — 400+ Tomahawks launched ($880M)', domesticEvent: 'NIH freezes 2,291 grants ($2.45B in research)' },
      { date: 'Mar 1', warEvent: 'THAAD interceptors deployed ($1.17B)', domesticEvent: 'USDA cancels local food programs ($1.16B)' },
      { date: 'Mar 3', warEvent: 'Carrier strike group at $6.5M/day', domesticEvent: 'CFPB fires 90% of staff ($339M cut)' },
      { date: 'Mar 5', warEvent: 'Day 6 total: $11.3B spent', domesticEvent: 'FEMA withholds $10.9B from 45 states' },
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
    stackedItems: [
      { label: 'Vaccines', count: n(TOMAHAWK * 0.30 / VACCINE_CHILD), color: '#4ecdc4', unitCost: VACCINE_CHILD },
      { label: 'School lunches', count: n(TOMAHAWK * 0.25 / SCHOOL_LUNCH), color: '#45b7aa', unitCost: SCHOOL_LUNCH },
      { label: 'Teacher salary-months', count: n(TOMAHAWK * 0.20 / (TEACHER / 12)), color: '#3498db', unitCost: TEACHER / 12 },
      { label: 'Pell grants', count: n(TOMAHAWK * 0.15 / PELL_GRANT), color: '#9b59b6', unitCost: PELL_GRANT },
      { label: 'People housed (1yr)', count: n(TOMAHAWK * 0.10 / HOMELESS_YR), color: '#e67e22', unitCost: HOMELESS_YR },
    ],
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'Various federal sources', url: '' },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── BEFORE/AFTER — what changed ───────────────────────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'beforeafter-pepfar',
    category: 'doge',
    cardStyle: 'beforeafter',
    favorite: true,
    warEmoji: '🎗️',
    warLabel: 'PEPFAR — Before & After',
    warCost: 1_900_000_000,
    domesticEmoji: '💀',
    domesticLabel: 'PEPFAR gutted',
    domesticCount: '',
    beforeText: 'PEPFAR: $7.1B budget\n25 million lives saved since 2003\nLargest health initiative in history',
    afterText: '71% of HIV grants terminated\n$1.9B proposed cut\n5,000+ USAID contracts canceled',
    beforeValue: '$7.1B',
    afterValue: '$1.9B cut',
    sources: [
      { label: 'KFF PEPFAR Status Report 2025', url: 'https://www.kff.org/global-health-policy/fact-sheet/the-u-s-presidents-emergency-plan-for-aids-relief-pepfar/' },
      { label: 'Brookings USAID Dismantling 2025', url: 'https://www.brookings.edu/articles/the-dismantling-of-usaid/' },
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
