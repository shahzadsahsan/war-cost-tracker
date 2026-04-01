'use client';

import { useState, useEffect, useRef } from 'react';
import { ALL_CARDS, type Card } from '@/lib/cards';
import { ComparisonCard } from '@/components/Card';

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

  useEffect(() => {
    const recalc = () => {
      if (!stageRef.current) return;
      const stageH = stageRef.current.clientHeight;
      const stageW = stageRef.current.clientWidth;
      const availH = stageH - 32;
      const availW = stageW - 40;
      const scaleH = availH / 400;
      const scaleW = availW / 400;
      setCardScale(Math.min(1.6, scaleH, scaleW));
    };
    recalc();
    window.addEventListener('resize', recalc);
    return () => window.removeEventListener('resize', recalc);
  }, []);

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
        borderBottom: '1px solid rgba(0,0,0,0.06)',
        flexShrink: 0,
        position: 'relative',
        zIndex: 2,
      }}>
        <div>
          <a href="/" style={{ textDecoration: 'none' }}>
            <h1 style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 17,
              color: '#1A1A1A',
              letterSpacing: '-0.01em',
              lineHeight: 1,
            }}>
              This Day in Missiles
            </h1>
          </a>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 9,
            color: '#999',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginTop: 3,
          }}>
            What America chose not to fund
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
          <ComparisonCard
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
        borderTop: '1px solid rgba(0,0,0,0.06)',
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
        <span style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          color: '#CCC',
        }}>
          thisdayinmissiles.com
        </span>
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
