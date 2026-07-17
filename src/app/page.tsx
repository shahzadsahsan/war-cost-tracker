'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ALL_CARDS, type Card, type CardFormat } from '@/lib/cards';
import { ComparisonCard, CTACard, PeekCard, StyledCard } from '@/components/Card';
import { useCardDims } from '@/lib/cardDims';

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

// Build deck: hero first, favorites, rest, CTA at positions 5 and 20
type DeckItem = { type: 'card'; card: Card } | { type: 'cta' } | { type: 'hero' };

function buildDeck(cards: Card[]): DeckItem[] {
  const favorites = shuffle(cards.filter(c => c.favorite));
  const rest = shuffle(cards.filter(c => !c.favorite));
  const ordered = [...favorites, ...rest];

  const deck: DeckItem[] = [{ type: 'hero' }]; // hero is card 0
  let cardCount = 0;
  for (let i = 0; i < ordered.length; i++) {
    deck.push({ type: 'card', card: ordered[i] });
    cardCount++;
    if (cardCount === 5 || cardCount === 20) {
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
  const [totalCost, setTotalCost] = useState(0);
  const [deck, setDeck] = useState(() => buildDeck(ALL_CARDS));
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [showSources, setShowSources] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const [cardScale, setCardScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const { w: cardW, h: cardH } = useCardDims();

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

  // Recalculate card scale — mobile-aware
  useEffect(() => {
    const recalc = () => {
      if (!stageRef.current) return;
      const stageH = stageRef.current.clientHeight;
      const stageW = stageRef.current.clientWidth;
      const mobile = stageW < 640;
      setIsMobile(mobile);
      // On mobile, peek cards are hidden — don't subtract 120px for them
      // Cards are now 400x520 (rectangular)
      const availH = stageH - (mobile ? 4 : 32);
      const availW = stageW - (mobile ? 8 : 120);
      const scaleH = availH / cardH;
      const scaleW = availW / cardW;
      setCardScale(Math.min(1.4, scaleH, scaleW));
    };
    recalc();
    window.addEventListener('resize', recalc);
    return () => window.removeEventListener('resize', recalc);
  }, [cardW, cardH]);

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

  const currentCard = (item.type === 'card') ? item.card : null;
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

  return (
    <div className="page-root">
      {/* ── Header — Miss-ile-Lago branding ─────────────── */}
      <header className="site-header">
        <div>
          <h1 style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: isMobile ? 16 : 20,
            color: '#8B7332',
            letterSpacing: '0.08em',
            lineHeight: 1,
          }}>
            Miss-ile-Lago
          </h1>
          {!isMobile && (
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 9,
              color: '#C9A84C',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginTop: 3,
            }}>
              What your missiles could have bought
            </p>
          )}
        </div>
        {isMobile && (
          <span style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10,
            color: '#C9A84C',
          }}>
            {index + 1}/{total}
          </span>
        )}
      </header>

      {/* ── Card stage — fills available space ──────── */}
      <div ref={stageRef} style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isMobile ? '2px 4px' : '16px 16px',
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
            key={index + (item.type === 'card' ? item.card.id : item.type)}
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
              {item.type === 'hero' ? (
                <div style={{
                  width: cardW, height: cardH,
                  background: 'linear-gradient(180deg, #FFFEF5 0%, #FBF8ED 100%)',
                  borderRadius: 28,
                  padding: '28px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  textAlign: 'center',
                  boxShadow: '0 20px 50px rgba(139,115,50,0.15), 0 0 0 3px #C9A84C',
                  gap: 0,
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  {/* Inner border */}
                  <div style={{
                    position: 'absolute', inset: 8,
                    border: '1px solid #E8D998',
                    borderRadius: 20,
                    pointerEvents: 'none',
                  }} />

                  {/* Decorative top rule */}
                  <div style={{
                    width: 60, height: 2,
                    background: '#B8952E',
                    marginBottom: 12,
                  }} />

                  <p style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 10, fontWeight: 600,
                    letterSpacing: '0.35em', textTransform: 'uppercase',
                    color: '#7A6520',
                  }}>
                    Palm Beach · Est. 2026
                  </p>

                  <h2 style={{
                    fontFamily: "'DM Serif Display', Georgia, serif",
                    fontSize: 44, color: '#3D2E00',
                    letterSpacing: '0.08em', lineHeight: 1,
                    marginTop: 8, marginBottom: 4,
                    textShadow: '0 1px 2px rgba(201,168,76,0.4)',
                  }}>
                    Miss-ile-Lago
                  </h2>

                  {/* Decorative divider */}
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    margin: '8px 0 14px',
                    width: '80%',
                  }}>
                    <div style={{ flex: 1, height: 1, background: '#B8952E' }} />
                    <span style={{ color: '#B8952E', fontSize: 12 }}>&#10022;</span>
                    <div style={{ flex: 1, height: 1, background: '#B8952E' }} />
                  </div>

                  <p style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 8, fontWeight: 600,
                    letterSpacing: '0.2em', textTransform: 'uppercase',
                    color: '#7A6520',
                    marginBottom: 10,
                  }}>
                    What your missiles could have bought
                  </p>

                  <p style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 10, fontWeight: 600,
                    letterSpacing: '0.2em', textTransform: 'uppercase',
                    color: '#5A4A15',
                    marginBottom: 2,
                  }}>
                    Since February 28, 2026
                  </p>

                  <p style={{
                    fontFamily: "'DM Serif Display', Georgia, serif",
                    fontSize: 58, color: '#2A1F00', fontWeight: 700,
                    letterSpacing: '-0.02em', lineHeight: 1,
                    marginTop: 2,
                  }}>
                    {formatBillions(totalCost)}
                  </p>

                  <p style={{
                    fontFamily: "'DM Serif Display', Georgia, serif",
                    fontSize: 18, color: '#4A3A0F',
                    letterSpacing: '0.02em',
                    marginBottom: 10,
                  }}>
                    spent bombing Iran
                  </p>

                  <div style={{
                    background: 'rgba(201,168,76,0.08)', borderRadius: 12,
                    border: '1px solid #E8D998',
                    padding: '12px 20px', width: '100%',
                    marginBottom: 8,
                  }}>
                    <p style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 9, fontWeight: 700,
                      letterSpacing: '0.2em', textTransform: 'uppercase',
                      color: '#7A6520', marginBottom: 4,
                    }}>
                      Your household&rsquo;s tab
                    </p>
                    <p style={{
                      fontFamily: "'DM Serif Display', Georgia, serif",
                      fontSize: 42, color: '#2A1F00', fontWeight: 700,
                      letterSpacing: '-0.02em', lineHeight: 1,
                    }}>
                      {formatHousehold(perHousehold)}
                    </p>
                    <p style={{
                      fontFamily: "'Newsreader', Georgia, serif",
                      fontSize: 14, color: '#6B5A1E', fontStyle: 'italic',
                    }}>
                      and counting
                    </p>
                  </div>

                  <p style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 9, color: '#8B7332',
                    lineHeight: 1.5,
                  }}>
                    Pentagon $11.3B/6 days · CSIS $3.7B/100hrs
                  </p>
                  <p style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 10, color: '#8B7332',
                    letterSpacing: '0.15em',
                  }}>
                    missilelago.com
                  </p>
                </div>
              ) : item.type === 'card' ? (
                <StyledCard
                  card={item.card}
                  format="square"
                  index={index}
                  total={total}
                  onSourcesClick={() => setShowSources(true)}
                />
              ) : item.type === 'cta' ? (
                <CTACard
                  index={index}
                  total={total}
                  directoryUrl={DIRECTORY_URL}
                />
              ) : null}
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

      {/* ── Human cost statement — hidden on mobile ──── */}
      {!isMobile && (
        <div style={{
          padding: '14px 24px',
          borderTop: '1px solid #E8D998',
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
      )}

      {/* ── Footer nav — minimal on mobile ───────────── */}
      <footer style={{
        padding: isMobile ? '6px 12px 4px' : '10px 24px 8px',
        borderTop: '1px solid #E8D998',
        display: 'flex',
        alignItems: 'center',
        justifyContent: isMobile ? 'center' : 'space-between',
        flexShrink: 0,
        position: 'relative',
        zIndex: 2,
        gap: isMobile ? 12 : 0,
      }}>
        {/* Progress bar — hidden on mobile (counter in header instead) */}
        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, maxWidth: '60%' }}>
            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
              {[0,1,2,3,4].map(i => (
                <div key={i} style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: '#E8D998',
                }} />
              ))}
            </div>
            <div
              onClick={(e) => {
                const bar = e.currentTarget;
                const rect = bar.getBoundingClientRect();
                const pct = (e.clientX - rect.left) / rect.width;
                const newIdx = Math.round(pct * (total - 1));
                setDirection(newIdx > index ? 1 : -1);
                setIndex(newIdx);
                setShowSources(false);
              }}
              style={{
                flex: 1, height: 6, background: '#F0E8C8', borderRadius: 3,
                cursor: 'pointer', position: 'relative', overflow: 'hidden',
              }}
            >
              <div style={{
                width: `${((index + 1) / total) * 100}%`,
                height: '100%',
                background: '#C9A84C',
                borderRadius: 3,
                transition: 'width 0.3s ease',
                position: 'relative',
              }}>
                <div style={{
                  position: 'absolute', right: -6, top: '50%', transform: 'translateY(-50%)',
                  width: 12, height: 12, borderRadius: '50%',
                  background: '#C9A84C', boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
                }} />
              </div>
            </div>
          </div>
        )}

        {/* Counter + shuffle */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {!isMobile && (
            <span style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10,
              color: '#999',
            }}>
              {index + 1} / {total}
            </span>
          )}
          <button
            onClick={reshuffle}
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: isMobile ? 9 : 10,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#8B7332',
              background: 'transparent',
              border: '1px solid #E8D998',
              borderRadius: 6,
              padding: isMobile ? '3px 8px' : '4px 10px',
              cursor: 'pointer',
            }}
          >
            ↻ Shuffle
          </button>
          {isMobile && (
            <span style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 8,
              color: '#BBB',
            }}>
              missilelago.com
            </span>
          )}
        </div>
      </footer>

      {/* ── Legal footer — hidden on mobile ──────────── */}
      {!isMobile && (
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
            Direct U.S. military spending only. Does not include veterans&rsquo; long-term care, Iranian losses, Israeli costs, or speculative economic impact.
          </span>
          <span style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 8,
            color: '#CCC',
          }}>·</span>
          <a href="/methodology" style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 8,
            color: '#BBB',
            textDecoration: 'underline',
            textDecorationColor: '#DDD',
            textUnderlineOffset: '2px',
          }}>
            Methodology
          </a>
          <span style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 8,
            color: '#CCC',
          }}>·</span>
          <a href="/sources" style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 8,
            color: '#BBB',
            textDecoration: 'underline',
            textDecorationColor: '#DDD',
            textUnderlineOffset: '2px',
          }}>
            Sources
          </a>
          <span style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 8,
            color: '#CCC',
          }}>·</span>
          <a href="/your-share" style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 8,
            color: '#BBB',
            textDecoration: 'underline',
            textDecorationColor: '#DDD',
            textUnderlineOffset: '2px',
          }}>
            Your share
          </a>
          <span style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 8,
            color: '#CCC',
          }}>·</span>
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
            missilelago.com
          </span>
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
            Parody/satire. Not affiliated with any company or brand depicted. All trademarks belong to their respective owners.
          </span>
        </div>
      )}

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
