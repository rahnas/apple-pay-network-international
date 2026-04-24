import Link from 'next/link';

export default function CancelledPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dim ambient orb */}
      <div
        style={{
          position: 'fixed',
          top: '-100px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(120,100,80,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="fade-up"
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '420px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Closed box icon */}
        <div style={{ marginBottom: '32px' }}>
          <svg viewBox="0 0 120 120" width="100" height="100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cancelBoxFront" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2a1e10" />
                <stop offset="100%" stopColor="#130e06" />
              </linearGradient>
              <linearGradient id="cancelLid" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3a2a14" />
                <stop offset="100%" stopColor="#2a1e10" />
              </linearGradient>
            </defs>
            {/* Box body */}
            <path d="M20 55 L100 55 L100 100 L20 100 Z" fill="url(#cancelBoxFront)" opacity="0.7" />
            {/* Right face */}
            <path d="M100 55 L115 44 L115 89 L100 100 Z" fill="#1a1208" opacity="0.7" />
            {/* Lid top */}
            <path d="M20 55 L35 44 L115 44 L100 55 Z" fill="url(#cancelLid)" opacity="0.7" />
            {/* Ribbon */}
            <rect x="57" y="55" width="6" height="45" fill="rgba(120,90,50,0.4)" />
            <rect x="20" y="75" width="80" height="5" fill="rgba(120,90,50,0.4)" />
            {/* Bow */}
            <path
              d="M53 48 Q57 41 60 45 Q63 41 67 48 Q63 43 60 48 Q57 43 53 48 Z"
              fill="rgba(120,90,50,0.5)"
            />
          </svg>
        </div>

        <p
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: '11px',
            letterSpacing: '0.22em',
            color: 'rgba(240,232,216,0.25)',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}
        >
          Payment Cancelled
        </p>

        <h1
          style={{
            fontSize: 'clamp(32px, 7vw, 48px)',
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'rgba(240,232,216,0.6)',
            marginBottom: '16px',
          }}
        >
          The box remains
          <br />a mystery.
        </h1>

        <p
          style={{
            fontSize: '16px',
            fontStyle: 'italic',
            fontWeight: 300,
            color: 'rgba(240,232,216,0.35)',
            lineHeight: 1.6,
            marginBottom: '40px',
          }}
        >
          You cancelled the payment.
          <br />
          Your card was not charged.
        </p>

        <div
          className="divider"
          style={{
            width: '60px',
            marginBottom: '40px',
            opacity: 0.2,
          }}
        />

        <Link
          href="/"
          style={{
            display: 'inline-block',
            padding: '14px 36px',
            border: '1px solid rgba(200,133,42,0.3)',
            borderRadius: '8px',
            fontFamily: "'DM Mono', monospace",
            fontSize: '12px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--ember)',
            textDecoration: 'none',
            transition: 'all 0.2s ease',
          }}
        >
          Try again →
        </Link>
      </div>
    </main>
  );
}
