export type CardFormat = 'square' | 'story';
export type CardCategory = 'weapon' | 'campaign' | 'doge' | 'daily';
export type CardStyle = 'default' | 'scoreboard' | 'receipt' | 'invoice' | 'maralago';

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
const CDC_CUT          = 4_300_000_000;
const NOAA_CUT         = 1_700_000_000;
const CPB_RESCINDED    = 535_000_000;   // annual CPB appropriation
const CLINICAL_TRIALS  = 383;
const SNAP_CUT         = 230_000_000_000;  // proposed 10yr SNAP cut
const MEDICAID_CUT     = 880_000_000_000;  // proposed 10yr Medicaid cut
const MEALS_ON_WHEELS  = 1_400_000_000;    // annual Meals on Wheels funding
const TITLE_I_SCHOOLS  = 18_400_000_000;   // annual Title I funding
const EPA_BUDGET       = 6_100_000_000;    // EPA annual budget before cuts
const EPA_CUT          = 2_700_000_000;    // proposed EPA cut
const SECTION_8_CUT    = 26_700_000_000;   // proposed Section 8 cut
const VA_HEALTHCARE    = 118_000_000_000;  // VA healthcare budget
const WIC_PROGRAM      = 6_000_000_000;    // WIC annual budget
const SCHOOL_LUNCH_PROG= 16_600_000_000;   // National School Lunch Program annual
const FEMA_CUT         = 4_200_000_000;    // proposed FEMA cut
const NEA_NEH_BUDGET   = 360_000_000;      // NEA + NEH combined annual budget
const IRS_CUT          = 20_000_000_000;   // IRS enforcement funding cut (from IRA clawback)
const SSA_STAFF_CUT    = 7_000;            // SSA employees laid off
const SSA_OFFICES_CUT  = 47;              // SSA field offices closed
const HEAD_START_CUT   = 1_400_000_000;    // proposed Head Start funding cut
const VA_CUT           = 22_000_000_000;   // proposed VA budget cut
const FOREIGN_AID_CUT  = 27_000_000_000;   // USAID + State Dept foreign aid frozen/cut
const CLEAN_ENERGY_CUT = 540_000_000_000;  // IRA clean energy credits repealed (10yr, signed law)
const CFPB_CUT         = 339_000_000;      // CFPB funding cut + 90% staff fired
const LIHEAP_BUDGET    = 4_100_000_000;    // LIHEAP proposed elimination
const NPS_CUT          = 1_200_000_000;    // National Park Service proposed cut
const USDA_LOCAL_FOOD  = 1_160_000_000;    // USDA local food programs canceled
const LSC_CUT          = 539_000_000;      // Legal Services Corp proposed elimination
const NSF_CUT          = 5_100_000_000;    // NSF proposed 57% cut
const FEMA_CANCELED    = 11_000_000_000;   // FEMA disaster payments canceled to 45 states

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
    id: '850-tomahawks-teachers',
    category: 'campaign',
    warEmoji: '🚀',
    warLabel: '850 Tomahawks Fired',
    warCost: TOMAHAWK * 850,
    kicker: 'a record nobody asked for',
    domesticEmoji: '👩‍🏫',
    domesticLabel: 'teacher salaries funded for one year',
    domesticCount: n((TOMAHAWK * 850) / TEACHER),
    domesticCostPer: TEACHER,
    sources: [
      { label: 'Stars & Stripes Mar 30 2026', url: 'https://www.stripes.com/' },
      { label: 'BLS Teachers 2024', url: 'https://www.bls.gov/ooh/education-training-and-library/high-school-teachers.htm' },
    ],
  },

  {
    id: '92-thaad-pell',
    category: 'campaign',
    warEmoji: '🛡️',
    warLabel: '92 THAAD Interceptors Fired',
    warCost: THAAD * 92,
    kicker: 'takes 3–8 years to replace them',
    domesticEmoji: '🎓',
    domesticLabel: 'Pell Grants for college students',
    domesticCount: n((THAAD * 92) / PELL_GRANT),
    domesticCostPer: PELL_GRANT,
    sources: [
      { label: 'JINSA Iran Strike Analysis Jul 2025', url: 'https://jinsa.org/jinsa_report/operation-epic-fury/' },
      { label: 'Dept of Ed Pell Grant AY2023-24', url: 'https://studentaid.gov/understand-aid/types/grants/pell' },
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
    warLabel: 'PEPFAR Cut ($4.2B)',
    warCost: 4_200_000_000,
    kicker: 'saved 25 million lives since 2003',
    domesticEmoji: '🚀',
    domesticLabel: 'Tomahawk missiles — that\'s where the money went',
    domesticCount: n(4_200_000_000 / TOMAHAWK),
    domesticCostPer: TOMAHAWK,
    sources: [
      { label: 'KFF PEPFAR Status Report 2025', url: 'https://www.kff.org/global-health-policy/fact-sheet/the-u-s-presidents-emergency-plan-for-aids-relief-pepfar/' },
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
    ],
  },

  // ── BUDGET CUTS vs WAR COSTS — the destroyed institutions ──

  {
    id: 'epic-fury-day-vs-noaa',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '22 Hours of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * (22 / 24)),
    kicker: 'not even a full day',
    domesticEmoji: '🌊',
    domesticLabel: 'the entire NOAA cut — weather forecasts, hurricane warnings, gone',
    domesticCount: `$${(NOAA_CUT / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'Military Times Mar 2026', url: MILITARY_TIMES },
      { label: 'Columbia Sabin Center 2025', url: 'https://climate.law.columbia.edu/' },
    ],
  },

  {
    id: 'epic-fury-day-vs-pbs',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '7 Hours of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * (7 / 24)),
    kicker: 'less than a work day',
    domesticEmoji: '📺',
    domesticLabel: "the entire annual budget of PBS and NPR — combined, eliminated",
    domesticCount: `$${(CPB_RESCINDED / 1_000_000).toFixed(0)}M`,
    sources: [
      { label: 'Military Times Mar 2026', url: MILITARY_TIMES },
      { label: 'CPB Annual Appropriation FY2024', url: 'https://www.cpb.org/appropriation-history' },
    ],
  },

  {
    id: 'epic-fury-6days-vs-cdc',
    category: 'campaign',
    favorite: true,
    warEmoji: '💥',
    warLabel: '6 Days of Epic Fury',
    warCost: EPIC_FURY_6_DAYS,
    kicker: 'barely a business week',
    domesticEmoji: '🏥',
    domesticLabel: 'the entire CDC cut — disease tracking, pandemic prep, gone',
    domesticCount: `$${(CDC_CUT / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate Mar 2026', url: CSIS_EPIC_FURY },
      { label: 'Science Magazine May 2025', url: 'https://www.science.org/content/article/trump-budget-proposes-deep-cuts-science-agencies' },
    ],
  },

  {
    id: 'epic-fury-6days-vs-section8',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '6 Days of Epic Fury',
    warCost: EPIC_FURY_6_DAYS,
    kicker: 'less than a week',
    domesticEmoji: '🏘️',
    domesticLabel: 'of the Section 8 housing cut',
    domesticCount: `${(EPIC_FURY_6_DAYS / SECTION_8_CUT * 100).toFixed(0)}%`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate Mar 2026', url: CSIS_EPIC_FURY },
      { label: 'CBPP Section 8 Analysis 2025', url: 'https://www.cbpp.org/research/housing/national-and-state-housing-data' },
    ],
  },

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
    id: 'twelve-day-war-usaid',
    category: 'campaign',
    warEmoji: '💣',
    warLabel: 'The Twelve-Day War (Jun 2025)',
    warCost: 3_500_000_000,
    kicker: 'twelve days, three and a half billion',
    domesticEmoji: '🌍',
    domesticLabel: "would fund all of USAID for 47 days",
    domesticCount: `47 days`,
    sources: [
      { label: 'JINSA Iran Strike Analysis Jul 2025', url: 'https://jinsa.org/jinsa_report/operation-epic-fury/' },
      { label: 'Brookings USAID Budget 2025', url: 'https://www.brookings.edu/articles/the-dismantling-of-usaid/' },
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
    domesticLabel: "of PEPFAR's annual budget — 25M lives saved, now gutted",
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
    id: 'carrier-day-vs-nih-grants',
    category: 'daily',
    warEmoji: '⚓',
    warLabel: '1 Aircraft Carrier per Day',
    warCost: CARRIER_DAY,
    kicker: 'just the operating cost, every day',
    domesticEmoji: '🔬',
    domesticLabel: 'NIH research grants funded for a year',
    domesticCount: n(CARRIER_DAY / NIH_R01_GRANT),
    domesticCostPer: NIH_R01_GRANT,
    sources: [
      { label: 'CRS Navy Ship Operating Costs 2024', url: 'https://crsreports.congress.gov/' },
      { label: 'NIH Data Book FY2023', url: 'https://report.nih.gov/nihdatabook/' },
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
    id: 'epic-fury-vs-epa',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '34 Hours of Epic Fury',
    warCost: EPA_CUT,
    kicker: 'about a day and a half',
    domesticEmoji: '🏭',
    domesticLabel: 'the entire EPA cut — clean air and water enforcement, gone',
    domesticCount: `$${(EPA_CUT / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'EPA Budget Overview FY2025', url: 'https://www.epa.gov/planandbudget/budget' },
    ],
  },

  {
    id: 'epic-fury-vs-meals-on-wheels',
    category: 'campaign',
    favorite: true,
    warEmoji: '💥',
    warLabel: '18 Hours of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * (18 / 24)),
    kicker: 'overnight, basically',
    domesticEmoji: '👵',
    domesticLabel: "all of Meals on Wheels — 2.4M seniors fed daily, defunded",
    domesticCount: `$${(MEALS_ON_WHEELS / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'Meals on Wheels America 2025', url: 'https://www.mealsonwheelsamerica.org/' },
    ],
  },

  {
    id: 'epic-fury-6days-vs-title-i',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '6 Days of Epic Fury',
    warCost: EPIC_FURY_6_DAYS,
    kicker: 'less than a week of bombing',
    domesticEmoji: '📚',
    domesticLabel: "of Title I — funding for schools in low-income neighborhoods",
    domesticCount: `${(EPIC_FURY_6_DAYS / TITLE_I_SCHOOLS * 100).toFixed(0)}%`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'Dept of Ed Title I Allocations FY2024', url: 'https://www2.ed.gov/programs/titleiparta/index.html' },
    ],
  },

  {
    id: 'epic-fury-vs-wic',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '3 Days of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * 3),
    kicker: 'a long weekend',
    domesticEmoji: '🍼',
    domesticLabel: "all of WIC — nutrition for 6.3M mothers and infants",
    domesticCount: `$${(WIC_PROGRAM / 1_000_000_000).toFixed(0)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'USDA WIC Program Data FY2024', url: 'https://www.fns.usda.gov/wic' },
    ],
  },

  {
    id: 'epic-fury-vs-school-lunch',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '9 Days of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * 9),
    kicker: 'a week and two days',
    domesticEmoji: '🍎',
    domesticLabel: "the entire National School Lunch Program — 30M kids fed daily",
    domesticCount: `$${(SCHOOL_LUNCH_PROG / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'USDA FNS School Lunch Data FY2024', url: 'https://www.fns.usda.gov/nslp' },
    ],
  },

  {
    id: 'medicaid-cut-in-tomahawks',
    category: 'doge',
    favorite: true,
    warEmoji: '🏥',
    warLabel: 'Proposed Medicaid Cut ($880B)',
    warCost: MEDICAID_CUT,
    kicker: 'healthcare for 90 million Americans',
    domesticEmoji: '🚀',
    domesticLabel: 'Tomahawk missiles — that\'s what $880 billion buys',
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
    warLabel: 'Proposed SNAP Cut ($230B)',
    warCost: SNAP_CUT,
    kicker: 'food stamps for 42 million people',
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
    id: 'epic-fury-vs-arts',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '4.5 Hours of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * (4.5 / 24)),
    kicker: 'a half-day, generous estimate',
    domesticEmoji: '🎭',
    domesticLabel: 'the entire NEA + NEH — every federal dollar for the arts, eliminated',
    domesticCount: `$${(NEA_NEH_BUDGET / 1_000_000).toFixed(0)}M`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'NPR NEA/NEH Elimination 2025', url: 'https://www.npr.org/sections/arts/' },
    ],
  },

  {
    id: 'epic-fury-vs-irs',
    category: 'campaign',
    favorite: true,
    warEmoji: '💥',
    warLabel: '10 Days of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * 10),
    kicker: 'two business weeks',
    domesticEmoji: '💰',
    domesticLabel: 'IRS enforcement funding — estimated to collect $200B+ in unpaid taxes',
    domesticCount: `$${(IRS_CUT / 1_000_000_000).toFixed(0)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'CBO IRS Enforcement Projections 2025', url: 'https://www.cbo.gov/publication/59726' },
    ],
  },

  {
    id: 'epic-fury-vs-va',
    category: 'campaign',
    favorite: true,
    warEmoji: '💥',
    warLabel: '12 Days of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * 12),
    kicker: 'we send them to war, then cut their care',
    domesticEmoji: '🎖️',
    domesticLabel: 'of the proposed VA cut — healthcare for 9 million veterans',
    domesticCount: `$${(VA_CUT / 1_000_000_000).toFixed(0)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'VFW VA Budget Statement 2025', url: 'https://www.vfw.org/' },
    ],
  },

  {
    id: 'va-cut-in-tomahawks',
    category: 'doge',
    warEmoji: '🎖️',
    warLabel: 'Proposed VA Cut ($22B)',
    warCost: VA_CUT,
    kicker: 'veterans fought the wars, now they lose the hospitals',
    domesticEmoji: '🚀',
    domesticLabel: 'Tomahawk missiles — that\'s what veteran healthcare is worth, apparently',
    domesticCount: n(VA_CUT / TOMAHAWK),
    domesticCostPer: TOMAHAWK,
    sources: [
      { label: 'VFW VA Budget Statement 2025', url: 'https://www.vfw.org/' },
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
    ],
  },

  {
    id: 'epic-fury-vs-head-start-cut',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '18 Hours of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * (18 / 24)),
    kicker: 'less than a day',
    domesticEmoji: '🧒',
    domesticLabel: 'the proposed Head Start cut — pre-K for 100,000 kids, gone',
    domesticCount: `$${(HEAD_START_CUT / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'NAEYC Head Start Cuts Analysis 2025', url: 'https://www.naeyc.org/' },
    ],
  },

  {
    id: 'ssa-offices-vs-tomahawks',
    category: 'doge',
    warEmoji: '🏛️',
    warLabel: '47 Social Security Offices Closed',
    warCost: 0,
    kicker: '7,000 workers fired, seniors wait months for benefits',
    domesticEmoji: '🚀',
    domesticLabel: 'Tomahawks fired in the time it takes a retiree to reach SSA by phone',
    domesticCount: '~9 per hour',
    sources: [
      { label: 'Washington Post SSA Closures 2025', url: 'https://www.washingtonpost.com/politics/' },
      { label: 'JINSA Firing Rate Data 2026', url: 'https://jinsa.org/jinsa_report/operation-epic-fury/' },
    ],
  },

  {
    id: 'foreign-aid-in-tomahawks',
    category: 'doge',
    warEmoji: '🌍',
    warLabel: 'Foreign Aid Frozen ($27B)',
    warCost: FOREIGN_AID_CUT,
    kicker: 'diplomacy costs less than war, but only one got cut',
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
    domesticEmoji: '🚀',
    domesticLabel: 'Tomahawk missiles over 10 years — that\'s what your energy savings became',
    domesticCount: n(CLEAN_ENERGY_CUT / TOMAHAWK),
    domesticCostPer: TOMAHAWK,
    sources: [
      { label: 'CNBC OBBBA Energy Credits Jul 2025', url: 'https://www.cnbc.com/2025/07/03/trump-one-big-beautiful-bill-oil-gas-coal-solar-wind-ira-tax-incentive-repeal.html' },
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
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
    domesticLabel: 'FEMA disaster payments canceled to 45 states — $11B gone',
    domesticCount: `$${(FEMA_CANCELED / 1_000_000_000).toFixed(0)}B`,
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
    id: 'epic-fury-vs-liheap',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '2 Days of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * 2),
    kicker: 'a weekend of bombing',
    domesticEmoji: '🔥',
    domesticLabel: 'all of LIHEAP — heating and cooling for 6M low-income households, eliminated',
    domesticCount: `$${(LIHEAP_BUDGET / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'NPR LIHEAP Elimination 2025', url: 'https://www.npr.org/2025/05/15/nx-s1-5389917/trump-budget-proposal-would-end-energy-assistance-program-for-low-income-americans' },
    ],
  },

  {
    id: 'epic-fury-vs-national-parks',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '15 Hours of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * (15 / 24)),
    kicker: 'less than a day shift',
    domesticEmoji: '🏔️',
    domesticLabel: 'the entire National Park Service cut — 400+ parks, 300M visitors/yr',
    domesticCount: `$${(NPS_CUT / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'NPR National Parks Budget 2025', url: 'https://www.npr.org/2025/06/08/nx-s1-5424547/trumps-efforts-to-cut-national-parks-budget-faces-bipartisan-pushback' },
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

  {
    id: 'epic-fury-vs-legal-aid',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '7 Hours of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * (7 / 24)),
    kicker: 'less than a work day',
    domesticEmoji: '⚖️',
    domesticLabel: 'Legal Services Corp — free lawyers for domestic violence, eviction, disability cases',
    domesticCount: `$${(LSC_CUT / 1_000_000).toFixed(0)}M`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'LSC Budget Elimination 2025', url: 'https://www.lsc.gov/press-release/white-house-budget-proposes-eliminating-lsc-defunding-civil-legal-aid-millions-low-income-americans' },
    ],
  },

  {
    id: 'epic-fury-vs-nsf',
    category: 'campaign',
    warEmoji: '💥',
    warLabel: '3 Days of Epic Fury',
    warCost: n(EPIC_FURY_PER_DAY * 3),
    kicker: 'a long weekend',
    domesticEmoji: '🔬',
    domesticLabel: 'the entire NSF cut — 57% of all federal basic science research, proposed gone',
    domesticCount: `$${(NSF_CUT / 1_000_000_000).toFixed(1)}B`,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'NPR NSF Budget Cuts 2025', url: 'https://www.npr.org/2025/05/02/nx-s1-5371720/national-science-foundation-budget-grant-cuts-turmoil' },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ── SCOREBOARD CARDS — split screen comparisons ────────────────
  // ════════════════════════════════════════════════════════════════

  // --- War spending vs domestic alternatives ---

  {
    id: 'score-daily-vs-lunches',
    category: 'daily',
    cardStyle: 'scoreboard',
    favorite: true,
    warEmoji: '💣',
    warLabel: 'Epic Fury — per day',
    warCost: EPIC_FURY_PER_DAY,
    kicker: 'every single day',
    domesticEmoji: '🍎',
    domesticLabel: 'school lunches served',
    domesticCount: n(EPIC_FURY_PER_DAY / SCHOOL_LUNCH),
    domesticCostPer: SCHOOL_LUNCH,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'USDA FNS Reimbursement Rates FY2024', url: 'https://www.fns.usda.gov/cn/rates-reimbursement' },
    ],
  },

  {
    id: 'score-daily-vs-vaccines',
    category: 'daily',
    cardStyle: 'scoreboard',
    warEmoji: '💣',
    warLabel: 'Epic Fury — per day',
    warCost: EPIC_FURY_PER_DAY,
    kicker: 'every single day',
    domesticEmoji: '💉',
    domesticLabel: 'children fully vaccinated',
    domesticCount: n(EPIC_FURY_PER_DAY / VACCINE_CHILD),
    domesticCostPer: VACCINE_CHILD,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'CDC VFC Price List 2024', url: 'https://www.cdc.gov/vaccines/programs/vfc/awardees/vaccine-management/price-list/index.html' },
    ],
  },

  {
    id: 'score-daily-vs-teachers',
    category: 'daily',
    cardStyle: 'scoreboard',
    warEmoji: '💣',
    warLabel: 'Epic Fury — per day',
    warCost: EPIC_FURY_PER_DAY,
    kicker: 'every single day',
    domesticEmoji: '👩‍🏫',
    domesticLabel: 'teacher salaries for one year',
    domesticCount: n(EPIC_FURY_PER_DAY / TEACHER),
    domesticCostPer: TEACHER,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'BLS Teachers 2024', url: BLS },
    ],
  },

  {
    id: 'score-daily-vs-water',
    category: 'daily',
    cardStyle: 'scoreboard',
    warEmoji: '💣',
    warLabel: 'Epic Fury — per day',
    warCost: EPIC_FURY_PER_DAY,
    domesticEmoji: '💧',
    domesticLabel: 'people given clean water for a year',
    domesticCount: n(EPIC_FURY_PER_DAY / CLEAN_WATER),
    domesticCostPer: CLEAN_WATER,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'World Bank Water Report 2023', url: 'https://www.worldbank.org/en/topic/water' },
    ],
  },

  {
    id: 'score-daily-vs-housing',
    category: 'daily',
    cardStyle: 'scoreboard',
    warEmoji: '💣',
    warLabel: 'Epic Fury — per day',
    warCost: EPIC_FURY_PER_DAY,
    domesticEmoji: '🏠',
    domesticLabel: 'affordable homes built',
    domesticCount: n(EPIC_FURY_PER_DAY / HOUSING_UNIT),
    domesticCostPer: HOUSING_UNIT,
    sources: [
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
      { label: 'NAHB Cost of Construction 2024', url: 'https://www.nahb.org/news-and-economics/housing-economics' },
    ],
  },

  // --- Trump budget cuts vs what they funded ---

  {
    id: 'score-fema-cut-vs-homes',
    category: 'doge',
    cardStyle: 'scoreboard',
    favorite: true,
    warEmoji: '🌀',
    warLabel: 'FEMA Cut (Trump 2025)',
    warCost: FEMA_CANCELED,
    kicker: '$11B in disaster payments canceled',
    domesticEmoji: '🏠',
    domesticLabel: 'homes rebuilt after disasters',
    domesticCount: n(FEMA_CANCELED / HOUSING_UNIT),
    domesticCostPer: HOUSING_UNIT,
    sources: [
      { label: 'E&E News FEMA Cancellations 2025', url: 'https://www.eenews.net/articles/fema-canceled-11b-in-disaster-payments-to-states/' },
      { label: 'NAHB Cost of Construction 2024', url: 'https://www.nahb.org/news-and-economics/housing-economics' },
    ],
  },

  {
    id: 'score-va-cut-vs-healthcare',
    category: 'doge',
    cardStyle: 'scoreboard',
    favorite: true,
    warEmoji: '🎖️',
    warLabel: 'VA Cut (Trump 2025)',
    warCost: VA_CUT,
    kicker: 'veterans who fought the wars',
    domesticEmoji: '🏥',
    domesticLabel: "veterans' healthcare covered for a year",
    domesticCount: n(VA_CUT / HEALTHCARE_YR),
    domesticCostPer: HEALTHCARE_YR,
    sources: [
      { label: 'VFW VA Budget Statement 2025', url: 'https://www.vfw.org/' },
      { label: 'CMS Health Expenditures 2023', url: 'https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data' },
    ],
  },

  {
    id: 'score-headstart-cut-vs-kids',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🧒',
    warLabel: 'Head Start Cut (Trump 2025)',
    warCost: HEAD_START_CUT,
    kicker: 'pre-K for the poorest families',
    domesticEmoji: '📚',
    domesticLabel: 'kids in pre-K for a full year',
    domesticCount: n(HEAD_START_CUT / HEAD_START),
    domesticCostPer: HEAD_START,
    sources: [
      { label: 'NAEYC Head Start Cuts 2025', url: 'https://www.naeyc.org/' },
      { label: 'ACF Head Start FY2024', url: 'https://www.acf.hhs.gov/ohs' },
    ],
  },

  {
    id: 'score-nih-cut-vs-grants',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🧬',
    warLabel: 'NIH Cut (Trump 2025)',
    warCost: NIH_CUT_TOTAL,
    kicker: '2,291 grants terminated',
    domesticEmoji: '🔬',
    domesticLabel: 'cancer/disease research grants funded',
    domesticCount: n(NIH_CUT_TOTAL / NIH_R01_GRANT),
    domesticCostPer: NIH_R01_GRANT,
    sources: [
      { label: 'PNAS NIH Terminations 2025', url: 'https://www.pnas.org/doi/10.1073/pnas.2527755123' },
      { label: 'NIH Data Book FY2023', url: 'https://report.nih.gov/nihdatabook/' },
    ],
  },

  {
    id: 'score-cdc-cut-vs-vaccines',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🏥',
    warLabel: 'CDC Cut (Trump 2025)',
    warCost: CDC_CUT,
    kicker: 'disease tracking & pandemic prep',
    domesticEmoji: '💉',
    domesticLabel: 'children fully vaccinated',
    domesticCount: n(CDC_CUT / VACCINE_CHILD),
    domesticCostPer: VACCINE_CHILD,
    sources: [
      { label: 'Science Magazine May 2025', url: 'https://www.science.org/content/article/trump-budget-proposes-deep-cuts-science-agencies' },
      { label: 'CDC VFC Price List 2024', url: 'https://www.cdc.gov/vaccines/programs/vfc/awardees/vaccine-management/price-list/index.html' },
    ],
  },

  {
    id: 'score-epa-cut-vs-water',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🏭',
    warLabel: 'EPA Cut (Trump 2025)',
    warCost: EPA_CUT,
    kicker: 'clean air & water enforcement',
    domesticEmoji: '💧',
    domesticLabel: 'people given clean water for a year',
    domesticCount: n(EPA_CUT / CLEAN_WATER),
    domesticCostPer: CLEAN_WATER,
    sources: [
      { label: 'EPA Budget Overview FY2025', url: 'https://www.epa.gov/planandbudget/budget' },
      { label: 'World Bank Water Report 2023', url: 'https://www.worldbank.org/en/topic/water' },
    ],
  },

  {
    id: 'score-snap-cut-vs-meals',
    category: 'doge',
    cardStyle: 'scoreboard',
    favorite: true,
    warEmoji: '🛒',
    warLabel: 'SNAP Cut (Trump proposal)',
    warCost: SNAP_CUT,
    kicker: '42 million people on food stamps',
    domesticEmoji: '🍲',
    domesticLabel: 'meals for people in food crisis',
    domesticCount: n(SNAP_CUT / WFP_MEAL),
    domesticCostPer: WFP_MEAL,
    sources: [
      { label: 'CBPP SNAP Analysis 2025', url: 'https://www.cbpp.org/research/food-assistance/snap-is-effective-and-efficient' },
      { label: 'WFP USA Cost Per Meal 2024', url: 'https://www.wfpusa.org/' },
    ],
  },

  {
    id: 'score-medicaid-cut-vs-healthcare',
    category: 'doge',
    cardStyle: 'scoreboard',
    favorite: true,
    warEmoji: '🏥',
    warLabel: 'Medicaid Cut (Trump proposal)',
    warCost: MEDICAID_CUT,
    kicker: '90 million Americans on Medicaid',
    domesticEmoji: '🩺',
    domesticLabel: "Americans' healthcare covered for a year",
    domesticCount: n(MEDICAID_CUT / HEALTHCARE_YR),
    domesticCostPer: HEALTHCARE_YR,
    sources: [
      { label: 'CBO Medicaid Projections 2025', url: 'https://www.cbo.gov/topics/health-care/medicaid' },
      { label: 'CMS Health Expenditures 2023', url: 'https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data' },
    ],
  },

  {
    id: 'score-noaa-cut-vs-schools',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🌊',
    warLabel: 'NOAA Cut (Trump 2025)',
    warCost: NOAA_CUT,
    kicker: 'weather forecasts & hurricane warnings',
    domesticEmoji: '🏫',
    domesticLabel: 'public schools built',
    domesticCount: n(NOAA_CUT / SCHOOL),
    domesticCostPer: SCHOOL,
    sources: [
      { label: 'Columbia Sabin Center 2025', url: 'https://climate.law.columbia.edu/' },
      { label: 'NCES School Construction 2024', url: 'https://nces.ed.gov/' },
    ],
  },

  {
    id: 'score-meals-on-wheels-cut-vs-seniors',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '👵',
    warLabel: 'Meals on Wheels Cut (Trump 2025)',
    warCost: MEALS_ON_WHEELS,
    kicker: '2.4 million seniors fed daily',
    domesticEmoji: '🍲',
    domesticLabel: 'meals for seniors',
    domesticCount: n(MEALS_ON_WHEELS / WFP_MEAL),
    domesticCostPer: WFP_MEAL,
    sources: [
      { label: 'Meals on Wheels America 2025', url: 'https://www.mealsonwheelsamerica.org/' },
      { label: 'WFP Cost Per Meal 2024', url: 'https://www.wfpusa.org/' },
    ],
  },

  {
    id: 'score-wic-cut-vs-infants',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🍼',
    warLabel: 'WIC Cut (Trump 2025)',
    warCost: WIC_PROGRAM,
    kicker: 'nutrition for mothers & infants',
    domesticEmoji: '👶',
    domesticLabel: "kids on children's health insurance for a year",
    domesticCount: n(WIC_PROGRAM / CHIP_CHILD_YR),
    domesticCostPer: CHIP_CHILD_YR,
    sources: [
      { label: 'USDA WIC Program Data FY2024', url: 'https://www.fns.usda.gov/wic' },
      { label: 'CMS CHIP Enrollment FY2024', url: 'https://www.medicaid.gov/chip/index.html' },
    ],
  },

  {
    id: 'score-title1-cut-vs-teachers',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '📚',
    warLabel: 'Title I Cut (Trump proposal)',
    warCost: TITLE_I_SCHOOLS,
    kicker: 'funding for low-income schools',
    domesticEmoji: '👩‍🏫',
    domesticLabel: 'teacher salaries for one year',
    domesticCount: n(TITLE_I_SCHOOLS / TEACHER),
    domesticCostPer: TEACHER,
    sources: [
      { label: 'Dept of Ed Title I FY2024', url: 'https://www2.ed.gov/programs/titleiparta/index.html' },
      { label: 'BLS Teachers 2024', url: BLS },
    ],
  },

  {
    id: 'score-section8-cut-vs-housing',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🏘️',
    warLabel: 'Section 8 Cut (Trump proposal)',
    warCost: SECTION_8_CUT,
    kicker: 'housing vouchers for the poorest',
    domesticEmoji: '🏠',
    domesticLabel: 'affordable homes built',
    domesticCount: n(SECTION_8_CUT / HOUSING_UNIT),
    domesticCostPer: HOUSING_UNIT,
    sources: [
      { label: 'CBPP Section 8 Analysis 2025', url: 'https://www.cbpp.org/research/housing/national-and-state-housing-data' },
      { label: 'NAHB Cost of Construction 2024', url: 'https://www.nahb.org/news-and-economics/housing-economics' },
    ],
  },

  {
    id: 'score-irs-cut-vs-pell',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '💰',
    warLabel: 'IRS Enforcement Cut (Trump 2025)',
    warCost: IRS_CUT,
    kicker: 'would have collected $200B+ in taxes',
    domesticEmoji: '🎓',
    domesticLabel: 'Pell Grants for college students',
    domesticCount: n(IRS_CUT / PELL_GRANT),
    domesticCostPer: PELL_GRANT,
    sources: [
      { label: 'CBO IRS Enforcement Projections 2025', url: 'https://www.cbo.gov/publication/59726' },
      { label: 'Dept of Ed Pell Grant AY2023-24', url: 'https://studentaid.gov/understand-aid/types/grants/pell' },
    ],
  },

  {
    id: 'score-liheap-cut-vs-homes',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🔥',
    warLabel: 'LIHEAP Cut (Trump 2025)',
    warCost: LIHEAP_BUDGET,
    kicker: 'heating & cooling for 6M households',
    domesticEmoji: '🏠',
    domesticLabel: 'affordable homes built',
    domesticCount: n(LIHEAP_BUDGET / HOUSING_UNIT),
    domesticCostPer: HOUSING_UNIT,
    sources: [
      { label: 'NPR LIHEAP Elimination 2025', url: 'https://www.npr.org/2025/05/15/nx-s1-5389917/trump-budget-proposal-would-end-energy-assistance-program-for-low-income-americans' },
      { label: 'NAHB Cost of Construction 2024', url: 'https://www.nahb.org/news-and-economics/housing-economics' },
    ],
  },

  {
    id: 'score-cfpb-cut-vs-lunches',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🏦',
    warLabel: 'CFPB Cut (Trump 2025)',
    warCost: CFPB_CUT,
    kicker: '90% of staff fired',
    domesticEmoji: '🍎',
    domesticLabel: 'school lunches served',
    domesticCount: n(CFPB_CUT / SCHOOL_LUNCH),
    domesticCostPer: SCHOOL_LUNCH,
    sources: [
      { label: 'CBS News CFPB Cuts 2025', url: 'https://www.cbsnews.com/news/trump-administration-cutting-nearly-90-percent-consumer-financial-protection-bureau/' },
      { label: 'USDA FNS Reimbursement Rates FY2024', url: 'https://www.fns.usda.gov/cn/rates-reimbursement' },
    ],
  },

  {
    id: 'score-nsf-cut-vs-grants',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🔬',
    warLabel: 'NSF Cut (Trump 2025)',
    warCost: NSF_CUT,
    kicker: '57% of federal basic science',
    domesticEmoji: '🧬',
    domesticLabel: 'research grants funded for a year',
    domesticCount: n(NSF_CUT / NIH_R01_GRANT),
    domesticCostPer: NIH_R01_GRANT,
    sources: [
      { label: 'NPR NSF Budget Cuts 2025', url: 'https://www.npr.org/2025/05/02/nx-s1-5371720/national-science-foundation-budget-grant-cuts-turmoil' },
      { label: 'NIH Data Book FY2023', url: 'https://report.nih.gov/nihdatabook/' },
    ],
  },

  {
    id: 'score-nea-cut-vs-schools',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🎭',
    warLabel: 'NEA + NEH Cut (Trump 2025)',
    warCost: NEA_NEH_BUDGET,
    kicker: 'every federal dollar for the arts',
    domesticEmoji: '🏫',
    domesticLabel: 'public schools built',
    domesticCount: n(NEA_NEH_BUDGET / SCHOOL),
    domesticCostPer: SCHOOL,
    sources: [
      { label: 'NPR NEA/NEH Elimination 2025', url: 'https://www.npr.org/sections/arts/' },
      { label: 'NCES School Construction 2024', url: 'https://nces.ed.gov/' },
    ],
  },

  {
    id: 'score-nps-cut-vs-lunches',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🏔️',
    warLabel: 'National Parks Cut (Trump 2025)',
    warCost: NPS_CUT,
    kicker: '400+ parks, 300M visitors/yr',
    domesticEmoji: '🍎',
    domesticLabel: 'school lunches served',
    domesticCount: n(NPS_CUT / SCHOOL_LUNCH),
    domesticCostPer: SCHOOL_LUNCH,
    sources: [
      { label: 'NPR National Parks Budget 2025', url: 'https://www.npr.org/2025/06/08/nx-s1-5424547/trumps-efforts-to-cut-national-parks-budget-faces-bipartisan-pushback' },
      { label: 'USDA FNS Reimbursement Rates FY2024', url: 'https://www.fns.usda.gov/cn/rates-reimbursement' },
    ],
  },

  {
    id: 'score-usda-food-cut-vs-meals',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🌾',
    warLabel: 'USDA Food Programs Cut (Trump 2025)',
    warCost: USDA_LOCAL_FOOD,
    kicker: 'local food for schools & food banks',
    domesticEmoji: '🍲',
    domesticLabel: 'meals for people in food crisis',
    domesticCount: n(USDA_LOCAL_FOOD / WFP_MEAL),
    domesticCostPer: WFP_MEAL,
    sources: [
      { label: 'CNBC USDA Cuts 2025', url: 'https://www.cnbc.com/2025/03/11/usda-cuts-over-1-billion-in-funding-for-schools-local-food-purchases.html' },
      { label: 'WFP Cost Per Meal 2024', url: 'https://www.wfpusa.org/' },
    ],
  },

  {
    id: 'score-lsc-cut-vs-homes',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '⚖️',
    warLabel: 'Legal Aid Cut (Trump 2025)',
    warCost: LSC_CUT,
    kicker: 'free lawyers for DV & eviction',
    domesticEmoji: '🏠',
    domesticLabel: 'affordable homes built',
    domesticCount: n(LSC_CUT / HOUSING_UNIT),
    domesticCostPer: HOUSING_UNIT,
    sources: [
      { label: 'LSC Budget Elimination 2025', url: 'https://www.lsc.gov/press-release/white-house-budget-proposes-eliminating-lsc-defunding-civil-legal-aid-millions-low-income-americans' },
      { label: 'NAHB Cost of Construction 2024', url: 'https://www.nahb.org/news-and-economics/housing-economics' },
    ],
  },

  {
    id: 'score-school-lunch-cut-vs-kids',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🍎',
    warLabel: 'School Lunch Cuts (Trump proposal)',
    warCost: SCHOOL_LUNCH_PROG,
    kicker: '30 million kids fed daily',
    domesticEmoji: '🧒',
    domesticLabel: 'kids in Head Start for a year',
    domesticCount: n(SCHOOL_LUNCH_PROG / HEAD_START),
    domesticCostPer: HEAD_START,
    sources: [
      { label: 'USDA FNS School Lunch FY2024', url: 'https://www.fns.usda.gov/nslp' },
      { label: 'ACF Head Start FY2024', url: 'https://www.acf.hhs.gov/ohs' },
    ],
  },

  {
    id: 'score-clean-energy-cut-vs-homes',
    category: 'doge',
    cardStyle: 'scoreboard',
    favorite: true,
    warEmoji: '⚡',
    warLabel: 'Clean Energy Credits Repealed',
    warCost: CLEAN_ENERGY_CUT,
    kicker: '$540B in solar, EV, heat pump credits',
    domesticEmoji: '🏠',
    domesticLabel: 'affordable homes built',
    domesticCount: n(CLEAN_ENERGY_CUT / HOUSING_UNIT),
    domesticCostPer: HOUSING_UNIT,
    sources: [
      { label: 'CNBC OBBBA Jul 2025', url: 'https://www.cnbc.com/2025/07/03/trump-one-big-beautiful-bill-oil-gas-coal-solar-wind-ira-tax-incentive-repeal.html' },
      { label: 'NAHB Cost of Construction 2024', url: 'https://www.nahb.org/news-and-economics/housing-economics' },
    ],
  },

  {
    id: 'score-foreign-aid-cut-vs-vaccines',
    category: 'doge',
    cardStyle: 'scoreboard',
    warEmoji: '🌍',
    warLabel: 'Foreign Aid Frozen (Trump 2025)',
    warCost: FOREIGN_AID_CUT,
    kicker: 'diplomacy defunded',
    domesticEmoji: '💉',
    domesticLabel: 'children fully vaccinated',
    domesticCount: n(FOREIGN_AID_CUT / VACCINE_CHILD),
    domesticCostPer: VACCINE_CHILD,
    sources: [
      { label: 'Brookings USAID Dismantling 2025', url: 'https://www.brookings.edu/articles/the-dismantling-of-usaid/' },
      { label: 'CDC VFC Price List 2024', url: 'https://www.cdc.gov/vaccines/programs/vfc/awardees/vaccine-management/price-list/index.html' },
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
  // ── INVOICE CARD — contractor name [REDACTED] ──────────────────
  // ════════════════════════════════════════════════════════════════

  {
    id: 'invoice-redacted',
    category: 'campaign',
    cardStyle: 'invoice',
    favorite: true,
    warEmoji: '📄',
    warLabel: '[REDACTED] Defense Contractor — Invoice',
    warCost: 850 * TOMAHAWK + 92 * THAAD + 402 * PATRIOT_PAC3 + 48 * SM3_IIA,
    domesticEmoji: '🧒',
    domesticLabel: 'kids in Head Start for a year',
    domesticCount: n((850 * TOMAHAWK + 92 * THAAD + 402 * PATRIOT_PAC3 + 48 * SM3_IIA) / HEAD_START),
    domesticCostPer: HEAD_START,
    lineItems: [
      { name: 'Tomahawk Block V', qty: 850, cost: '$1.87B' },
      { name: 'THAAD Interceptor', qty: 92, cost: '$1.17B' },
      { name: 'PAC-3 MSE', qty: 402, cost: '$1.69B' },
      { name: 'SM-3 Block IIA', qty: 48, cost: '$1.34B' },
    ],
    footerNote: 'This invoice exceeds the combined annual budgets of Head Start, WIC, and Meals on Wheels. Payment due: immediately. Returns: not accepted.',
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'ACF Head Start FY2024', url: 'https://www.acf.hhs.gov/ohs' },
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
      { name: 'Tomahawk (house special)', qty: '850×', cost: '$1.87B' },
      { name: 'THAAD (chef\'s pick)', qty: '92×', cost: '$1.17B' },
      { name: 'PAC-3 (à la carte)', qty: '402×', cost: '$1.69B' },
      { name: 'Carrier Group (6-day rental)', qty: '1×', cost: '$39M' },
    ],
    footerNote: 'Bill comped by cutting: FEMA disaster relief ($11B) · Veterans healthcare ($22B) · Head Start ($1.4B) · Meals on Wheels ($1.4B) · School lunches ($16.6B) · SNAP ($230B over 10yr)',
    sources: [
      { label: 'GAO Weapons Procurement FY2024', url: DOD_PROCUREMENT },
      { label: 'CSIS Epic Fury Cost Estimate 2026', url: CSIS_EPIC_FURY },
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
