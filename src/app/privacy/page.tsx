export default function PrivacyPage() {
  return (
    <div className="page-root" style={{ overflow: 'auto', padding: '40px 24px 60px' }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <a href="/" style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: '#999',
          textDecoration: 'none',
          display: 'block',
          marginBottom: 32,
        }}>
          ← Back to cards
        </a>

        <h1 style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 28,
          color: '#1A1A1A',
          marginBottom: 24,
        }}>
          Privacy Policy
        </h1>

        <div style={{
          fontFamily: "'Newsreader', Georgia, serif",
          fontSize: 16,
          color: '#444',
          lineHeight: 1.7,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}>
          <p>
            <strong>Miss-ile-Lago</strong> (missilelago.com) does not collect, store, or transmit any personal data.
          </p>
          <p>
            We do not use cookies, analytics trackers, advertising pixels, or third-party scripts
            that monitor your behavior. There are no accounts, no email sign-ups, and no data sales.
          </p>
          <p>
            The site is statically hosted on Vercel. Vercel may collect standard web server logs
            (IP address, request timestamp, page visited) as part of their hosting infrastructure.
            We do not access or process these logs. You can review{' '}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#1A1A1A', textDecoration: 'underline', textDecorationColor: '#DDD', textUnderlineOffset: '3px' }}
            >
              Vercel's privacy policy
            </a>{' '}
            for details.
          </p>
          <p>
            Google Fonts are loaded via CSS import. Google may log font requests per their{' '}
            <a
              href="https://developers.google.com/fonts/faq/privacy"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#1A1A1A', textDecoration: 'underline', textDecorationColor: '#DDD', textUnderlineOffset: '3px' }}
            >
              font privacy FAQ
            </a>.
          </p>

          <h2 style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 20,
            color: '#1A1A1A',
            marginTop: 16,
          }}>
            Disclaimer
          </h2>
          <p>
            All figures on this site are sourced from publicly available government documents,
            news reports, and nonpartisan research organizations. Every card includes citations.
          </p>
          <p>
            The comparisons presented are <em>opportunity-cost calculations</em> — they show
            what the same dollar amount could theoretically fund, not how budgets are actually
            allocated. The arithmetic is simple division. The editorial framing is our own.
            The conclusions are yours.
          </p>
          <p>
            This site is not affiliated with any government agency, political party,
            campaign, or nonprofit organization.
          </p>
          <p style={{ color: '#999', fontSize: 14 }}>
            Last updated: March 31, 2026
          </p>
        </div>
      </div>
    </div>
  );
}
