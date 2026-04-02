'use client';

import { useRef, useCallback, useState } from 'react';
import type { Card, CardFormat, CardStyle } from '@/lib/cards';

// ── Native share with pre-composed captions ──────────────────
function buildCaption(card: Card): string {
  const count = typeof card.domesticCount === 'string' ? card.domesticCount : formatCount(card.domesticCount);
  const cost = formatDollars(card.warCost);
  // Build a punchy one-liner
  if (card.cardStyle === 'quote') {
    return `${card.domesticLabel}\n\nthisdayinmissiles.com/card/${card.id}`;
  }
  return `${card.warLabel}: ${cost}. That's ${count} ${card.domesticLabel}.\n\nSource: thisdayinmissiles.com/card/${card.id}`;
}

async function nativeShare(card: Card, setCopied: (v: boolean) => void) {
  const url = `${window.location.origin}/card/${card.id}`;
  const text = buildCaption(card);

  // Try native share first (mobile)
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ text, url });
      return;
    } catch {
      // User cancelled or not supported — fall through to clipboard
    }
  }

  // Fallback: copy caption + URL to clipboard
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
  } catch {
    const input = document.createElement('textarea');
    input.value = `${text}\n${url}`;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
  }
  setCopied(true);
  setTimeout(() => setCopied(false), 2000);
}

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

// ── Dynamic font sizing based on character count ─────────────
function domesticFontSize(count: number | string): number {
  const str = formatCount(count);
  const len = str.length;
  if (len <= 3)  return 72;
  if (len <= 5)  return 56;
  if (len <= 6)  return 48;
  if (len <= 7)  return 40;
  return 34;
}

// ── Accent color palette — rotates by card index ──────────
const ACCENT_PAIRS = [
  { war: 'rgba(255,107,107,0.45)', domestic: 'rgba(78,205,196,0.45)' },    // coral + teal
  { war: 'rgba(255,230,109,0.50)', domestic: 'rgba(129,140,248,0.45)' },   // gold + indigo
  { war: 'rgba(255,20,147,0.38)',  domestic: 'rgba(52,211,153,0.45)' },    // pink + emerald
  { war: 'rgba(251,146,60,0.45)',  domestic: 'rgba(96,165,250,0.45)' },    // orange + blue
  { war: 'rgba(168,85,247,0.42)',  domestic: 'rgba(250,204,21,0.45)' },    // purple + yellow
  { war: 'rgba(239,68,68,0.45)',   domestic: 'rgba(45,212,191,0.45)' },    // red + teal
];

// Separator phrases — rotate for variety
const SEPARATORS = [
  'or, hear me out',
  'alternatively',
  'just saying',
  'meanwhile, on earth',
  'or we could have had',
  'for that same price',
];

interface CardProps {
  card: Card;
  format: CardFormat;
  index: number;
  total: number;
  onSourcesClick?: () => void;
}

