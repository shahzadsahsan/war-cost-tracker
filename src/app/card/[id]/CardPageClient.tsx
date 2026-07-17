'use client';

import { useState, useEffect, useRef } from 'react';
import { ALL_CARDS, type Card } from '@/lib/cards';
import { StyledCard } from '@/components/Card';
import { useCardDims } from '@/lib/cardDims';

function formatCount(n: number | string): string {
  if (typeof n === 'string') return n;
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000)     return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)         return n.toLocaleString();
  return n.toString();
}

interface CardPageClientProps {
  card: Card;
  cardIndex: number;
}

export default function CardPageClient({ card, cardIndex }: CardPageClientProps) {
  const [showSources, setShowSources] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const [cardScale, setCardScale] = useState(1);
  const { w: cardW, h: cardH, isMobile } = useCardDims();

  useEffect(() => {
    const recalc = () => {
      if (!stageRef.current) return;
      const stageH = stageRef.current.clientHeight;
      const stageW = stageRef.current.clientWidth;
      const availH = stageH - (isMobile ? 8 : 32);
      const availW = stageW - (isMobile ? 8 : 40);
      const scaleH = availH / cardH;
      const scaleW = availW / cardW;
      setCardScale(Math.min(1.6, scaleH, scaleW));
    };
    recalc();
    window.addEventListener('resize', recalc);
    return () => window.removeEventListener('resize', recalc);
  }, [cardW, cardH, isMobile]);

  // Escape key closes sources
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSources(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="page-root">
      {/* ── Header ── */}
      <header style={{
        padding: '16px 24px 12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid #E8D998',
        flexShrink: 0,
        position: 'relative',
        zIndex: 2,
      }}>
        <div>
          <a href="/" style={{ textDecoration: 'none' }}>
            <h1 style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 20,
              color: '#8B7332',
              letterSpacing: '0.08em',
              lineHeight: 1,
            }}>
              Miss-ile-Lago
            </h1>
          </a>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 9,
            color: '#C9A84C',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            marginTop: 3,
          }}>
            What your missiles could have bought
          </p>
        </div>
      </header>

      {/* ── Card stage ── */}
      <div ref={stageRef} style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px 20px',
        position: 'relative',
        overflow: 'hidden',
        minHeight: 0,
      }}>
        <div style={{
          transformOrigin: 'center center',
          transform: `scale(${cardScale})`,
        }}>
          <StyledCard
            card={card}
            format="square"
            index={cardIndex}
            total={ALL_CARDS.length}
            onSourcesClick={() => setShowSources(true)}
          />
        </div>
      </div>

      {/* ── Footer ── */}
      <footer style={{
        padding: '10px 24px 14px',
        borderTop: '1px solid #E8D998',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
        position: 'relative',
        zIndex: 2,
      }}>
        <a
          href="/"
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#999',
            textDecoration: 'none',
          }}
        >
          ← See all cards
        </a>
        <ShareControls cardId={card.id} card={card} />
      </footer>

      {/* ── Sources drawer ── */}
      {showSources && (
        <div
          onClick={() => setShowSources(false)}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.3)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#FFFFFF',
              borderRadius: '16px 16px 0 0',
              padding: '24px 28px 32px',
              maxWidth: 440,
              width: '100%',
              boxShadow: '0 -4px 24px rgba(0,0,0,0.1)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <p style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#999',
              }}>
                Sources
              </p>
              <button
                onClick={() => setShowSources(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 18,
                  color: '#999',
                  cursor: 'pointer',
                  padding: '4px 8px',
                }}
              >
                ×
              </button>
            </div>

            <p style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 16,
              color: '#1A1A1A',
              marginBottom: 16,
            }}>
              {card.warLabel} → {formatCount(card.domesticCount)} {card.domesticLabel}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {card.sources.map((src, i) => (
                <div key={i}>
                  {src.url ? (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: 12,
                        color: '#1A1A1A',
                        textDecoration: 'underline',
                        textDecorationColor: '#DDD',
                        textUnderlineOffset: '3px',
                      }}
                    >
                      {src.label} ↗
                    </a>
                  ) : (
                    <span style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 12,
                      color: '#999',
                    }}>
                      {src.label}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <p style={{
              fontFamily: "'Newsreader', Georgia, serif",
              fontSize: 12,
              color: '#AAA',
              fontStyle: 'italic',
              marginTop: 20,
              lineHeight: 1.5,
            }}>
              These are opportunity-cost comparisons — they show what the same money could fund,
              not how budgets are allocated. The math is simple division. The conclusions are yours.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function ShareControls({ cardId, card }: { cardId: string; card: Card }) {
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);
  const url = typeof window !== 'undefined'
    ? `${window.location.origin}/card/${cardId}`
    : `https://www.missilelago.com/card/${cardId}`;

  const shareText = `${card.warLabel}: $${(card.warCost / 1_000_000).toFixed(1)}M = ${typeof card.domesticCount === 'string' ? card.domesticCount : card.domesticCount.toLocaleString()} ${card.domesticLabel}.`;

  async function handleShareLink() {
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({
          title: 'Miss-ile-Lago',
          text: shareText,
          url,
        });
        return;
      } catch {
        // user cancelled or unsupported — fall through to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // noop
    }
  }

  // Share the PNG image itself — uses the OG image route as the source.
  // On iOS this gives the share sheet with Instagram Stories, Save to Photos, etc.
  // On desktop this opens the PNG in a new tab for right-click save.
  async function handleShareImage() {
    setSharing(true);
    try {
      const imageUrl = `/card/${cardId}/opengraph-image`;
      const resp = await fetch(imageUrl);
      const blob = await resp.blob();
      const file = new File([blob], `missilelago-${cardId}.png`, { type: blob.type || 'image/png' });

      if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: 'Miss-ile-Lago', text: shareText, url });
          return;
        } catch {
          // user cancelled — fall through
        }
      }

      // Fallback — open image in new tab so iOS users can long-press save; desktop users can right-click
      const blobUrl = URL.createObjectURL(blob);
      const win = window.open(blobUrl, '_blank', 'noopener,noreferrer');
      if (!win) {
        const link = document.createElement('a');
        link.download = `missilelago-${cardId}.png`;
        link.href = blobUrl;
        link.click();
      }
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
    } catch (e) {
      console.error(e);
    } finally {
      setSharing(false);
    }
  }

  const btn: React.CSSProperties = {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 10,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: '#5A4A15',
    background: 'transparent',
    border: '1px solid #C9A84C',
    borderRadius: 6,
    padding: '6px 12px',
    cursor: 'pointer',
    textDecoration: 'none',
  };

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <button onClick={handleShareLink} style={btn}>
        {copied ? '✓ Link copied' : 'Share link'}
      </button>
      <button onClick={handleShareImage} disabled={sharing} style={{ ...btn, opacity: sharing ? 0.6 : 1 }}>
        {sharing ? 'Loading…' : 'Save ↗ share'}
      </button>
    </div>
  );
}
