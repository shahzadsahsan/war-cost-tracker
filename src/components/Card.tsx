'use client';

import { useRef, useCallback, useState, useEffect } from 'react';
import type { Card, CardFormat, CardStyle } from '@/lib/cards';

// ── Native share with pre-composed captions ──────────────────
function buildCaption(card: Card): string {
  const count = typeof card.domesticCount === 'string' ? card.domesticCount : formatCount(card.domesticCount);
  const cost = formatDollars(card.warCost);
  // Build a punchy one-liner
  if (card.cardStyle === 'quote') {
    return `${card.domesticLabel}\n\nmissilelago.com/card/${card.id}`;
  }
  return `${card.warLabel}: ${cost}. That's ${count} ${card.domesticLabel}.\n\nSource: missilelago.com/card/${card.id}`;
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
  if (n >= 1_000_000_000_000) return `$${(n / 1_000_000_000_000).toFixed(2)}T`;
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
  'meanwhile, this would fund',
  'just saying',
  'meanwhile, this would fund',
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

  const rawAccent = ACCENT_PAIRS[index % ACCENT_PAIRS.length];
  const accent = card.swapAccent ? { war: rawAccent.domestic, domestic: rawAccent.war } : rawAccent;
  const separator = card.separator || SEPARATORS[index % SEPARATORS.length];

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
      link.download = `missilelago-${slug}.jpg`;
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
            missilelago.com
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
            missilelago.com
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
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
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
          missilelago.com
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
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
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
          THANK YOU FOR YOUR TAX DOLLARS · missilelago.com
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
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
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
            missilelago.com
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
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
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

        {/* COMP'D header */}
        <div style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 18, color: '#C0392B',
          margin: '4px 0 6px',
        }}>
          Comp&apos;d
        </div>

        {/* Comp line items — struck through */}
        {card.compItems?.map((item, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: 'space-between',
            fontFamily: "'Newsreader', Georgia, serif",
            fontSize: 14, color: '#C0392B',
            margin: '3px 0',
            textDecoration: 'line-through',
            textDecorationColor: '#C0392B',
            opacity: 0.8,
          }}>
            <span>{item.name}</span>
            <span>−{item.cost}</span>
          </div>
        ))}

        <div style={{ borderTop: '2px solid #C9A84C', margin: '8px 0 4px' }} />

        {/* Balance due: $0.00 */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 26, color: '#1A1A1A',
          margin: '2px 0 4px',
        }}>
          <span>Balance</span>
          <span>$0.00</span>
        </div>

        {/* Footer note */}
        <div style={{
          fontFamily: "'Newsreader', Georgia, serif",
          fontSize: 11, color: '#999',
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
          missilelago.com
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
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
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
            missilelago.com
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

// ── Notification Card — fake phone lock screen ─────────────────
export function NotificationCard({ card, index, total, onSourcesClick }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const downloadCard = useCallback(async () => {
    if (!cardRef.current) return;
    setCopying(true);
    try {
      const html2canvas = (await import('html2canvas-pro')).default;
      const canvas = await html2canvas(cardRef.current, { backgroundColor: '#0a0a0a', scale: 4, useCORS: true, logging: false });
      const link = document.createElement('a');
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  const notifs = card.notifications || [
    { app: 'DEPT. OF DEFENSE', emoji: '🏛', message: `Deposited **${formatDollars(card.warCost)}** into defense contractor account`, ago: 'now' },
    { app: 'BUDGET OFFICE', emoji: '📉', message: `Reminder: **${formatCount(card.domesticCount)}** ${card.domesticLabel}`, ago: '2m' },
    { app: 'U.S. TREASURY', emoji: '💸', message: `Your household's share: **$${(card.warCost / 131_000_000).toFixed(2)}**`, ago: '5m' },
  ];

  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: false });

  function renderMsg(msg: string) {
    // Split on double newlines first (for memo lines)
    const lines = msg.split('\n\n');
    return lines.map((line, li) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={i} style={{ color: '#fff' }}>{part.slice(2, -2)}</strong>
          : <span key={i}>{part}</span>
      );
      if (li === 0) return <span key={li}>{parts}</span>;
      // Subsequent lines rendered as smaller memo text
      return <span key={li} style={{ display: 'block', marginTop: 4, fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: "'IBM Plex Mono', monospace", letterSpacing: '0.05em' }}>{parts}</span>;
    });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, height: 520,
        background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 100%)',
        borderRadius: 28,
        padding: '24px 20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.3)',
        overflow: 'hidden',
      }}>
        {/* Time */}
        <div style={{ textAlign: 'center', marginBottom: 4 }}>
          <p style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 56, color: '#fff',
            letterSpacing: '-0.02em', lineHeight: 1,
          }}>{timeStr}</p>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11, color: '#555',
            marginTop: 4,
          }}>{now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        </div>

        {/* Notification bubbles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 20, flex: 1 }}>
          {notifs.map((n, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.12)',
              borderRadius: 16,
              padding: '12px 14px',
              display: 'flex', gap: 10, alignItems: 'flex-start',
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: 8,
                background: i === 0 ? '#2d2d3a' : i === 1 ? '#3a2d2d' : '#2d3a2d',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, flexShrink: 0,
              }}>{n.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 9, fontWeight: 600,
                  color: 'rgba(255,255,255,0.45)',
                  letterSpacing: '0.05em',
                  marginBottom: 3,
                }}>{n.app}</p>
                <p style={{
                  fontFamily: "'Newsreader', Georgia, serif",
                  fontSize: 13, color: 'rgba(255,255,255,0.85)',
                  lineHeight: 1.4,
                }}>{renderMsg(n.message)}</p>
              </div>
              <span style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 9, color: 'rgba(255,255,255,0.25)',
                flexShrink: 0, marginTop: 2,
              }}>{n.ago}</span>
            </div>
          ))}
        </div>

        {/* Punchline + footer */}
        <div style={{
          background: 'rgba(255,255,255,0.06)',
          borderRadius: 12,
          padding: '10px 16px',
          textAlign: 'center',
          marginTop: 8,
        }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10, color: 'rgba(100,160,255,0.5)',
            letterSpacing: '0.15em',
          }}>THAT WAS ONE MISSILE</p>
        </div>
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 9, color: 'rgba(255,255,255,0.15)',
          textAlign: 'center', letterSpacing: '0.15em',
          marginTop: 6,
        }}>missilelago.com</p>
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 7, color: 'rgba(255,255,255,0.1)',
          textAlign: 'center', letterSpacing: '0.08em',
          marginTop: 2,
        }}>Parody. Not a real notification.</p>
      </div>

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


