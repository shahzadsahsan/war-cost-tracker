import { ImageResponse } from 'next/og';
import { getCardById } from '@/lib/cards';

export const alt = 'Miss-ile-Lago card';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

function formatDollars(n: number): string {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000)     return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)         return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n}`;
}

function formatCount(n: number | string): string {
  if (typeof n === 'string') return n;
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000)     return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)         return n.toLocaleString();
  return n.toString();
}

export default async function OgImage({ params }: { params: { id: string } }) {
  const card = getCardById(params.id);
  if (!card) {
    return new ImageResponse(
      (
        <div style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#FFFEF5',
          fontSize: 48,
          color: '#8B7332',
        }}>
          Miss-ile-Lago
        </div>
      ),
      { ...size },
    );
  }

  const cost = formatDollars(card.warCost);
  const count = formatCount(card.domesticCount);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(180deg, #FFFEF5 0%, #FBF8ED 100%)',
          position: 'relative',
          padding: '60px 80px',
          color: '#2A1F00',
        }}
      >
        {/* Top bar — brand */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 18,
          color: '#8B7332',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}>
          <span style={{ fontWeight: 700 }}>Miss-ile-Lago</span>
          <span style={{ color: '#C9A84C' }}>missilelago.com</span>
        </div>

        {/* Decorative rule */}
        <div style={{
          width: 80,
          height: 3,
          background: '#C9A84C',
          margin: '40px 0 24px',
        }} />

        {/* War side */}
        <div style={{ display: 'flex', flexDirection: 'column', marginBottom: 28 }}>
          <span style={{
            fontSize: 22,
            color: '#8B7332',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            marginBottom: 12,
          }}>
            {card.warEmoji} {card.warLabel}
          </span>
          <span style={{
            fontSize: 120,
            fontWeight: 700,
            color: '#2A1F00',
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}>
            {cost}
          </span>
        </div>

        {/* Equals */}
        <div style={{
          fontSize: 48,
          color: '#C9A84C',
          marginBottom: 16,
          fontStyle: 'italic',
        }}>
          =
        </div>

        {/* Domestic side */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{
            fontSize: 72,
            fontWeight: 700,
            color: '#5A4A15',
            lineHeight: 1.05,
            letterSpacing: '-0.01em',
            marginBottom: 8,
          }}>
            {card.domesticEmoji} {count}
          </span>
          <span style={{
            fontSize: 32,
            color: '#3D2E00',
            lineHeight: 1.2,
            fontStyle: 'italic',
          }}>
            {card.domesticLabel}
          </span>
        </div>

        {/* Source credit — bottom */}
        <div style={{
          position: 'absolute',
          bottom: 40,
          left: 80,
          right: 80,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 16,
          color: '#8B7332',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}>
          <span>
            Sources: {card.sources.slice(0, 2).map(s => s.label.replace(/\d{4}/g, '').trim()).join(' · ')}
          </span>
          <span style={{ color: '#C9A84C' }}>
            {card.id}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