export function ComparisonCard({ card, format, index, total, onSourcesClick }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const accent = ACCENT_PAIRS[index % ACCENT_PAIRS.length];
  const separator = SEPARATORS[index % SEPARATORS.length];

  // Deterministic rotation per index for highlighter effect
  const warRotate = (index % 2 === 0) ? -0.8 : 0.6;
  const domesticRotate = (index % 2 === 0) ? 0.5 : -0.7;

  // Dynamic domestic number size
  const dSize = domesticFontSize(card.domesticCount);

  // Domestic highlight stroke is thicker than war cost's
  const domesticHighlightHeight = '45%';
  const warHighlightHeight = '38%';

  const downloadCard = useCallback(async () => {
    if (!cardRef.current) return;
    setCopying(true);
    try {
      const html2canvas = (await import('html2canvas-pro')).default;
      const scale = 4;
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#FFFFFF',
        scale,
        useCORS: true,
        logging: false,
      });
      const link = document.createElement('a');
      const slug = card.id.slice(0, 20);
      link.download = `thisDayInMissiles-${slug}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) {
      console.error(e);
    } finally {
      setCopying(false);
    }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  // Card dimensions — rectangular for better mobile fill
  const cardStyle = { width: 400, height: 520 };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      {/* THE CARD — this gets screenshotted */}
      <div
        ref={cardRef}
        style={{
          ...cardStyle,
          background: '#FFFFFF',
          borderRadius: 28,
          fontFamily: "'Newsreader', Georgia, serif",
          padding: '28px 32px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#1A1A1A',
          position: 'relative',
          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
          overflow: 'hidden',
        }}
      >
        {/* ── Top label: weapon name ── */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: 22,
          }}>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#1A1A1A',
            }}>
              {card.warLabel.toUpperCase()}
            </p>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 12,
              color: '#8c8c8c',
              fontWeight: 500,
            }}>
              {index + 1}/{total}
            </p>
          </div>

          {/* ── War cost — BIG and bold ── */}
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: 8 }}>
            <div style={{
              position: 'absolute',
              bottom: '10%',
              left: '-2%',
              right: '-2%',
              height: '40%',
              background: accent.war,
              borderRadius: 8,
              transform: `rotate(${warRotate}deg)`,
            }} />
            <p style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 72,
              fontWeight: 400,
              color: '#0f0f0f',
              lineHeight: 1,
              letterSpacing: '-0.04em',
              position: 'relative',
            }}>
              {formatDollars(card.warCost)}
            </p>
          </div>

          {/* ── Sardonic kicker (optional) ── */}
          {card.kicker && (
            <p style={{
              fontSize: 14,
              color: '#999',
              fontStyle: 'italic',
              marginTop: 2,
              letterSpacing: '0.01em',
            }}>
              {card.kicker}
            </p>
          )}
        </div>

        {/* ── Separator ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0' }}>
          <div style={{ flex: 1, height: 1, background: '#E0E0E0' }} />
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11,
            fontWeight: 600,
            color: '#1A1A1A',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}>
            {separator}
          </p>
          <div style={{ flex: 1, height: 1, background: '#E0E0E0' }} />
        </div>

        {/* ── Domestic side — BIG number, the hero ── */}
        <div>
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: 6 }}>
            <div style={{
              position: 'absolute',
              bottom: '10%',
              left: '-2%',
              right: '-2%',
              height: '40%',
              background: accent.domestic,
              borderRadius: 8,
              transform: `rotate(${domesticRotate}deg)`,
            }} />
            <p style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: dSize,
              fontWeight: 400,
              color: '#0f0f0f',
              lineHeight: 1,
              letterSpacing: '-0.04em',
              position: 'relative',
            }}>
              {formatCount(card.domesticCount)}
            </p>
          </div>
          <p style={{
            fontSize: 22,
            fontWeight: 700,
            color: '#1A1A1A',
            lineHeight: 1.3,
          }}>
            {card.domesticLabel}
          </p>
        </div>

        {/* ── Footer: sources + branding ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #f0f0f0', paddingTop: 12, marginTop: 8 }}>
          <p
            onClick={onSourcesClick}
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11,
              color: onSourcesClick ? '#777' : '#999',
              cursor: onSourcesClick ? 'pointer' : 'default',
              textDecoration: onSourcesClick ? 'underline' : 'none',
              textDecorationColor: '#CCC',
              textUnderlineOffset: '3px',
            }}
          >
            {card.sources.slice(0, 2).map(s => s.label).join(' · ')}
          </p>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11,
            color: '#999',
            letterSpacing: '0.1em',
          }}>
            thisdayinmissiles.com
          </p>
        </div>
      </div>

      {/* Action buttons — outside the card so they don't appear in screenshot */}
      <div style={{ display: 'flex', gap: 8, width: '100%', maxWidth: 400 }}>
        <button
          onClick={downloadCard}
          disabled={copying}
          style={{
            flex: 1,
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            background: copying ? '#CCC' : '#1A1A1A',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: 8,
            padding: '10px 16px',
            cursor: copying ? 'wait' : 'pointer',
            transition: 'background 0.2s',
          }}
        >
          {copying ? 'Generating...' : '\u2193 Download'}
        </button>
        <button
          onClick={shareLink}
          style={{
            flex: 1,
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            background: copied ? '#4ECDC4' : '#FFFFFF',
            color: copied ? '#FFF' : '#1A1A1A',
            border: '1px solid #E5E5E5',
            borderRadius: 8,
            padding: '10px 16px',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          {copied ? '\u2713 Copied' : '\u2197 Share link'}
        </button>
      </div>
    </div>
  );
}

// ── Peek Card — mini preview shown on edges ──────────────────
interface PeekCardProps {
  item: { type: 'card'; card: Card } | { type: 'cta' } | { type: 'hero' };
  side: 'left' | 'right';
  onClick: () => void;
  label: string;
}

export function PeekCard({ item, side, onClick, label }: PeekCardProps) {
  const rotate = side === 'left' ? -6 : 6;
  const translateX = side === 'left' ? '-40%' : '40%';

  return (
    <div
      onClick={onClick}
      style={{
        position: 'absolute',
        [side]: 0,
        top: '50%',
        transform: `translateY(-50%) translateX(${translateX}) rotate(${rotate}deg)`,
        zIndex: 5,
        cursor: 'pointer',
        transition: 'transform 0.25s ease',
        width: 280,
        height: 364,
      }}
      className={`peek-card peek-card-${side}`}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#FFFFFF',
          borderRadius: 20,
          padding: '20px 24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
          overflow: 'hidden',
          opacity: 0.7,
          transition: 'opacity 0.2s',
        }}
      >
        {item.type === 'card' ? (
          <>
            <div>
              <p style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#BBB',
                marginBottom: 10,
              }}>
                {item.card.warLabel.toUpperCase()}
              </p>
              <p style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 28,
                color: '#1A1A1A',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}>
                {formatDollars(item.card.warCost)}
              </p>
            </div>
            <div>
              <p style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 24,
                color: '#1A1A1A',
                lineHeight: 1,
                letterSpacing: '-0.02em',
                marginBottom: 6,
              }}>
                {formatCount(item.card.domesticCount)}
              </p>
              <p style={{
                fontSize: 12,
                color: '#777',
                lineHeight: 1.3,
              }}>
                {item.card.domesticLabel.length > 50
                  ? item.card.domesticLabel.slice(0, 50) + '...'
                  : item.card.domesticLabel}
              </p>
            </div>
          </>
        ) : (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
            gap: 8,
          }}>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#BBB',
            }}>
              STILL SCROLLING?
            </p>
            <p style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 22,
              color: '#1A1A1A',
            }}>
              (202) 224-3121
            </p>
          </div>
        )}
      </div>
      {/* Overlay label */}
      <div style={{
        position: 'absolute',
        bottom: -28,
        left: 0,
        right: 0,
        textAlign: 'center',
      }}>
        <span style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#AAA',
        }}>
          {label}
        </span>
      </div>
    </div>
  );
}

// ── CTA Card — appears periodically in the deck ──────────────
interface CTACardProps {
  index: number;
  total: number;
  directoryUrl: string;
}

export function CTACard({ index, total, directoryUrl }: CTACardProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div
        style={{
          width: 400,
          height: 520,
          background: '#FAFAF8',
          borderRadius: 28,
          fontFamily: "'Newsreader', Georgia, serif",
          padding: '28px 32px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#1A1A1A',
          position: 'relative',
          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
          overflow: 'hidden',
        }}
      >
        {/* Top label */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: 28,
          }}>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#999',
            }}>
              STILL SCROLLING?
            </p>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10,
              color: '#CCC',
              letterSpacing: '0.1em',
            }}>
              {index + 1}/{total}
            </p>
          </div>

          <p style={{
            fontSize: 20,
            color: '#555',
            lineHeight: 1.5,
            marginBottom: 8,
          }}>
            Your representatives have phones.
          </p>
        </div>

        {/* Phone number with highlighter */}
        <div>
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: 12 }}>
            <div style={{
              position: 'absolute',
              bottom: 3,
              left: -6,
              right: -6,
              height: '42%',
              background: 'rgba(78,205,196,0.45)',
              borderRadius: 2,
              transform: 'rotate(-0.5deg)',
            }} />
            <p style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 44,
              fontWeight: 400,
              color: '#1A1A1A',
              lineHeight: 1,
              letterSpacing: '-0.02em',
              position: 'relative',
            }}>
              (202) 224-3121
            </p>
          </div>
          <p style={{
            fontSize: 13,
            color: '#999',
            fontStyle: 'italic',
          }}>
            that's the Capitol switchboard
          </p>
        </div>

        {/* Or find your specific rep */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ flex: 1, height: 1, background: '#E5E5E5' }} />
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10,
              color: '#BBB',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}>
              or better yet
            </p>
            <div style={{ flex: 1, height: 1, background: '#E5E5E5' }} />
          </div>
          <p style={{
            fontSize: 16,
            color: '#333',
            lineHeight: 1.5,
          }}>
            Find your specific representatives at
          </p>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 13,
            color: '#1A1A1A',
            fontWeight: 600,
            marginTop: 4,
          }}>
            congress.gov/members
          </p>
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10,
            color: '#CCC',
          }}>
            every number is sourced
          </p>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10,
            color: '#CCC',
            letterSpacing: '0.1em',
          }}>
            thisdayinmissiles.com
          </p>
        </div>
      </div>

      {/* Link button */}
      <a
        href={directoryUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'block',
          width: '100%',
          maxWidth: 400,
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          background: '#1A1A1A',
          color: '#FFFFFF',
          border: 'none',
          borderRadius: 8,
          padding: '10px 16px',
          cursor: 'pointer',
          textAlign: 'center',
          textDecoration: 'none',
        }}
      >
        Find your representatives →
      </a>
    </div>
  );
}

// ── Scoreboard Card — split screen comparison ──────────────────
const SCOREBOARD_HEADERS = [
  'WHAT WOULD YOU RATHER DO?',
  'PICK ONE',
  'YOU CAN\'T HAVE BOTH',
  'CHOOSE',
  'PRIORITIES',
  'WHICH ONE MATTERS MORE?',
  'THIS OR THAT',
  'ONE OF THESE IS REAL',
];

export function ScoreboardCard({ card, index, total, onSourcesClick }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const header = SCOREBOARD_HEADERS[index % SCOREBOARD_HEADERS.length];

  const downloadCard = useCallback(async () => {
    if (!cardRef.current) return;
    setCopying(true);
    try {
      const html2canvas = (await import('html2canvas-pro')).default;
      const canvas = await html2canvas(cardRef.current, { backgroundColor: '#FFFFFF', scale: 4, useCORS: true, logging: false });
      const link = document.createElement('a');
      link.download = `thisDayInMissiles-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  // Dynamic font size for domestic count
  const countStr = formatCount(card.domesticCount);
  const countFontSize = countStr.length <= 4 ? 32 : countStr.length <= 6 ? 28 : countStr.length <= 8 ? 24 : 20;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, height: 520,
        background: '#FFFFFF',
        borderRadius: 28,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
      }}>
        {/* Header bar */}
        <div style={{
          background: '#1A1A1A',
          padding: '10px 16px',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#E5E5E5',
          textAlign: 'center',
          display: 'flex',
          justifyContent: 'space-between',
        }}>
          <span>{header}</span>
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>{index + 1}/{total}</span>
        </div>

        {/* Split body */}
        <div style={{ flex: 1, display: 'flex' }}>
          {/* Left: what we spent */}
          <div style={{
            flex: 1,
            background: '#F8F5F0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px 14px',
            borderRight: '1px solid #E5E2DC',
          }}>
            <div style={{ fontSize: 48, marginBottom: 6 }}>{card.warEmoji}</div>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#888',
              marginBottom: 8,
              textAlign: 'center',
              lineHeight: 1.4,
              fontWeight: 600,
            }}>
              {card.warLabel.toUpperCase()}
            </div>
            <div style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 40,
              color: '#1A1A1A',
              marginBottom: 4,
              letterSpacing: '-0.02em',
            }}>
              {formatDollars(card.warCost)}
            </div>
            {card.kicker && (
              <div style={{
                fontFamily: "'Newsreader', Georgia, serif",
                fontSize: 12,
                color: '#999',
                textAlign: 'center',
                lineHeight: 1.4,
                fontStyle: 'italic',
                marginTop: 4,
              }}>
                {card.kicker}
              </div>
            )}
          </div>

          {/* Right: what was cut */}
          <div style={{
            flex: 1,
            background: '#F0EDE6',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px 14px',
          }}>
            <div style={{ fontSize: 48, marginBottom: 6 }}>{card.domesticEmoji}</div>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#888',
              marginBottom: 8,
              textAlign: 'center',
              fontWeight: 600,
            }}>
              OR THIS
            </div>
            <div style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: countFontSize + 8,
              color: '#1A1A1A',
              marginBottom: 4,
              textAlign: 'center',
              letterSpacing: '-0.02em',
              fontWeight: 400,
            }}>
              {countStr}
            </div>
            <div style={{
              fontFamily: "'Newsreader', Georgia, serif",
              fontSize: 13,
              color: '#555',
              textAlign: 'center',
              lineHeight: 1.4,
              fontWeight: 500,
            }}>
              {card.domesticLabel}
            </div>
          </div>
        </div>

        {/* Footer bar */}
        <div style={{
          background: '#FAFAF8',
          padding: '8px 16px',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          color: '#BBB',
          textAlign: 'center',
          letterSpacing: '0.08em',
          borderTop: '1px solid #E5E5E5',
        }}>
          thisdayinmissiles.com
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 8, width: '100%', maxWidth: 400 }}>
        <button onClick={downloadCard} disabled={copying} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copying ? '#CCC' : '#1A1A1A', color: '#FFFFFF',
          border: 'none', borderRadius: 8, padding: '10px 16px',
          cursor: copying ? 'wait' : 'pointer',
        }}>
          {copying ? 'Generating...' : '\u2193 Download'}
        </button>
        <button onClick={shareLink} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copied ? '#4ECDC4' : '#FFFFFF', color: copied ? '#FFF' : '#1A1A1A',
          border: '1px solid #E5E5E5', borderRadius: 8, padding: '10px 16px', cursor: 'pointer',
        }}>
          {copied ? '\u2713 Copied' : '\u2197 Share link'}
        </button>
      </div>
    </div>
  );
}