// ── Countdown Card — animated live ticker ────────────────────────
export function CountdownCard({ card, index, total, onSourcesClick }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [totalCost, setTotalCost] = useState(0);

  // Live ticker
  const WAR_START = new Date('2026-02-28T06:15:00Z').getTime();
  const COST_PER_MS = 1_400_000_000 / 86_400_000;

  useEffect(() => {
    const update = () => {
      const elapsed = Date.now() - WAR_START;
      setTotalCost(Math.max(0, elapsed * COST_PER_MS));
    };
    update();
    const interval = setInterval(update, 47);
    return () => clearInterval(interval);
  }, [WAR_START, COST_PER_MS]);

  const downloadCard = useCallback(async () => {
    if (!cardRef.current) return;
    setCopying(true);
    try {
      const html2canvas = (await import('html2canvas-pro')).default;
      const canvas = await html2canvas(cardRef.current, { backgroundColor: '#0a0a0a', scale: 4, useCORS: true, logging: false });
      const link = document.createElement('a');
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  const fmtB = (n: number) => {
    if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
    if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
    return '$0';
  };

  const costPer = card.domesticCostPer || 65_000;
  const altCount = Math.floor(totalCost / costPer);

  // Three alternative comparisons
  const alts = [
    { count: altCount.toLocaleString(), label: card.domesticLabel },
    { count: `${(totalCost / 0.50 / 1e9).toFixed(1)}B`, label: 'meals for people in food crisis' },
    { count: Math.floor(totalCost / 100_000).toLocaleString(), label: 'affordable homes built' },
  ];

  // Blinking dot animation
  const [blink, setBlink] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setBlink(b => !b), 800);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, height: 520,
        background: '#0a0a0a',
        borderRadius: 28,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '28px 20px',
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.3)',
        overflow: 'hidden',
        gap: 0,
      }}>
        {/* LIVE indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20 }}>
          <div style={{
            width: 7, height: 7, borderRadius: '50%',
            background: '#ff4444',
            opacity: blink ? 1 : 0.3,
            boxShadow: blink ? '0 0 10px rgba(255,68,68,0.6)' : 'none',
            transition: 'opacity 0.3s, box-shadow 0.3s',
          }} />
          <span style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10, color: '#ff4444',
            letterSpacing: '0.25em',
          }}>LIVE</span>
        </div>

        {/* War cost */}
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 9, letterSpacing: '0.3em',
          textTransform: 'uppercase', color: '#555',
          marginBottom: 6,
        }}>Spent on Operation Epic Fury</p>
        <p style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 56, color: '#ff4444',
          letterSpacing: '-0.03em', lineHeight: 1,
          textShadow: '0 0 40px rgba(255,68,68,0.25)',
          marginBottom: 4,
        }}>{fmtB(totalCost)}</p>
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10, color: '#444',
          letterSpacing: '0.15em',
          marginBottom: 24,
        }}>AND COUNTING</p>

        {/* Divider */}
        <div style={{ width: 40, height: 1, background: '#333', marginBottom: 24 }} />

        {/* Alternatives */}
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 9, letterSpacing: '0.3em',
          textTransform: 'uppercase', color: '#555',
          marginBottom: 12,
        }}>That same money could be</p>

        {alts.map((alt, i) => (
          <div key={i} style={{ marginBottom: i < alts.length - 1 ? 16 : 0 }}>
            <p style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: i === 0 ? 48 : 34, color: '#4ecdc4',
              letterSpacing: '-0.03em', lineHeight: 1,
              textShadow: '0 0 30px rgba(78,205,196,0.2)',
              marginBottom: 2,
            }}>{alt.count}</p>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10, color: '#666',
              letterSpacing: '0.06em',
            }}>{alt.label}</p>
          </div>
        ))}

        {/* Footer */}
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 8, color: '#333',
          letterSpacing: '0.15em', marginTop: 'auto', paddingTop: 12,
        }}>missilelago.com</p>
      </div>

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


