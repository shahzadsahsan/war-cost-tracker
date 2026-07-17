'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Pentagon burn rate + war start (mirrors page.tsx)
const WAR_START = new Date('2026-02-28T06:15:00Z');
const COST_PER_DAY_MID = 1_400_000_000;

// Federal tax revenue in 2024: ~$4.9T (IRS)
// Households filing: ~162M (IRS)
// But "households" (Census) = ~131M
// Federal individual income tax share ≈ 50% of total federal revenue
// So: the war's federal income-tax share ≈ 50% of its total cost
// And each household's share is proportional to their share of federal income tax paid

// Effective federal income tax rate by income (rough IRS SOI averages, 2023):
const TAX_CURVE: Array<[number, number]> = [
  [25_000,   0.02],  // bottom quintile — ~2% effective federal income tax
  [50_000,   0.06],  // lower middle
  [80_000,   0.10],
  [125_000,  0.13],
  [200_000,  0.17],
  [350_000,  0.22],
  [500_000,  0.26],
  [1_000_000, 0.31],
  [5_000_000, 0.37],
];

function effectiveFedRate(income: number): number {
  if (income <= TAX_CURVE[0][0]) return TAX_CURVE[0][1];
  if (income >= TAX_CURVE[TAX_CURVE.length - 1][0]) return TAX_CURVE[TAX_CURVE.length - 1][1];
  for (let i = 0; i < TAX_CURVE.length - 1; i++) {
    const [lowIncome, lowRate] = TAX_CURVE[i];
    const [highIncome, highRate] = TAX_CURVE[i + 1];
    if (income >= lowIncome && income <= highIncome) {
      const t = (income - lowIncome) / (highIncome - lowIncome);
      return lowRate + t * (highRate - lowRate);
    }
  }
  return 0.15;
}

// Total federal individual income tax collected, 2024: ~$2.4T
const TOTAL_FED_INCOME_TAX = 2_400_000_000_000;

// Comparisons — single-year annual costs
const COMPARISONS: Array<{ emoji: string; label: string; unit: number; suffix: string }> = [
  { emoji: '🍎', label: 'school lunches', unit: 4.01, suffix: '' },
  { emoji: '💉', label: 'childhood vaccinations', unit: 65, suffix: '' },
  { emoji: '📚', label: 'Pell Grants (1 year each)', unit: 5_300, suffix: '' },
  { emoji: '🏥', label: "of a year's healthcare", unit: 14_570, suffix: '' },
  { emoji: '👩\u200D🏫', label: 'days of a teacher salary ($65K/yr)', unit: 65_000 / 260, suffix: '' },
  { emoji: '🎓', label: 'days of in-state college tuition', unit: 11_610 / 180, suffix: '' },
];