// ── Receipt Card — "Department of War" ──────────────────────────
export function ReceiptCard({ card, index, total, onSourcesClick }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const downloadCard = useCallback(async () => {
    if (!cardRef.current) return;
    setCopying(true);
    try {
      const html2canvas = (await import('html2canvas-pro')).default;
      const canvas = await html2canvas(cardRef.current, { backgroundColor: '#FEFEF8', scale: 4, useCORS: true, logging: false });
      const link = document.createElement('a');
      link.download = `thisDayInMissiles-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  const totalCost = formatDollars(card.warCost);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, minHeight: 520,
        background: '#FEFEF8',
        border: '2px dashed #CCC',
        padding: '28px 24px',
        fontFamily: "'Courier New', monospace",
        position: 'relative',
        boxShadow: '2px 3px 12px rgba(0,0,0,0.08)',
      }}>
        {/* Store header */}
        <div style={{ textAlign: 'center', marginBottom: 4 }}>
          <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.05em', color: '#333' }}>
            DEPARTMENT OF WAR
          </div>
          <div style={{ fontSize: 10, color: '#999', marginBottom: 12 }}>
            Washington, DC 20301 · (703) 571-3343
          </div>
          <div style={{ fontSize: 10, color: '#CCC' }}>{index + 1}/{total}</div>
        </div>

        <div style={{ borderTop: '1px dashed #CCC', margin: '10px 0' }} />

        {/* Line items */}
        {card.lineItems?.map((item, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: 'space-between',
            fontSize: 12, color: '#444', margin: '5px 0',
          }}>
            <span>{item.name}{item.qty ? ` x${item.qty}` : ''}</span>
            <span style={{ fontWeight: 600 }}>{item.cost}</span>
          </div>
        ))}

        <div style={{ borderTop: '1px dashed #CCC', margin: '10px 0' }} />

        {/* Subtotal */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontSize: 14, fontWeight: 700, color: '#1A1A1A',
        }}>
          <span>TOTAL</span>
          <span>{totalCost}</span>
        </div>

        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontSize: 11, color: '#999', margin: '4px 0',
        }}>
          <span>Veteran healthcare</span><span>$0.00</span>
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontSize: 11, color: '#999', margin: '4px 0',
        }}>
          <span>Tip (for the children)</span><span>$0.00</span>
        </div>

        <div style={{ borderTop: '1px dashed #CCC', margin: '12px 0' }} />

        {/* INSTEAD OF — the big reveal */}
        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10, color: '#C0392B', fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.15em',
            marginBottom: 8,
          }}>
            INSTEAD OF
          </div>
          <div style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 42, color: '#1A1A1A', lineHeight: 1, marginBottom: 6,
          }}>
            {formatCount(card.domesticCount)}
          </div>
          <div style={{
            fontFamily: "'Newsreader', Georgia, serif",
            fontSize: 16, color: '#555', lineHeight: 1.4,
          }}>
            {card.domesticLabel}
          </div>
        </div>

        <div style={{
          textAlign: 'center', fontSize: 10, color: '#BBB', marginTop: 16,
          fontFamily: "'IBM Plex Mono', monospace",
        }}>
          THANK YOU FOR YOUR TAX DOLLARS · thisdayinmissiles.com
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 8, width: '100%', maxWidth: 400 }}>
        <button onClick={downloadCard} disabled={copying} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copying ? '#CCC' : '#1A1A1A', color: '#FFFFFF',
          border: 'none', borderRadius: 8, padding: '10px 16px',
          cursor: copying ? 'wait' : 'pointer',
        }}>
          {copying ? 'Generating...' : '\u2193 Download'}
        </button>
        <button onClick={shareLink} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copied ? '#4ECDC4' : '#FFFFFF', color: copied ? '#FFF' : '#1A1A1A',
          border: '1px solid #E5E5E5', borderRadius: 8, padding: '10px 16px', cursor: 'pointer',
        }}>
          {copied ? '\u2713 Copied' : '\u2197 Share link'}
        </button>
      </div>
    </div>
  );
}

// ── Invoice Card — [REDACTED] defense contractor ────────────────
export function InvoiceCard({ card, index, total, onSourcesClick }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const downloadCard = useCallback(async () => {
    if (!cardRef.current) return;
    setCopying(true);
    try {
      const html2canvas = (await import('html2canvas-pro')).default;
      const canvas = await html2canvas(cardRef.current, { backgroundColor: '#FFFFFF', scale: 4, useCORS: true, logging: false });
      const link = document.createElement('a');
      link.download = `thisDayInMissiles-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, height: 520,
        background: '#fff',
        border: '1px solid #E0DDD6',
        padding: 24,
        position: 'relative',
        boxShadow: '2px 3px 12px rgba(0,0,0,0.06)',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      }}>
        {/* Header */}
        <div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
            borderBottom: '2px solid #1A1A1A', paddingBottom: 10, marginBottom: 12,
          }}>
            <div>
              <div style={{
                fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 16, color: '#1A1A1A',
              }}>
                <span style={{ background: '#1A1A1A', color: '#1A1A1A', padding: '1px 4px', userSelect: 'none' }}>████████████</span>
              </div>
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: '#999', marginTop: 2,
              }}>
                Defense & Aerospace Division
              </div>
            </div>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: '#999', textAlign: 'right',
            }}>
              INV-2026-EF-0001<br/>Date: Mar 28, 2026<br/>{index + 1}/{total}
            </div>
          </div>

          <div style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: '#999', marginBottom: 10,
          }}>
            BILL TO: United States Treasury / Taxpayers of America
          </div>

          {/* Table */}
          <table style={{
            width: '100%', borderCollapse: 'collapse',
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
          }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999', borderBottom: '1px solid #E5E5E5', padding: '4px 0' }}>Item</th>
                <th style={{ textAlign: 'center', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999', borderBottom: '1px solid #E5E5E5', padding: '4px 0' }}>Qty</th>
                <th style={{ textAlign: 'right', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999', borderBottom: '1px solid #E5E5E5', padding: '4px 0' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {card.lineItems?.map((item, i) => (
                <tr key={i}>
                  <td style={{ padding: '5px 0', color: '#444', borderBottom: '1px solid #F5F5F5' }}>{item.name}</td>
                  <td style={{ padding: '5px 0', color: '#444', borderBottom: '1px solid #F5F5F5', textAlign: 'center' }}>{item.qty || ''}</td>
                  <td style={{ padding: '5px 0', color: '#444', borderBottom: '1px solid #F5F5F5', textAlign: 'right', fontWeight: 600 }}>{item.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{
            textAlign: 'right', fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 24, color: '#1A1A1A', marginTop: 10,
          }}>
            Total: {formatDollars(card.warCost)}
          </div>
        </div>

        {/* Footer note */}
        <div style={{
          fontFamily: "'Newsreader', Georgia, serif", fontSize: 10,
          color: '#C0392B', fontStyle: 'italic', lineHeight: 1.4,
        }}>
          {card.footerNote}
          <span style={{
            display: 'block', marginTop: 4,
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: '#CCC',
            fontStyle: 'normal',
          }}>
            thisdayinmissiles.com
          </span>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 8, width: '100%', maxWidth: 400 }}>
        <button onClick={downloadCard} disabled={copying} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copying ? '#CCC' : '#1A1A1A', color: '#FFFFFF',
          border: 'none', borderRadius: 8, padding: '10px 16px',
          cursor: copying ? 'wait' : 'pointer',
        }}>
          {copying ? 'Generating...' : '\u2193 Download'}
        </button>
        <button onClick={shareLink} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copied ? '#4ECDC4' : '#FFFFFF', color: copied ? '#FFF' : '#1A1A1A',
          border: '1px solid #E5E5E5', borderRadius: 8, padding: '10px 16px', cursor: 'pointer',
        }}>
          {copied ? '\u2713 Copied' : '\u2197 Share link'}
        </button>
      </div>
    </div>
  );
}