// ── Amazon Listing Card — parody product page ─────────────────────
export function AmazonCard({ card, index, total, onSourcesClick }: CardProps) {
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
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  const alts = card.alternatives || [
    { emoji: '💉', label: `${formatCount(card.domesticCount)} ${card.domesticLabel}`, cost: card.domesticCostPer ? `$${card.domesticCostPer} each` : '' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, height: 520,
        background: '#fff',
        borderRadius: 28,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
      }}>
        {/* Search bar header */}
        <div style={{
          background: '#131921', padding: '8px 14px',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ fontSize: 13, color: '#fff', fontWeight: 700, fontFamily: 'Arial, sans-serif' }}>a]</span>
          <div style={{
            flex: 1, background: '#fff', borderRadius: 4,
            padding: '6px 10px', fontSize: 11, color: '#555',
            fontFamily: 'Arial, sans-serif',
          }}>{card.warLabel.toLowerCase()}</div>
          <span style={{ fontSize: 16 }}>🛒</span>
        </div>

        {/* Product image area */}
        <div style={{
          background: '#f7f7f7', height: 110,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 52, borderBottom: '1px solid #eee',
        }}>{card.warEmoji}</div>

        {/* Product body */}
        <div style={{
          padding: '10px 14px', flex: 1,
          display: 'flex', flexDirection: 'column',
          fontFamily: 'Arial, sans-serif',
        }}>
          <p style={{ fontSize: 13, color: '#0f1111', lineHeight: 1.3, marginBottom: 4 }}>
            {card.productName || card.warLabel}
          </p>
          <p style={{ fontSize: 12, color: '#c45500', marginBottom: 4 }}>★★★★★ (1 rating)</p>

          <p style={{ fontSize: 9, color: '#565959' }}>Price:</p>
          <p style={{ fontSize: 26, color: '#0f1111', fontWeight: 400, marginBottom: 2 }}>
            {formatDollars(card.warCost)}<span style={{ fontSize: 13, verticalAlign: 'super' }}>00</span>
          </p>
          <p style={{ fontSize: 10, color: '#007185', fontWeight: 700, marginBottom: 6 }}>
            ✓ prime — Same-Day Delivery Available
          </p>

          {card.recentPurchases && (
            <div style={{
              background: '#fdf0d5', borderRadius: 4,
              padding: '5px 8px', fontSize: 10, color: '#b12704',
              marginBottom: 6,
            }}>⚡ {card.recentPurchases}</div>
          )}

          {card.productSpecs && (
            <div style={{ fontSize: 10, color: '#555', marginBottom: 6, lineHeight: 1.5 }}>
              <strong>About this item</strong><br/>
              {card.productSpecs.split(' · ').map((s, i) => <span key={i}>· {s}<br/></span>)}
            </div>
          )}

          {/* Alternatives */}
          <div style={{ borderTop: '1px solid #eee', paddingTop: 8, marginTop: 'auto' }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: '#0f1111', marginBottom: 6 }}>
              Customers also considered
            </p>
            {alts.map((alt, i) => (
              <p key={i} style={{ fontSize: 10, color: '#007185', marginBottom: 3, lineHeight: 1.4 }}>
                {alt.emoji} {alt.label} — {alt.cost}
              </p>
            ))}
          </div>
        </div>

        {/* Parody footer */}
        <div style={{
          background: '#f0f2f2', padding: '6px 14px',
          fontSize: 8, color: '#999', textAlign: 'center',
          letterSpacing: '0.1em',
          fontFamily: "'IBM Plex Mono', monospace",
        }}>
          PARODY · THISDAYINMISSILES.COM
        </div>
      </div>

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


