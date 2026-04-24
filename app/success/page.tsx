'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

type Status = 'loading' | 'success' | 'failed' | 'error';

function SuccessContent() {
  const searchParams = useSearchParams();
  const ref = searchParams.get('ref') ?? searchParams.get('order_ref') ?? searchParams.get('orderRef');
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    if (!ref) {
      setStatus('success');
      return;
    }

    fetch(`/api/verify-order?ref=${encodeURIComponent(ref)}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.status === 'CAPTURED' || data.status === 'AUTHORISED' || data.status === 'PURCHASED') {
          setStatus('success');
        } else if (data.status === 'FAILED') {
          setStatus('failed');
        } else {
          setStatus('success');
        }
      })
      .catch(() => setStatus('error'));
  }, [ref]);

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
      {/* Fog orb */}
      <div
        style={{
          position: 'fixed',
          top: '-100px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: status === 'success'
            ? 'radial-gradient(circle, rgba(200,133,42,0.18) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(180,60,60,0.14) 0%, transparent 70%)',
          pointerEvents: 'none',
          transition: 'background 1s ease',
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
          gap: '0',
        }}
      >
        {status === 'loading' && (
          <>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '13px',
                letterSpacing: '0.15em',
                color: 'rgba(240,232,216,0.4)',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              Verifying payment
            </p>
            <p style={{ fontSize: '28px', color: 'var(--gold)' }}>
              <span className="dot">·</span>
              <span className="dot">·</span>
              <span className="dot">·</span>
            </p>
          </>
        )}

        {(status === 'success') && (
          <>
            {/* Checkmark circle */}
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                border: '1.5px solid var(--ember)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '32px',
                boxShadow: '0 0 40px rgba(200,133,42,0.3)',
              }}
            >
              <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
                <polyline
                  points="6,17 13,24 26,10"
                  stroke="var(--ember)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.22em',
                color: 'var(--ember)',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              Order Confirmed
            </p>

            <h1
              className="shimmer-text"
              style={{
                fontSize: 'clamp(36px, 8vw, 54px)',
                fontWeight: 300,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                marginBottom: '16px',
              }}
            >
              Your Mystery Box
              <br />
              is on its way.
            </h1>

            <p
              style={{
                fontSize: '16px',
                fontStyle: 'italic',
                fontWeight: 300,
                color: 'rgba(240,232,216,0.5)',
                lineHeight: 1.6,
                marginBottom: '32px',
              }}
            >
              The anticipation is part of the experience.
              <br />
              Ships within 48 hours.
            </p>

            {ref && (
              <p
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  color: 'rgba(240,232,216,0.25)',
                  marginBottom: '40px',
                }}
              >
                Ref: {ref}
              </p>
            )}
          </>
        )}

        {(status === 'failed' || status === 'error') && (
          <>
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                border: '1.5px solid rgba(200,80,80,0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '32px',
                boxShadow: '0 0 40px rgba(200,80,80,0.15)',
              }}
            >
              <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
                <line x1="8" y1="8" x2="24" y2="24" stroke="rgba(200,80,80,0.8)" strokeWidth="2" strokeLinecap="round" />
                <line x1="24" y1="8" x2="8" y2="24" stroke="rgba(200,80,80,0.8)" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>

            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.22em',
                color: 'rgba(200,80,80,0.7)',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              Payment not confirmed
            </p>

            <h1
              style={{
                fontSize: 'clamp(30px, 7vw, 46px)',
                fontWeight: 300,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                color: 'var(--cream)',
                marginBottom: '16px',
              }}
            >
              Something went wrong.
            </h1>

            <p
              style={{
                fontSize: '16px',
                fontStyle: 'italic',
                fontWeight: 300,
                color: 'rgba(240,232,216,0.45)',
                lineHeight: 1.6,
                marginBottom: '40px',
              }}
            >
              Your card was not charged.
              <br />
              Please try again.
            </p>
          </>
        )}

        {status !== 'loading' && (
          <Link
            href="/"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '12px',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(240,232,216,0.35)',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(240,232,216,0.15)',
              paddingBottom: '2px',
              transition: 'color 0.2s',
            }}
          >
            {status === 'success' ? '← Back to store' : '← Try again'}
          </Link>
        )}
      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  );
}
