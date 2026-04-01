'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ALL_CARDS, type Card, type CardFormat } from '@/lib/cards';
import { ComparisonCard, CTACard, PeekCard, StyledCard } from '@/components/Card';

const DIRECTORY_URL = 'https://www.congress.gov/members/find-your-member';
const CTA_INTERVAL = 5;

// War start: Feb 28 2026 01:15 ET (CENTCOM press release)
// Cost estimates vary: CSIS $3.7B/first 100hrs (~$890M/day early phase),
// Pentagon told Congress $11.3B/first 6 days (~$1.88B/day sustained).
// We use the Pentagon's sustained rate as the midpoint.
const WAR_START = new Date('2026-02-28T06:15:00Z'); // 1:15am ET = 6:15 UTC
const COST_PER_DAY_LOW  = 890_000_000;  // CSIS early phase estimate
const COST_PER_DAY_HIGH = 1_880_000_000; // Pentagon sustained estimate
const COST_PER_DAY_MID  = 1_400_000_000; // midpoint for counter
const COST_PER_MS = COST_PER_DAY_MID / 86_400_000;
const US_HOUSEHOLDS = 131_000_000;

// Shuffle array (Fisher-Yates)
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Build deck: favorites first (shuffled), then rest (shuffled), CTA every 5
type DeckItem = { type: 'card'; card: Card } | { type: 'cta' };

function buildDeck(cards: Card[]): DeckItem[] {
  const favorites = shuffle(cards.filter(c => c.favorite));
  const rest = shuffle(cards.filter(c => !c.favorite));
  const ordered = [...favorites, ...rest];

  const deck: DeckItem[] = [];
  for (let i = 0; i < ordered.length; i++) {
    deck.push({ type: 'card', card: ordered[i] });
    if ((i + 1) % CTA_INTERVAL === 0 && i < ordered.length - 1) {
      deck.push({ type: 'cta' });
    }
  }
  return deck;
}

// Rotating nav labels
const NEXT_LABELS = [
  'it gets worse →',
  'keep going →',
  'there\'s more →',
  'not done yet →',
  'still going →',
  'one more →',
  'guess what else →',
  'wait for it →',
];

const PREV_LABELS = [
  '← wait go back',
  '← that last one',
  '← hold on',
  '← one sec',
];