// ── Waffle Chart Card — 10x10 grid visualization ──────────────────
export function WaffleCard({ card, index, total, onSourcesClick }: CardProps) {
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
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  const segments = card.waffleSegments || [
    { label: 'Military', cells: 60, color: '#ff4444' },
    { label: 'Everything else', cells: 40, color: '#4ecdc4' },
  ];

  // Split: first segment = war (top), rest = cuts (bottom)
  const warSegment = segments[0];
  const cutSegments = segments.slice(1);
  const totalCells = segments.reduce((sum, s) => sum + s.cells, 0);

  const mono = "'IBM Plex Mono', monospace";

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, minHeight: 520,
        background: '#FFFFFF',
        borderRadius: 28,
        padding: '22px 24px 18px',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <p style={{
            fontFamily: mono, fontSize: 9, fontWeight: 600,
            letterSpacing: '0.15em', textTransform: 'uppercase',
            color: '#999', margin: 0,
          }}>WHAT WENT UP. WHAT GOT CUT.</p>
          <p style={{
            fontFamily: mono, fontSize: 10, color: '#CCC', margin: 0,
          }}>{index + 1}/{total}</p>
        </div>

        {/* LAUNCHED — war bar */}
        <p style={{
          fontFamily: mono, fontSize: 8, fontWeight: 600,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#c0392b', margin: '0 0 6px',
        }}>LAUNCHED</p>
        <div style={{
          width: '100%',
          background: warSegment.color,
          borderRadius: 6,
          padding: '12px 14px',
          marginBottom: 6,
        }}>
          <span style={{
            fontFamily: mono, fontSize: 10, fontWeight: 700,
            color: '#fff', lineHeight: 1.3,
          }}>{warSegment.label}</span>
        </div>

        {/* DIVIDER — balance line */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          margin: '4px 0 8px',
        }}>
          <div style={{ flex: 1, height: 1, background: '#DDD' }} />
          <span style={{
            fontFamily: mono, fontSize: 9, fontWeight: 700,
            color: '#BBB', letterSpacing: '0.2em',
          }}>=</span>
          <div style={{ flex: 1, height: 1, background: '#DDD' }} />
        </div>

        {/* ALREADY CUT — stacked bars, scaled relative to largest segment */}
        <p style={{
          fontFamily: mono, fontSize: 8, fontWeight: 600,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#888', margin: '0 0 6px',
        }}>ALREADY CUT</p>
        {(() => {
          const maxCells = Math.max(...cutSegments.map(s => s.cells));
          return (
            <div style={{
              display: 'flex', flexDirection: 'column', gap: 4,
              marginBottom: 8, flex: 1,
            }}>
              {cutSegments.map((seg, i) => (
                <div key={i} style={{
                  width: `${Math.max(20, (seg.cells / maxCells) * 100)}%`,
                  background: seg.color,
                  borderRadius: 6,
                  padding: '10px 14px',
                  display: 'flex', alignItems: 'center',
                }}>
                  <span style={{
                    fontFamily: mono, fontSize: 9, fontWeight: 700,
                    color: '#fff', lineHeight: 1.3,
                    whiteSpace: 'nowrap',
                  }}>{seg.label}</span>
                </div>
              ))}
            </div>
          );
        })()}

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #f0f0f0', paddingTop: 8 }}>
          <p onClick={onSourcesClick} style={{
            fontFamily: mono, fontSize: 10, margin: 0,
            color: onSourcesClick ? '#777' : '#999',
            cursor: onSourcesClick ? 'pointer' : 'default',
            textDecoration: onSourcesClick ? 'underline' : 'none',
            textDecorationColor: '#DDD', textUnderlineOffset: '3px',
          }}>{card.sources.slice(0, 2).map(s => s.label).join(' · ')}</p>
          <p style={{
            fontFamily: mono, fontSize: 10, margin: 0,
            color: '#CCC', letterSpacing: '0.1em',
          }}>missilelago.com</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, width: '100%', maxWidth: 400 }}>
        <button onClick={downloadCard} disabled={copying} style={{
          flex: 1, fontFamily: mono, fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copying ? '#CCC' : '#1A1A1A', color: '#FFFFFF',
          border: 'none', borderRadius: 8, padding: '10px 16px',
          cursor: copying ? 'wait' : 'pointer',
        }}>{copying ? 'Generating...' : '\u2193 Download'}</button>
        <button onClick={shareLink} style={{
          flex: 1, fontFamily: mono, fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copied ? '#4ECDC4' : '#FFFFFF', color: copied ? '#FFF' : '#1A1A1A',
          border: '1px solid #E5E5E5', borderRadius: 8, padding: '10px 16px', cursor: 'pointer',
        }}>{copied ? '\u2713 Copied' : '\u2197 Share'}</button>
      </div>
    </div>
  );
}


