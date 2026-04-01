'use client';

/* ── Two prototype cards: Receipt vs Highlight ───────────────── */

function ReceiptCard() {
  return (
    <div style={{
      width: 400,
      height: 400,
      background: '#FAF8F3',
      borderRadius: 4,
      fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
      padding: '28px 32px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      color: '#1A1A1A',
      position: 'relative',
      boxShadow: '0 2px 24px rgba(0,0,0,0.08)',
      /* Subtle paper texture via repeating gradient noise */
      backgroundImage: `
        linear-gradient(0deg, transparent 0%, rgba(0,0,0,0.01) 50%, transparent 100%),
        repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(0,0,0,0.008) 2px,
          rgba(0,0,0,0.008) 4px
        )
      `,
    }}>
      {/* Header */}
      <div>
        <p style={{ fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#888', textAlign: 'center', marginBottom: 2 }}>
          ✦ U.S. DEPARTMENT OF
        </p>
        <p style={{ fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#888', textAlign: 'center' }}>
          BLOWING THINGS UP ✦
        </p>

        {/* Dashed line */}
        <div style={{ borderBottom: '1.5px dashed #CCCCCC', margin: '14px 0' }} />

        {/* Item */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
          <p style={{ fontSize: 11, color: '#555' }}>QTY: 1</p>
          <p style={{ fontSize: 11, color: '#555' }}>MAR 31, 2026</p>
        </div>
        <p style={{ fontSize: 13, fontWeight: 600, color: '#1A1A1A', marginBottom: 12, lineHeight: 1.3 }}>
          Tomahawk Cruise Missile
        </p>
        <p style={{ fontSize: 42, fontWeight: 700, color: '#1A1A1A', lineHeight: 1, letterSpacing: '-0.03em', textAlign: 'right' }}>
          $2,200,000
        </p>
      </div>

      {/* Dashed separator */}
      <div style={{ borderBottom: '1.5px dashed #CCCCCC', margin: '4px 0' }} />

      {/* Alternative */}
      <div>
        <p style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999', marginBottom: 10 }}>
          YOU COULD HAVE HAD:
        </p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <p style={{ fontSize: 52, fontWeight: 700, color: '#B91C1C', lineHeight: 1, letterSpacing: '-0.03em' }}>
            33
          </p>
          <p style={{ fontSize: 15, color: '#333', lineHeight: 1.3, fontWeight: 500 }}>
            teacher salaries<br />
            <span style={{ color: '#888', fontWeight: 400, fontSize: 12 }}>for an entire year</span>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div>
        <div style={{ borderBottom: '1.5px dashed #CCCCCC', marginBottom: 10 }} />
        <p style={{ fontSize: 12, textAlign: 'center', fontWeight: 600, color: '#B91C1C', letterSpacing: '0.15em', marginBottom: 8 }}>
          ★ NONREFUNDABLE ★
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <p style={{ fontSize: 8, color: '#BBB' }}>src: DoD · BLS 2024</p>
          <p style={{ fontSize: 8, color: '#BBB', letterSpacing: '0.1em' }}>thisDayInMissiles</p>
        </div>
      </div>
    </div>
  );
}


function HighlightCard() {
  return (
    <div style={{
      width: 400,
      height: 400,
      background: '#FFFFFF',
      borderRadius: 12,
      fontFamily: "'Newsreader', Georgia, serif",
      padding: '32px 36px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      color: '#1A1A1A',
      position: 'relative',
      boxShadow: '0 2px 24px rgba(0,0,0,0.06)',
      overflow: 'hidden',
    }}>
      {/* Top label */}
      <div>
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 9,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#999',
          marginBottom: 24,
        }}>
          ONE TOMAHAWK MISSILE
        </p>

        {/* War cost — big number with highlight */}
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: 6 }}>
          <div style={{
            position: 'absolute',
            bottom: 4,
            left: -4,
            right: -4,
            height: '40%',
            background: 'rgba(255,107,107,0.35)',
            borderRadius: 2,
            transform: 'rotate(-0.8deg)',
          }} />
          <p style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 56,
            fontWeight: 400,
            color: '#1A1A1A',
            lineHeight: 1,
            letterSpacing: '-0.03em',
            position: 'relative',
          }}>
            $2.2M
          </p>
        </div>
        <p style={{
          fontSize: 13,
          color: '#999',
          fontStyle: 'italic',
          marginTop: 2,
        }}>
          gone in one shot
        </p>
      </div>

      {/* Separator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, height: 1, background: '#E5E5E5' }} />
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          color: '#BBB',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
        }}>
          or, hear me out
        </p>
        <div style={{ flex: 1, height: 1, background: '#E5E5E5' }} />
      </div>

      {/* Domestic side — big number with different highlight */}
      <div>
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: 8 }}>
          <div style={{
            position: 'absolute',
            bottom: 4,
            left: -6,
            right: -6,
            height: '40%',
            background: 'rgba(78,205,196,0.35)',
            borderRadius: 2,
            transform: 'rotate(0.5deg)',
          }} />
          <p style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 64,
            fontWeight: 400,
            color: '#1A1A1A',
            lineHeight: 1,
            letterSpacing: '-0.03em',
            position: 'relative',
          }}>
            33
          </p>
        </div>
        <p style={{
          fontSize: 18,
          color: '#333',
          lineHeight: 1.4,
        }}>
          teachers paid for a whole year
        </p>
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 8,
          color: '#CCC',
        }}>
          DoD · BLS 2024
        </p>
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 8,
          color: '#CCC',
          letterSpacing: '0.1em',
        }}>
          thisDayInMissiles
        </p>
      </div>
    </div>
  );
}


export default function Preview() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#E8E5E0',
      display: 'flex',
      gap: 60,
      padding: '60px 40px',
      alignItems: 'flex-start',
      justifyContent: 'center',
      flexWrap: 'wrap',
      fontFamily: "'IBM Plex Mono', monospace",
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <p style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888' }}>
          Direction 1 — The Receipt
        </p>
        <ReceiptCard />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <p style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888' }}>
          Direction 3 — Highlight Reel
        </p>
        <HighlightCard />
      </div>
    </div>
  );
}