// ── Miss-ile-Lago Restaurant Bill ───────────────────────────────
export function MarALagoCard({ card, index, total, onSourcesClick }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const downloadCard = useCallback(async () => {
    if (!cardRef.current) return;
    setCopying(true);
    try {
      const html2canvas = (await import('html2canvas-pro')).default;
      const canvas = await html2canvas(cardRef.current, { backgroundColor: '#FFFEF5', scale: 4, useCORS: true, logging: false });
      const link = document.createElement('a');
      link.download = `thisDayInMissiles-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, minHeight: 520,
        background: 'linear-gradient(135deg, #FFFEF5 0%, #FBF8ED 100%)',
        border: '3px solid #C9A84C',
        borderRadius: 4,
        padding: '28px 24px',
        position: 'relative',
        boxShadow: '2px 3px 16px rgba(0,0,0,0.1)',
      }}>
        {/* Inner border */}
        <div style={{
          position: 'absolute', top: 8, left: 8, right: 8, bottom: 8,
          border: '1px solid #E8D998', borderRadius: 2, pointerEvents: 'none',
        }} />

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 12, position: 'relative' }}>
          <div style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 26, color: '#8B7332', letterSpacing: '0.03em',
          }}>
            Miss-ile-Lago
          </div>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10, color: '#C9A84C', letterSpacing: '0.25em',
            textTransform: 'uppercase', marginTop: 3,
          }}>
            Palm Beach · Private Dining Room
          </div>
        </div>

        <div style={{ borderTop: '1px solid #E8D998', margin: '6px 0 10px' }} />

        {/* Menu items */}
        {card.lineItems?.map((item, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: 'space-between',
            fontFamily: "'Newsreader', Georgia, serif",
            fontSize: 16, color: '#555', margin: '6px 0',
          }}>
            <span>{item.name}</span>
            <span style={{ fontWeight: 500 }}>{item.cost}</span>
          </div>
        ))}

        <div style={{ borderTop: '2px solid #C9A84C', margin: '10px 0 4px' }} />

        {/* Subtotal */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 22, color: '#8B7332',
          margin: '4px 0',
        }}>
          <span>Subtotal</span>
          <span>{formatDollars(card.warCost)}</span>
        </div>

        {/* COMP'D — the punchline */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 22, color: '#C0392B',
          margin: '2px 0',
        }}>
          <span>Comp'd</span>
          <span>−{formatDollars(card.warCost)}</span>
        </div>

        <div style={{ borderTop: '2px solid #C9A84C', margin: '6px 0 4px' }} />

        {/* Balance due: $0.00 */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 26, color: '#1A1A1A',
          margin: '2px 0 8px',
        }}>
          <span>Balance</span>
          <span>$0.00</span>
        </div>

        {/* What was cut to pay for it */}
        <div style={{
          fontFamily: "'Newsreader', Georgia, serif",
          fontSize: 12, color: '#999',
          textAlign: 'center',
          lineHeight: 1.5,
          fontStyle: 'italic',
        }}>
          {card.footerNote}
        </div>

        <div style={{
          textAlign: 'center',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10, color: '#C9A84C', marginTop: 8, letterSpacing: '0.15em',
        }}>
          thisdayinmissiles.com
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 8, width: '100%', maxWidth: 400 }}>
        <button onClick={downloadCard} disabled={copying} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copying ? '#CCC' : '#1A1A1A', color: '#FFFFFF',
          border: 'none', borderRadius: 8, padding: '10px 16px',
          cursor: copying ? 'wait' : 'pointer',
        }}>
          {copying ? 'Generating...' : '\u2193 Download'}
        </button>
        <button onClick={shareLink} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copied ? '#4ECDC4' : '#FFFFFF', color: copied ? '#FFF' : '#1A1A1A',
          border: '1px solid #E5E5E5', borderRadius: 8, padding: '10px 16px', cursor: 'pointer',
        }}>
          {copied ? '\u2713 Copied' : '\u2197 Share link'}
        </button>
      </div>
    </div>
  );
}

// ── Quote Card — shareable sentence, no numbers ────────────────
export function QuoteCard({ card, index, total, onSourcesClick }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const downloadCard = useCallback(async () => {
    if (!cardRef.current) return;
    setCopying(true);
    try {
      const html2canvas = (await import('html2canvas-pro')).default;
      const canvas = await html2canvas(cardRef.current, { backgroundColor: '#FFFFFF', scale: 4, useCORS: true, logging: false });
      const link = document.createElement('a');
      link.download = `thisDayInMissiles-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, height: 520,
        background: '#FFFFFF',
        borderRadius: 28,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '40px 36px 28px',
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
        position: 'relative',
      }}>
        {/* Big quotation mark */}
        <div style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 120,
          color: '#F0EDE6',
          lineHeight: 0.8,
          position: 'absolute',
          top: 16,
          left: 24,
          userSelect: 'none',
        }}>
          &ldquo;
        </div>

        {/* The quote */}
        <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', alignItems: 'center' }}>
          <p style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: card.domesticLabel.length > 100 ? 20 : card.domesticLabel.length > 70 ? 24 : 28,
            color: '#1A1A1A',
            lineHeight: 1.35,
            letterSpacing: '-0.01em',
          }}>
            {card.domesticLabel}
          </p>
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          position: 'relative',
          zIndex: 1,
        }}>
          <p
            onClick={onSourcesClick}
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10,
              color: onSourcesClick ? '#999' : '#CCC',
              cursor: onSourcesClick ? 'pointer' : 'default',
              textDecoration: onSourcesClick ? 'underline' : 'none',
              textDecorationColor: '#DDD',
              textUnderlineOffset: '2px',
            }}
          >
            {card.sources.slice(0, 2).map(s => s.label).join(' · ')}
          </p>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10,
            color: '#CCC',
            letterSpacing: '0.1em',
          }}>
            thisdayinmissiles.com
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 8, width: '100%', maxWidth: 400 }}>
        <button onClick={downloadCard} disabled={copying} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copying ? '#CCC' : '#1A1A1A', color: '#FFFFFF',
          border: 'none', borderRadius: 8, padding: '10px 16px',
          cursor: copying ? 'wait' : 'pointer',
        }}>
          {copying ? 'Generating...' : '\u2193 Download'}
        </button>
        <button onClick={shareLink} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copied ? '#4ECDC4' : '#FFFFFF', color: copied ? '#FFF' : '#1A1A1A',
          border: '1px solid #E5E5E5', borderRadius: 8, padding: '10px 16px', cursor: 'pointer',
        }}>
          {copied ? '\u2713 Copied' : '\u2197 Share'}
        </button>
      </div>
    </div>
  );
}

// ── Card Router — renders the right component based on cardStyle ─
export function StyledCard(props: CardProps) {
  switch (props.card.cardStyle) {
    case 'scoreboard': return <ScoreboardCard {...props} />;
    case 'receipt':    return <ReceiptCard {...props} />;
    case 'invoice':    return <InvoiceCard {...props} />;
    case 'maralago':   return <MarALagoCard {...props} />;
    case 'quote':      return <QuoteCard {...props} />;
    default:           return <ComparisonCard {...props} />;
  }
}