// ── Timeline Card — dual-lane vertical timeline ───────────────────
export function TimelineCard({ card, index, total, onSourcesClick }: CardProps) {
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
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  const events = card.timelineEvents || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, height: 520,
        background: '#FFFFFF',
        borderRadius: 28,
        padding: '20px 16px 16px',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8, padding: '0 8px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10, fontWeight: 600,
            letterSpacing: '0.12em', textTransform: 'uppercase', color: '#999',
          }}>WEEK 1 — WHAT WAS ALREADY GONE</p>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: '#CCC' }}>{index + 1}/{total}</p>
        </div>

        {/* Column headers */}
        <div style={{ display: 'flex', padding: '0 8px', marginBottom: 6 }}>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <span style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 8, fontWeight: 700, letterSpacing: '0.2em',
              textTransform: 'uppercase', color: '#c0392b',
            }}>LAUNCHED</span>
          </div>
          <div style={{ width: 24 }} />
          <div style={{ flex: 1, textAlign: 'center' }}>
            <span style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 8, fontWeight: 700, letterSpacing: '0.2em',
              textTransform: 'uppercase', color: '#2c3e50',
            }}>ALREADY CUT</span>
          </div>
        </div>

        {/* Timeline events */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0 }}>
          {events.map((evt, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'stretch',
              flex: 1,
            }}>
              {/* Left: war event */}
              <div style={{
                flex: 1, padding: '6px 8px',
                background: i % 2 === 0 ? 'rgba(255,68,68,0.05)' : 'transparent',
                borderRadius: 8,
              }}>
                <p style={{
                  fontFamily: "'Newsreader', Georgia, serif",
                  fontSize: 11, color: '#444', lineHeight: 1.35,
                }}>{evt.warEvent}</p>
              </div>

              {/* Center spine */}
              <div style={{
                width: 24, display: 'flex', flexDirection: 'column',
                alignItems: 'center', position: 'relative',
              }}>
                <div style={{
                  width: 1, flex: 1,
                  background: i === 0 ? 'transparent' : '#e0e0e0',
                }} />
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  background: '#fff', border: '2px solid #ccc',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 1, flexShrink: 0,
                }}>
                  <span style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 7, fontWeight: 700, color: '#999',
                  }}>{evt.date.split(' ')[1]}</span>
                </div>
                <div style={{
                  width: 1, flex: 1,
                  background: i === events.length - 1 ? 'transparent' : '#e0e0e0',
                }} />
              </div>

              {/* Right: domestic event */}
              <div style={{
                flex: 1, padding: '6px 8px',
                background: i % 2 === 1 ? 'rgba(78,205,196,0.06)' : 'transparent',
                borderRadius: 8,
              }}>
                <p style={{
                  fontFamily: "'Newsreader', Georgia, serif",
                  fontSize: 11, color: '#444', lineHeight: 1.35,
                }}>{evt.domesticEvent}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #f0f0f0', paddingTop: 8, marginTop: 6 }}>
          <p onClick={onSourcesClick} style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
            color: onSourcesClick ? '#777' : '#999',
            cursor: onSourcesClick ? 'pointer' : 'default',
            textDecoration: onSourcesClick ? 'underline' : 'none',
            textDecorationColor: '#DDD', textUnderlineOffset: '3px',
          }}>{card.sources.slice(0, 2).map(s => s.label).join(' · ')}</p>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
            color: '#CCC', letterSpacing: '0.1em',
          }}>missilelago.com</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, width: '100%', maxWidth: 400 }}>
        <button onClick={downloadCard} disabled={copying} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copying ? '#CCC' : '#1A1A1A', color: '#FFFFFF',
          border: 'none', borderRadius: 8, padding: '10px 16px',
          cursor: copying ? 'wait' : 'pointer',
        }}>{copying ? 'Generating...' : '\u2193 Download'}</button>
        <button onClick={shareLink} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copied ? '#4ECDC4' : '#FFFFFF', color: copied ? '#FFF' : '#1A1A1A',
          border: '1px solid #E5E5E5', borderRadius: 8, padding: '10px 16px', cursor: 'pointer',
        }}>{copied ? '\u2713 Copied' : '\u2197 Share'}</button>
      </div>
    </div>
  );
}