export default function YourShareClient() {
  const [income, setIncome] = useState<number>(75_000);
  const [warCost, setWarCost] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  // Load saved income
  useEffect(() => {
    const saved = localStorage.getItem('mml-income');
    if (saved) {
      const n = parseInt(saved, 10);
      if (!isNaN(n) && n > 0) {
        setIncome(n);
        setSubmitted(true);
      }
    }
  }, []);

  // Live war cost
  useEffect(() => {
    const update = () => {
      const elapsedMs = Math.max(0, Date.now() - WAR_START.getTime());
      const elapsedDays = elapsedMs / 86_400_000;
      setWarCost(elapsedDays * COST_PER_DAY_MID);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const rate = effectiveFedRate(income);
  const taxPaid = income * rate;
  const shareOfFed = taxPaid / TOTAL_FED_INCOME_TAX;
  const yourShare = warCost * shareOfFed;

  const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  const fmtInt = (n: number) => Math.floor(n).toLocaleString('en-US');
  const fmtDollars = (n: number) => `$${fmt(n)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('mml-income', String(income));
    setSubmitted(true);
  };

  const handleReset = () => {
    localStorage.removeItem('mml-income');
    setSubmitted(false);
    setIncome(75_000);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #FFFEF5 0%, #FBF8ED 100%)',
      padding: '40px 20px 60px',
      fontFamily: "'Newsreader', Georgia, serif",
      color: '#2A1F00',
    }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <Link href="/" style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#8B7332',
          textDecoration: 'none',
        }}>
          ← Miss-ile-Lago
        </Link>

        <h1 style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 48,
          lineHeight: 1.05,
          margin: '24px 0 12px',
          letterSpacing: '-0.01em',
        }}>
          Your share
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.55, color: '#4A3A0F', marginBottom: 36 }}>
          How much of this war has been billed to your household — estimated from
          your share of federal individual income tax.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} style={{
            background: '#FFFEF5',
            border: '2px solid #C9A84C',
            borderRadius: 16,
            padding: '28px 28px 24px',
            marginBottom: 32,
          }}>
            <label style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#8B7332',
              display: 'block',
              marginBottom: 10,
            }}>
              Your household income (pre-tax, USD)
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 32, fontFamily: "'DM Serif Display', Georgia, serif", color: '#8B7332' }}>$</span>
              <input
                type="number"
                min={10000}
                max={10000000}
                step={1000}
                value={income}
                onChange={e => setIncome(parseInt(e.target.value, 10) || 0)}
                style={{
                  flex: 1,
                  fontFamily: "'DM Serif Display', Georgia, serif",
                  fontSize: 32,
                  padding: '10px 14px',
                  border: '1px solid #E8D998',
                  borderRadius: 8,
                  background: '#FBF8ED',
                  color: '#2A1F00',
                  outline: 'none',
                }}
              />
            </div>
            <p style={{ fontSize: 13, color: '#8B7332', margin: '14px 0 18px', lineHeight: 1.5 }}>
              Stays on your device only. We store this in your browser&rsquo;s localStorage.
              No server. No account.
            </p>
            <button type="submit" style={{
              background: '#5A4A15',
              color: '#FFFEF5',
              border: 'none',
              borderRadius: 8,
              padding: '12px 28px',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}>
              See my share
            </button>
          </form>
        ) : (
          <>
            <div style={{
              background: '#FFFEF5',
              border: '2px solid #C9A84C',
              borderRadius: 16,
              padding: '28px 28px',
              marginBottom: 24,
              textAlign: 'center',
            }}>
              <p style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#8B7332',
                marginBottom: 10,
              }}>
                Your household&rsquo;s tab (live)
              </p>
              <p style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 56,
                color: '#2A1F00',
                lineHeight: 1,
                letterSpacing: '-0.02em',
                margin: '0 0 8px',
              }}>
                {fmtDollars(yourShare)}
              </p>
              <p style={{
                fontFamily: "'Newsreader', Georgia, serif",
                fontSize: 15,
                color: '#4A3A0F',
                fontStyle: 'italic',
              }}>
                since Feb 28, 2026 — and counting
              </p>
            </div>

            <div style={{
              padding: '20px 24px',
              background: 'rgba(201,168,76,0.08)',
              border: '1px solid #E8D998',
              borderRadius: 12,
              fontSize: 15,
              lineHeight: 1.55,
              marginBottom: 28,
            }}>
              <p style={{ margin: 0 }}>
                Based on household income of <strong>{fmtDollars(income)}</strong> at
                an effective federal income-tax rate of{' '}
                <strong>{(rate * 100).toFixed(1)}%</strong>. Your estimated federal tax
                payment: <strong>{fmtDollars(taxPaid)}/year</strong> — about{' '}
                <strong>{(shareOfFed * 100 * 1_000_000).toFixed(1)} parts per million</strong>{' '}
                of total federal income tax.
              </p>
            </div>

            <h2 style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 28,
              margin: '0 0 18px',
            }}>
              What {fmtDollars(yourShare)} could have bought
            </h2>

            <div style={{ display: 'grid', gap: 12, marginBottom: 32 }}>
              {COMPARISONS.map(c => {
                const count = yourShare / c.unit;
                if (count < 0.01) return null;
                return (
                  <div key={c.label} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '14px 18px',
                    background: '#FFFEF5',
                    border: '1px solid #E8D998',
                    borderRadius: 10,
                  }}>
                    <span style={{ fontSize: 28 }}>{c.emoji}</span>
                    <div>
                      <p style={{
                        fontFamily: "'DM Serif Display', Georgia, serif",
                        fontSize: 22,
                        margin: 0,
                        lineHeight: 1.15,
                      }}>
                        {count >= 1 ? fmtInt(count) : count.toFixed(2)}
                      </p>
                      <p style={{
                        fontFamily: "'Newsreader', Georgia, serif",
                        fontSize: 14,
                        color: '#5A4A15',
                        margin: 0,
                      }}>
                        {c.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button onClick={handleReset} style={{
              background: 'transparent',
              color: '#8B7332',
              border: '1px solid #C9A84C',
              borderRadius: 8,
              padding: '10px 22px',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}>
              Change income
            </button>
          </>
        )}

        <div style={{
          marginTop: 40,
          fontSize: 13,
          lineHeight: 1.55,
          color: '#8B7332',
        }}>
          <p style={{ margin: '0 0 10px' }}>
            <strong>Math:</strong> (your estimated federal income tax ÷ total federal
            individual income tax revenue) × cumulative war cost. Tax curve uses IRS
            Statistics of Income 2023 effective federal income-tax rates.
          </p>
          <p style={{ margin: 0 }}>
            This is an <em>estimate of your individual-income-tax share</em>. It
            doesn&rsquo;t include payroll, excise, or corporate tax contributions.
            See <Link href="/methodology" style={{ color: '#5A4A15' }}>methodology</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
