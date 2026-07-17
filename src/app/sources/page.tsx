import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_CARDS } from '@/lib/cards';

export const metadata: Metadata = {
  title: 'Sources | Miss-ile-Lago',
  description: 'Every number on Miss-ile-Lago comes from a primary source. Full list here.',
};

type SourceEntry = { label: string; url?: string; cards: string[] };

function buildSourceIndex() {
  const map = new Map<string, SourceEntry>();
  for (const card of ALL_CARDS) {
    for (const s of card.sources) {
      const key = s.url ?? s.label;
      const existing = map.get(key);
      if (existing) {
        if (!existing.cards.includes(card.id)) existing.cards.push(card.id);
      } else {
        map.set(key, { label: s.label, url: s.url, cards: [card.id] });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label));
}

function categorize(label: string): string {
  const l = label.toLowerCase();
  if (l.includes('dod') || l.includes('pentagon') || l.includes('gao') || l.includes('centcom') || l.includes('usaf') || l.includes('mda')) return 'Department of Defense / Pentagon';
  if (l.includes('csis')) return 'CSIS (Center for Strategic & International Studies)';
  if (l.includes('jinsa')) return 'JINSA (Jewish Institute for National Security of America)';
  if (l.includes('aei')) return 'AEI (American Enterprise Institute)';
  if (l.includes('fpri')) return 'FPRI (Foreign Policy Research Institute)';
  if (l.includes('congress') || l.includes('crs') || l.includes('cbo') || l.includes('senate') || l.includes('house')) return 'Congress / CBO / CRS';
  if (l.includes('bls') || l.includes('nces') || l.includes('usda') || l.includes('cdc') || l.includes('cms') || l.includes('nih') || l.includes('nsf') || l.includes('hud') || l.includes('epa') || l.includes('fema') || l.includes('va') || l.includes('ssa') || l.includes('opm') || l.includes('irs') || l.includes('dept of ed') || l.includes('acf') || l.includes('federal student aid')) return 'Federal Agencies (BLS, CDC, USDA, VA, etc.)';
  if (l.includes('usni') || l.includes('breaking defense') || l.includes('defense news') || l.includes('military times') || l.includes('air & space') || l.includes('stars & stripes') || l.includes('stars and stripes') || l.includes('defensescoop') || l.includes('19fortyfive')) return 'Defense Journalism';
  if (l.includes('kff') || l.includes('cbpp') || l.includes('clasp') || l.includes('brookings') || l.includes('donor tracker') || l.includes('crfb') || l.includes('nahb')) return 'Policy Shops';
  if (l.includes('atlantic council')) return 'Atlantic Council';
  if (l.includes('bloomberg') || l.includes('nyt') || l.includes('npr') || l.includes('cbs') || l.includes('cnn') || l.includes('reuters') || l.includes('ap ') || l.includes('abc') || l.includes('fox') || l.includes('cnbc') || l.includes('al jazeera') || l.includes('irish times') || l.includes('trt')) return 'General Press';
  if (l.includes('wikipedia')) return 'Wikipedia (secondary, used for chronology)';
  return 'Other';
}

export default function SourcesPage() {
  const sources = buildSourceIndex();
  const grouped = new Map<string, SourceEntry[]>();
  for (const s of sources) {
    const cat = categorize(s.label);
    if (!grouped.has(cat)) grouped.set(cat, []);
    grouped.get(cat)!.push(s);
  }
  const order = [
    'Department of Defense / Pentagon',
    'Congress / CBO / CRS',
    'Federal Agencies (BLS, CDC, USDA, VA, etc.)',
    'CSIS (Center for Strategic & International Studies)',
    'JINSA (Jewish Institute for National Security of America)',
    'AEI (American Enterprise Institute)',
    'FPRI (Foreign Policy Research Institute)',
    'Atlantic Council',
    'Policy Shops',
    'Defense Journalism',
    'General Press',
    'Wikipedia (secondary, used for chronology)',
    'Other',
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #FFFEF5 0%, #FBF8ED 100%)',
      padding: '40px 20px 60px',
      fontFamily: "'Newsreader', Georgia, serif",
      color: '#2A1F00',
    }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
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
          Sources
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.55, color: '#4A3A0F', marginBottom: 36 }}>
          Every number on this site traces to one of the sources below. Government
          filings, congressional records, Pentagon press materials, and policy-shop
          estimates from across the ideological spectrum. No partisan sourcing, no
          anonymous sources, no &ldquo;sources say.&rdquo;
        </p>

        {order.filter(cat => grouped.has(cat)).map(cat => (
          <section key={cat} style={{ marginBottom: 36 }}>
            <h2 style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#8B7332',
              borderBottom: '1px solid #E8D998',
              paddingBottom: 8,
              marginBottom: 14,
            }}>
              {cat}
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {grouped.get(cat)!.map((s, i) => (
                <li key={i} style={{ marginBottom: 10, fontSize: 15, lineHeight: 1.4 }}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" style={{
                      color: '#5A4A15',
                      textDecoration: 'underline',
                      textDecorationColor: '#C9A84C',
                      textUnderlineOffset: 2,
                    }}>
                      {s.label}
                    </a>
                  ) : (
                    <span style={{ color: '#5A4A15' }}>{s.label}</span>
                  )}
                  <span style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 10,
                    color: '#8B7332',
                    marginLeft: 8,
                  }}>
                    {s.cards.length} {s.cards.length === 1 ? 'card' : 'cards'}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div style={{
          marginTop: 40,
          padding: '20px 24px',
          background: 'rgba(201,168,76,0.08)',
          border: '1px solid #E8D998',
          borderRadius: 12,
          fontSize: 14,
          lineHeight: 1.55,
        }}>
          <strong style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 16 }}>
            Missing a source? Spot an error?
          </strong>
          <br />
          This site updates on a 2-week cadence during active operations. See{' '}
          <Link href="/methodology" style={{ color: '#5A4A15' }}>methodology</Link>{' '}
          for how numbers are verified and chosen. The{' '}
          <a href="https://github.com/koverda/iranwarcost.com" style={{ color: '#5A4A15' }}>
            upstream iranwarcost.com repo
          </a>{' '}
          is a secondary cross-check.
        </div>
      </div>
    </div>
  );
}