// ── Stacked Bar Card — what one cost buys across categories ───────
export function StackedCard({ card, index, total, onSourcesClick }: CardProps) {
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
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  const items = card.stackedItems || [];
  const totalUnits = items.reduce((a, b) => a + b.count, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, height: 520,
        background: '#FFFFFF',
        borderRadius: 28,
        padding: '24px 28px 20px',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11, fontWeight: 600,
            letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1A1A1A',
          }}>{card.warLabel.toUpperCase()}</p>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: '#CCC' }}>{index + 1}/{total}</p>
        </div>

        {/* Big cost */}
        <p style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 48, color: '#0f0f0f', letterSpacing: '-0.03em',
          lineHeight: 1, marginBottom: 4,
        }}>{formatDollars(card.warCost)}</p>
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
          color: '#999', marginBottom: 16,
        }}>COULD ALSO BUY ALL OF THIS</p>

        {/* Stacked horizontal bar */}
        <div style={{
          display: 'flex', height: 28, borderRadius: 6, overflow: 'hidden',
          marginBottom: 16,
        }}>
          {items.map((item, i) => {
            const pct = (item.count * item.unitCost) / card.warCost * 100;
            return (
              <div key={i} style={{
                width: `${pct}%`, background: item.color,
                minWidth: 2,
              }} />
            );
          })}
        </div>

        {/* Item breakdown */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 14, height: 14, borderRadius: 3,
                background: item.color, flexShrink: 0,
              }} />
              <div style={{ flex: 1 }}>
                <p style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 10, color: '#888', textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}>{item.label}</p>
              </div>
              <p style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 22, color: '#1A1A1A', letterSpacing: '-0.02em',
              }}>{item.count.toLocaleString()}</p>
            </div>
          ))}
        </div>

        {/* Kicker */}
        <p style={{
          fontFamily: "'Newsreader', Georgia, serif",
          fontSize: 13, color: '#999', fontStyle: 'italic',
          marginTop: 8, marginBottom: 8,
        }}>All of the above. Not one or the other. All of it.</p>

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #f0f0f0', paddingTop: 8 }}>
          <p onClick={onSourcesClick} style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
            color: onSourcesClick ? '#777' : '#999',
            cursor: onSourcesClick ? 'pointer' : 'default',
            textDecoration: onSourcesClick ? 'underline' : 'none',
            textDecorationColor: '#DDD', textUnderlineOffset: '3px',
          }}>{card.sources.slice(0, 2).map(s => s.label).join(' · ')}</p>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
            color: '#CCC', letterSpacing: '0.1em',
          }}>missilelago.com</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, width: '100%', maxWidth: 400 }}>
        <button onClick={downloadCard} disabled={copying} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copying ? '#CCC' : '#1A1A1A', color: '#FFFFFF',
          border: 'none', borderRadius: 8, padding: '10px 16px',
          cursor: copying ? 'wait' : 'pointer',
        }}>{copying ? 'Generating...' : '\u2193 Download'}</button>
        <button onClick={shareLink} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copied ? '#4ECDC4' : '#FFFFFF', color: copied ? '#FFF' : '#1A1A1A',
          border: '1px solid #E5E5E5', borderRadius: 8, padding: '10px 16px', cursor: 'pointer',
        }}>{copied ? '\u2713 Copied' : '\u2197 Share'}</button>
      </div>
    </div>
  );
}


