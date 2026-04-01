export function formatCurrency(amount: number, compact = false): string {
  if (compact) {
    if (amount >= 1_000_000_000_000) return `$${(amount / 1_000_000_000_000).toFixed(1)}T`;
    if (amount >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(1)}B`;
    if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
    if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`;
    return `$${amount.toFixed(0)}`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number, compact = false): string {
  if (compact) {
    if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(1)}B`;
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
    return num.toFixed(0);
  }
  return new Intl.NumberFormat('en-US').format(Math.floor(num));
}

export function calculateCurrentCost(
  anchorDate: string,
  anchorAmount: number,
  dailyRate: number
): number {
  const now = new Date();
  const anchor = new Date(anchorDate);
  const diffMs = now.getTime() - anchor.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return anchorAmount + (dailyRate * diffDays);
}

export function calculateSinceOpened(dailyRate: number, openedAt: number): number {
  const now = Date.now();
  const elapsedSeconds = (now - openedAt) / 1000;
  const perSecond = dailyRate / 86400;
  return perSecond * elapsedSeconds;
}

export function getTimeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days > 365) return `${Math.floor(days / 365)} year${Math.floor(days / 365) > 1 ? 's' : ''} ago`;
  if (days > 30) return `${Math.floor(days / 30)} month${Math.floor(days / 30) > 1 ? 's' : ''} ago`;
  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
  return 'today';
}

export function getRandomComparison(totalCost: number, domesticCosts: Record<string, { cost: number; label: string }>): { count: string; label: string } {
  const keys = Object.keys(domesticCosts);
  const key = keys[Math.floor(Math.random() * keys.length)];
  const item = domesticCosts[key];
  const count = Math.floor(totalCost / item.cost);
  return { count: formatNumber(count, true), label: item.label };
}
