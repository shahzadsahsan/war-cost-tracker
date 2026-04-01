import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ALL_CARDS, getCardById } from '@/lib/cards';
import CardPageClient from './CardPageClient';

function formatCount(n: number | string): string {
  if (typeof n === 'string') return n;
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000)     return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)         return n.toLocaleString();
  return n.toString();
}

function formatDollars(n: number): string {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000)     return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)         return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n}`;
}

export function generateStaticParams() {
  return ALL_CARDS.map(card => ({ id: card.id }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  const card = getCardById(id);
  if (!card) return { title: 'Card Not Found' };

  const cost = formatDollars(card.warCost);
  const count = formatCount(card.domesticCount);
  const title = `${cost} = ${count} ${card.domesticLabel}`;
  const description = `${card.warLabel} costs ${cost}. That's ${count} ${card.domesticLabel}. See the math.`;

  return {
    title: `${title} | This Day in Missiles`,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      siteName: 'This Day in Missiles',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function CardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const card = getCardById(id);
  if (!card) notFound();

  const cardIndex = ALL_CARDS.findIndex(c => c.id === id);

  return <CardPageClient card={card} cardIndex={cardIndex >= 0 ? cardIndex : 0} />;
}