// ── Before/After Card — visual degradation ────────────────────────
export function BeforeAfterCard({ card, index, total, onSourcesClick }: CardProps) {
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
      link.download = `missilelago-${card.id.slice(0, 20)}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
    } catch (e) { console.error(e); }
    finally { setCopying(false); }
  }, [card.id]);

  const shareLink = useCallback(() => nativeShare(card, setCopied), [card]);

  const beforeLines = (card.beforeText || '').split('\n');
  const afterLines = (card.afterText || '').split('\n');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div ref={cardRef} style={{
        width: 400, height: 520,
        background: '#FFFFFF',
        borderRadius: 28,
        overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
      }}>
        {/* BEFORE — top half, bright and intact */}
        <div style={{
          flex: 1, padding: '20px 28px',
          background: 'linear-gradient(135deg, #f8fffe 0%, #f0faf8 100%)',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 9, fontWeight: 700, letterSpacing: '0.2em',
              textTransform: 'uppercase', color: '#4ecdc4',
            }}>BEFORE</p>
            <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: '#CCC' }}>{index + 1}/{total}</p>
          </div>

          {card.beforeValue && (
            <p style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 42, color: '#1A1A1A', letterSpacing: '-0.03em',
              lineHeight: 1, marginBottom: 10,
            }}>{card.beforeValue}</p>
          )}

          {beforeLines.map((line, i) => (
            <p key={i} style={{
              fontFamily: "'Newsreader', Georgia, serif",
              fontSize: 15, color: '#444', lineHeight: 1.5,
            }}>{line}</p>
          ))}
        </div>

        {/* Diagonal divider */}
        <div style={{
          height: 3,
          background: 'linear-gradient(90deg, #c0392b 0%, #e74c3c 50%, #c0392b 100%)',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%)',
            background: '#c0392b', color: '#fff',
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 8, fontWeight: 700, letterSpacing: '0.2em',
            padding: '3px 12px', borderRadius: 10,
          }}>2025</div>
        </div>

        {/* AFTER — bottom half, faded and struck-through */}
        <div style={{
          flex: 1, padding: '20px 28px',
          background: 'linear-gradient(135deg, #fef8f8 0%, #faf0f0 100%)',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative',
        }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 9, fontWeight: 700, letterSpacing: '0.2em',
            textTransform: 'uppercase', color: '#c0392b',
            marginBottom: 8,
          }}>AFTER</p>

          {card.afterValue && (
            <p style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 42, color: '#c0392b', letterSpacing: '-0.03em',
              lineHeight: 1, marginBottom: 10,
            }}>{card.afterValue}</p>
          )}

          {afterLines.map((line, i) => (
            <p key={i} style={{
              fontFamily: "'Newsreader', Georgia, serif",
              fontSize: 15, color: '#888', lineHeight: 1.5,
              textDecoration: i === 0 ? 'line-through' : 'none',
              textDecorationColor: '#c0392b',
            }}>{line}</p>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          padding: '8px 28px 12px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          borderTop: '1px solid #f0f0f0',
        }}>
          <p onClick={onSourcesClick} style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
            color: onSourcesClick ? '#777' : '#999',
            cursor: onSourcesClick ? 'pointer' : 'default',
            textDecoration: onSourcesClick ? 'underline' : 'none',
            textDecorationColor: '#DDD', textUnderlineOffset: '3px',
          }}>{card.sources.slice(0, 2).map(s => s.label).join(' · ')}</p>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
            color: '#CCC', letterSpacing: '0.1em',
          }}>missilelago.com</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, width: '100%', maxWidth: 400 }}>
        <button onClick={downloadCard} disabled={copying} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copying ? '#CCC' : '#1A1A1A', color: '#FFFFFF',
          border: 'none', borderRadius: 8, padding: '10px 16px',
          cursor: copying ? 'wait' : 'pointer',
        }}>{copying ? 'Generating...' : '\u2193 Download'}</button>
        <button onClick={shareLink} style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          background: copied ? '#4ECDC4' : '#FFFFFF', color: copied ? '#FFF' : '#1A1A1A',
          border: '1px solid #E5E5E5', borderRadius: 8, padding: '10px 16px', cursor: 'pointer',
        }}>{copied ? '\u2713 Copied' : '\u2197 Share'}</button>
      </div>
    </div>
  );
}


// ── Card Router — renders the right component based on cardStyle ─
export function StyledCard(props: CardProps) {
  switch (props.card.cardStyle) {
    case 'scoreboard':    return <ScoreboardCard {...props} />;
    case 'receipt':       return <ReceiptCard {...props} />;
    case 'invoice':       return <InvoiceCard {...props} />;
    case 'maralago':      return <MarALagoCard {...props} />;
    case 'quote':         return <QuoteCard {...props} />;
    case 'notification':  return <NotificationCard {...props} />;
    case 'countdown':     return <CountdownCard {...props} />;
    case 'amazon':        return <AmazonCard {...props} />;
    case 'waffle':        return <WaffleCard {...props} />;
    case 'timeline':      return <TimelineCard {...props} />;
    case 'stacked':       return <StackedCard {...props} />;
    case 'beforeafter':   return <BeforeAfterCard {...props} />;
    default:              return <ComparisonCard {...props} />;
  }
}
