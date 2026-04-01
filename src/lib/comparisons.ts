export interface ComparisonItem {
  label: string;
  costPer: number;
  unit: string;
  emoji: string;
  category: 'education' | 'health' | 'food' | 'housing' | 'aid' | 'infrastructure';
  source: string;
  dogeContext?: string;
}

export const domesticItems: ComparisonItem[] = [
  // Education
  { label: "Public schools built", costPer: 35_000_000, unit: "schools", emoji: "🏫", category: "education", source: "K-12 Construction Report 2024" },
  { label: "Teacher salaries funded for a year", costPer: 65_000, unit: "teachers", emoji: "👩‍🏫", category: "education", source: "NCES/BLS 2024", dogeContext: "$6B in education grants withheld by admin" },
  { label: "Pell Grants awarded", costPer: 5_300, unit: "grants", emoji: "🎓", category: "education", source: "Dept of Ed AY2023-24" },
  { label: "Children in Head Start for a year", costPer: 12_000, unit: "children", emoji: "🧒", category: "education", source: "HeadStart.gov FY2024", dogeContext: "Head Start staff cut 40-50%. 778,000 children affected." },
  { label: "Full years of in-state college tuition", costPer: 11_610, unit: "students", emoji: "📚", category: "education", source: "College Board 2024-25" },
  { label: "School lunches served", costPer: 4.01, unit: "meals", emoji: "🍎", category: "food", source: "USDA NSLP FY2024" },

  // Health
  { label: "Americans' healthcare covered for a year", costPer: 14_570, unit: "people", emoji: "🏥", category: "health", source: "CMS 2023" },
  { label: "Children insured through CHIP for a year", costPer: 1_700, unit: "children", emoji: "👶", category: "health", source: "CMS FY2024" },
  { label: "Children fully vaccinated", costPer: 65, unit: "children", emoji: "💉", category: "health", source: "CDC VFC 2024" },
  { label: "Nurse salaries funded for a year", costPer: 93_600, unit: "nurses", emoji: "🩺", category: "health", source: "BLS 2024" },

  // Food
  { label: "WFP meals served worldwide", costPer: 0.50, unit: "meals", emoji: "🍲", category: "food", source: "WFP USA 2024", dogeContext: "SNAP benefits cut $7B" },
  { label: "Families fed through SNAP for a year", costPer: 2_244, unit: "families", emoji: "🛒", category: "food", source: "USDA ERS", dogeContext: "42M+ Americans rely on SNAP. Benefits reduced." },

  // Housing
  { label: "Affordable housing units built", costPer: 100_000, unit: "homes", emoji: "🏠", category: "housing", source: "NAHB 2024" },
  { label: "Homeless people housed for a year", costPer: 16_479, unit: "people", emoji: "🛏️", category: "housing", source: "Natl Alliance End Homelessness" },

  // Foreign Aid
  { label: "People given clean water for a year", costPer: 16, unit: "people", emoji: "💧", category: "aid", source: "World Bank 2023" },
  { label: "Times the entire PEPFAR budget", costPer: 7_100_000_000, unit: "×", emoji: "🎗️", category: "aid", source: "KFF", dogeContext: "PEPFAR cut 59% — 20M+ HIV patients at risk" },
  { label: "Times the entire EPA annual budget", costPer: 6_000_000_000, unit: "×", emoji: "🌱", category: "aid", source: "EPA FY2025" },
  { label: "Firefighter salaries funded for a year", costPer: 59_530, unit: "firefighters", emoji: "🚒", category: "infrastructure", source: "BLS 2024" },
  { label: "Social Security payments (1 month)", costPer: 1_976, unit: "payments", emoji: "👴", category: "infrastructure", source: "SSA 2025" },
];

export interface TimeFrame {
  key: string;
  label: string;
  shortLabel: string;
  days: number;
}

export const timeFrames: TimeFrame[] = [
  { key: 'day', label: 'One Day of War', shortLabel: '1 Day', days: 1 },
  { key: 'week', label: 'One Week of War', shortLabel: '1 Week', days: 7 },
  { key: 'month', label: 'One Month of War', shortLabel: '1 Month', days: 30 },
  { key: 'year', label: 'One Year of War', shortLabel: '1 Year', days: 365 },
];

export const DAILY_RATE = {
  low: 180_000_000,
  mid: 220_000_000,
  high: 280_000_000,
};

export function getRandomItems(count: number): ComparisonItem[] {
  const shuffled = [...domesticItems].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function formatBigNumber(n: number): string {
  if (n >= 1_000_000_000_000) return `${(n / 1_000_000_000_000).toFixed(1)} trillion`;
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)} billion`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)} million`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toFixed(0);
}

export function formatDollars(n: number): string {
  if (n >= 1_000_000_000_000) return `$${(n / 1_000_000_000_000).toFixed(1)}T`;
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(0)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n.toFixed(0)}`;
}