export default function Home() {
  const [showHero, setShowHero] = useState(true);
  const [totalCost, setTotalCost] = useState(0);
  const [deck, setDeck] = useState(() => buildDeck(ALL_CARDS));
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [showSources, setShowSources] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const [cardScale, setCardScale] = useState(1);

  // Running cost counter
  useEffect(() => {
    const update = () => {
      const elapsed = Date.now() - WAR_START.getTime();
      setTotalCost(Math.max(0, elapsed * COST_PER_MS));
    };
    update();
    const interval = setInterval(update, 47); // ~21fps, smooth enough
    return () => clearInterval(interval);
  }, []);

  // Recalculate card scale
  useEffect(() => {
    const recalc = () => {
      if (!stageRef.current) return;
      const stageH = stageRef.current.clientHeight;
      const stageW = stageRef.current.clientWidth;
      const availH = stageH - 32;
      const availW = stageW - 120;
      const scaleH = availH / 400;
      const scaleW = availW / 400;
      setCardScale(Math.min(1.6, scaleH, scaleW));
    };
    recalc();
    window.addEventListener('resize', recalc);
    return () => window.removeEventListener('resize', recalc);
  }, []);

  const total = deck.length;
  const item = deck[index];

  // Prev/next items for peek cards
  const prevIndex = index === 0 ? total - 1 : index - 1;
  const nextIndex = index === total - 1 ? 0 : index + 1;
  const prevItem = deck[prevIndex];
  const nextItem = deck[nextIndex];

  const go = useCallback((dir: 1 | -1) => {
    setDirection(dir);
    setShowSources(false);
    setIndex(i => {
      const next = i + dir;
      if (next < 0) return total - 1;
      if (next >= total) return 0;
      return next;
    });
  }, [total]);

  const reshuffle = useCallback(() => {
    setDeck(buildDeck(ALL_CARDS));
    setIndex(0);
    setShowSources(false);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') go(1);
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   go(-1);
      if (e.key === 'Escape') setShowSources(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [go]);

  // Touch/swipe
  useEffect(() => {
    let startX = 0;
    const onStart = (e: TouchEvent) => { startX = e.touches[0].clientX; };
    const onEnd   = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    };
    window.addEventListener('touchstart', onStart);
    window.addEventListener('touchend', onEnd);
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, [go]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit:  (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0, scale: 0.95 }),
  };

  const currentCard = item.type === 'card' ? item.card : null;
  const nextLabel = NEXT_LABELS[index % NEXT_LABELS.length];
  const prevLabel = PREV_LABELS[index % PREV_LABELS.length];

  // Format counter for hero
  const formatBillions = (n: number) => {
    if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`;
    if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
    return '$0';
  };
  const perHousehold = totalCost / US_HOUSEHOLDS;
  const formatHousehold = (n: number) => {
    if (n >= 1000) return `$${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
    if (n >= 1) return `$${n.toFixed(2)}`;
    return '$0';
  };

  // Low/high range for display
  const elapsedMs = Math.max(0, Date.now() - WAR_START.getTime());
  const elapsedDays = elapsedMs / 86_400_000;
  const costLow = elapsedDays * COST_PER_DAY_LOW;
  const costHigh = elapsedDays * COST_PER_DAY_HIGH;

  // ── HERO LANDING PAGE ──────────────────────────────────
  if (showHero) {
    return (
      <div className="page-root" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        textAlign: 'center',
        gap: 0,
        minHeight: '100dvh',
      }}>
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#666',
          marginBottom: 12,
        }}>
          SINCE FEBRUARY 28, 2026
        </p>

        <p style={{
          fontFamily: "'Newsreader', Georgia, serif",
          fontSize: 16,
          color: '#555',
          marginBottom: 14,
        }}>
          Estimated U.S. spending on Operation Epic Fury
        </p>

        <h1 style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 'clamp(44px, 10vw, 80px)',
          color: '#1A1A1A',
          letterSpacing: '-0.03em',
          lineHeight: 1,
          marginBottom: 6,
        }}>
          {formatBillions(totalCost)}
        </h1>

        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11,
          color: '#888',
          letterSpacing: '0.06em',
          marginBottom: 6,
        }}>
          range: {formatBillions(costLow)} – {formatBillions(costHigh)}
        </p>

        <p style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 'clamp(18px, 4vw, 26px)',
          color: '#444',
          marginBottom: 32,
        }}>
          spent bombing Iran
        </p>

        <div style={{
          background: '#FFFFFF',
          borderRadius: 12,
          padding: '24px 32px',
          boxShadow: '0 2px 24px rgba(0,0,0,0.06)',
          marginBottom: 32,
          maxWidth: 360,
          width: '100%',
        }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#888',
            marginBottom: 8,
          }}>
            YOUR HOUSEHOLD'S TAB
          </p>
          <p style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 'clamp(32px, 7vw, 48px)',
            color: '#1A1A1A',
            letterSpacing: '-0.02em',
            lineHeight: 1,
            marginBottom: 6,
          }}>
            {formatHousehold(perHousehold)}
          </p>
          <p style={{
            fontFamily: "'Newsreader', Georgia, serif",
            fontSize: 15,
            color: '#777',
            fontStyle: 'italic',
          }}>
            and counting
          </p>
        </div>

        {/* Fanned card preview */}
        <div style={{
          position: 'relative',
          width: 280,
          height: 80,
          marginBottom: 20,
        }}>
          {[-18, -9, 0, 9, 18].map((angle, i) => (
            <div key={i} style={{
              position: 'absolute',
              left: '50%',
              bottom: 0,
              width: 60,
              height: 72,
              marginLeft: -30,
              background: '#fff',
              borderRadius: 6,
              boxShadow: '0 1px 8px rgba(0,0,0,0.08)',
              transform: `rotate(${angle}deg) translateY(${Math.abs(angle) * 0.3}px)`,
              transformOrigin: 'bottom center',
              border: '1px solid #E8E5DE',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              zIndex: 5 - Math.abs(i - 2),
            }}>
              {['🚀', '🎖️', '🍎', '💣', '🧒'][i]}
            </div>
          ))}
        </div>

        <button
          onClick={() => setShowHero(false)}
          className="hero-cta-btn"
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            background: '#1A1A1A',
            color: '#F5F3EE',
            border: 'none',
            borderRadius: 10,
            padding: '20px 40px',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            width: '100%',
            maxWidth: 400,
            marginBottom: 24,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          💵 See what your {formatHousehold(perHousehold)} bought 💵
        </button>

        {/* Sources */}
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          color: '#999',
          letterSpacing: '0.04em',
          maxWidth: 380,
          lineHeight: 1.7,
          textAlign: 'center',
        }}>
          <span style={{ fontWeight: 600, color: '#777' }}>Sources:</span>{' '}
          Pentagon briefing to Congress, $11.3B/first 6 days ({' '}
          <a href="https://www.militarytimes.com/news/pentagon-congress/2026/03/12/price-tag-for-epic-fury-tops-11-billion-in-first-six-days-pentagon-tells-congress/" target="_blank" rel="noopener noreferrer" style={{ color: '#777', textDecoration: 'underline', textUnderlineOffset: '2px' }}>Military Times</a>
          ) · CSIS $3.7B/first 100hrs ({' '}
          <a href="https://www.csis.org/analysis/37-billion-estimated-cost-epic-furys-first-100-hours" target="_blank" rel="noopener noreferrer" style={{ color: '#777', textDecoration: 'underline', textUnderlineOffset: '2px' }}>CSIS</a>
          ) · Counter uses midpoint of analyst range.
        </div>
      </div>
    );
  }

  return (
    <div className="page-root">
      {/* ── Header ───────────────────────────────────── */}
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
          <h1 style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 17,
            color: '#1A1A1A',
            letterSpacing: '-0.01em',
            lineHeight: 1,
          }}>
            This Day in Missiles
          </h1>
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

      {/* ── Card stage ───────────────────────────────── */}
      <div ref={stageRef} style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px 16px',
        position: 'relative',
        overflowX: 'clip',
        overflowY: 'visible',
        minHeight: 0,
      }}>
        {/* Peek preview: previous card */}
        <PeekCard
          item={prevItem}
          side="left"
          onClick={() => go(-1)}
          label={prevLabel}
        />

        {/* Main card */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index + (item.type === 'card' ? item.card.id : 'cta')}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              position: 'relative',
            }}
          >
            <div style={{
              transformOrigin: 'center center',
              transform: `scale(${cardScale})`,
            }}>
              {item.type === 'card' ? (
                <StyledCard
                  card={item.card}
                  format="square"
                  index={index}
                  total={total}
                  onSourcesClick={() => setShowSources(true)}
                />
              ) : (
                <CTACard
                  index={index}
                  total={total}
                  directoryUrl={DIRECTORY_URL}
                />
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Peek preview: next card */}
        <PeekCard
          item={nextItem}
          side="right"
          onClick={() => go(1)}
          label={nextLabel}
        />

        {/* Mobile edge arrows — visible only on small screens */}
        <button className="edge-arrow edge-arrow-left" onClick={() => go(-1)} aria-label="Previous card">
          ‹
        </button>
        <button className="edge-arrow edge-arrow-right" onClick={() => go(1)} aria-label="Next card">
          ›
        </button>
      </div>

      {/* ── Human cost statement ─────────────────────── */}
      <div style={{
        padding: '14px 24px',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        position: 'relative',
        zIndex: 2,
      }}>
        <p style={{
          fontFamily: "'Newsreader', Georgia, serif",
          fontSize: 13,
          color: '#888',
          fontStyle: 'italic',
          lineHeight: 1.6,
          maxWidth: 600,
          margin: '0 auto',
          textAlign: 'center',
        }}>
          None of this captures the human cost — the lives lost in Iran and across the Middle East, people who had no say in any of it.
        </p>
      </div>

      {/* ── Footer nav ───────────────────────────────── */}
      <footer style={{
        padding: '10px 24px 8px',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
        position: 'relative',
        zIndex: 2,
      }}>
        {/* Dot pagination */}
        <div style={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap', maxWidth: '60%' }}>
          {deck.map((d, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); setShowSources(false); }}
              style={{
                width: i === index ? 14 : 4,
                height: 4,
                borderRadius: 2,
                background: i === index ? '#1A1A1A' : d.type === 'cta' ? '#4ECDC4' : '#D5D3CE',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                padding: 0,
              }}
            />
          ))}
        </div>

        {/* Counter + shuffle */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <span style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10,
            color: '#999',
          }}>
            {index + 1} / {total}
          </span>
          <button
            onClick={reshuffle}
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#999',
              background: 'transparent',
              border: '1px solid rgba(0,0,0,0.08)',
              borderRadius: 6,
              padding: '4px 10px',
              cursor: 'pointer',
            }}
          >
            ↻ Shuffle
          </button>
        </div>
      </footer>

      {/* ── Legal footer ─────────────────────────────── */}
      <div style={{
        padding: '8px 24px 12px',
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        justifyContent: 'center',
        gap: 16,
        flexWrap: 'wrap',
      }}>
        <span style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 8,
          color: '#BBB',
          letterSpacing: '0.1em',
        }}>
          All figures are from public sources and represent opportunity-cost comparisons, not budget proposals.
        </span>
        <span style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 8,
          color: '#CCC',
        }}>
          ·
        </span>
        <a href="/privacy" style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 8,
          color: '#BBB',
          textDecoration: 'underline',
          textDecorationColor: '#DDD',
          textUnderlineOffset: '2px',
        }}>
          Privacy
        </a>
        <span style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 8,
          color: '#CCC',
        }}>
          ·
        </span>
        <span style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 8,
          color: '#BBB',
        }}>
          thisdayinmissiles.com
        </span>
      </div>

      {/* ── Sources drawer ───────────────────────────── */}
      {showSources && currentCard && (
        <div
          onClick={() => setShowSources(false)}
          style={{
            position: 'fixed',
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
              {currentCard.warLabel} → {typeof currentCard.domesticCount === 'number' ? formatCount(currentCard.domesticCount) : currentCard.domesticCount} {currentCard.domesticLabel}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {currentCard.sources.map((src, i) => (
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

function formatCount(n: number | string): string {
  if (typeof n === 'string') return n;
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000)     return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)         return n.toLocaleString();
  return n.toString();
}
