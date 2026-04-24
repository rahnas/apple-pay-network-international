'use client';

import { useState } from 'react';
import BuyButton from '@/components/BuyButton';

const REVEALS = [
  'Curated luxury item, value $200+',
  'Rare collector\'s edition piece',
  'Handpicked artisan creation',
  'Exclusive limited-run product',
  '+ one secret surprise',
];

export default function Home() {
  const [error, setError] = useState<string | null>(null);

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
      {/* Ambient fog orbs */}
      <div className="fog-orb fog-orb-1" />
      <div className="fog-orb fog-orb-2" />

      {/* Grain texture overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.035\'/%3E%3C/svg%3E")',
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
          pointerEvents: 'none',
          zIndex: 0,
          opacity: 0.5,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '480px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0',
        }}
      >
        {/* Eyebrow label */}
        <p
          className="fade-up fade-up-1"
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: '11px',
            letterSpacing: '0.22em',
            color: 'var(--ember)',
            textTransform: 'uppercase',
            marginBottom: '28px',
          }}
        >
          Limited Edition · One–Time Offer
        </p>

        {/* Mystery Box SVG illustration */}
        <div className="mystery-box fade-up fade-up-2" style={{ position: 'relative', marginBottom: '36px' }}>
          {/* Glow beneath the box */}
          <div
            className="box-glow"
            style={{
              position: 'absolute',
              bottom: '-20px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '220px',
              height: '60px',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse, rgba(200,133,42,0.6) 0%, transparent 70%)',
              zIndex: -1,
            }}
          />

          <svg
            viewBox="0 0 200 200"
            width="220"
            height="220"
            xmlns="http://www.w3.org/2000/svg"
            style={{ overflow: 'visible' }}
          >
            <defs>
              <linearGradient id="boxFront" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3d2206" />
                <stop offset="100%" stopColor="#1a0e03" />
              </linearGradient>
              <linearGradient id="boxSide" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#251505" />
                <stop offset="100%" stopColor="#1a0e03" />
              </linearGradient>
              <linearGradient id="lidTop" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#5a3010" />
                <stop offset="100%" stopColor="#3d2206" />
              </linearGradient>
              <linearGradient id="lidSide" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3a1f08" />
                <stop offset="100%" stopColor="#251505" />
              </linearGradient>
              <radialGradient id="innerGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(232,185,106,0.95)" />
                <stop offset="40%" stopColor="rgba(200,133,42,0.6)" />
                <stop offset="100%" stopColor="rgba(200,133,42,0)" />
              </radialGradient>
              <filter id="softBlur">
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>

            {/* Light rays from opening */}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
              <line
                key={i}
                x1="100"
                y1="88"
                x2={100 + Math.cos((angle * Math.PI) / 180) * 55}
                y2={88 + Math.sin((angle * Math.PI) / 180) * 55}
                stroke="rgba(232,185,106,0.07)"
                strokeWidth="18"
                strokeLinecap="round"
                filter="url(#softBlur)"
              />
            ))}

            {/* Inner glow ellipse */}
            <ellipse cx="100" cy="100" rx="44" ry="18" fill="url(#innerGlow)" opacity="0.6" />

            {/* Box body */}
            {/* Front face */}
            <path d="M40 100 L160 100 L160 168 L40 168 Z" fill="url(#boxFront)" />
            {/* Right side face */}
            <path d="M160 100 L188 82 L188 150 L160 168 Z" fill="url(#boxSide)" />
            {/* Bottom face (perspective) */}
            <path d="M40 168 L68 150 L188 150 L160 168 Z" fill="#120802" />

            {/* Ribbon vertical on front */}
            <rect x="95" y="100" width="10" height="68" fill="var(--ember)" opacity="0.7" />
            {/* Ribbon horizontal on front */}
            <rect x="40" y="130" width="120" height="8" fill="var(--ember)" opacity="0.7" />
            {/* Ribbon on right side */}
            <path d="M160 130 L188 112 L188 120 L160 138 Z" fill="var(--ember)" opacity="0.6" />
            <path d="M160 100 L188 82 L188 90 L160 108 Z" fill="var(--ember)" opacity="0.3" />

            {/* Edge highlights on box */}
            <line x1="40" y1="100" x2="40" y2="168" stroke="rgba(200,133,42,0.15)" strokeWidth="1" />
            <line x1="160" y1="100" x2="160" y2="168" stroke="rgba(200,133,42,0.15)" strokeWidth="1" />

            {/* LID group — animated separately */}
            <g className="box-lid">
              {/* Lid top face */}
              <path d="M40 100 L68 82 L188 82 L160 100 Z" fill="url(#lidTop)" />
              {/* Lid front face */}
              <path d="M40 90 L160 90 L160 100 L40 100 Z" fill="url(#lidTop)" />
              {/* Lid right face */}
              <path d="M160 90 L188 72 L188 82 L160 100 Z" fill="url(#lidSide)" />
              {/* Ribbon on lid top */}
              <path d="M112 82 L100 100 L88 100 L100 82 Z" fill="var(--ember)" opacity="0.7" />
              <path d="M68 82 L188 82 L100 82 Z" fill="none" />
              <line x1="68" y1="82" x2="188" y2="82" stroke="rgba(200,133,42,0.15)" strokeWidth="1" />

              {/* Bow on lid */}
              <path
                d="M88 80 Q94 70 100 76 Q106 70 112 80 Q106 74 100 80 Q94 74 88 80 Z"
                fill="var(--ember)"
                opacity="0.9"
              />
              {/* Bow tails */}
              <path d="M88 80 Q82 86 86 90" stroke="var(--ember)" strokeWidth="3" fill="none" opacity="0.8" strokeLinecap="round" />
              <path d="M112 80 Q118 86 114 90" stroke="var(--ember)" strokeWidth="3" fill="none" opacity="0.8" strokeLinecap="round" />
            </g>

            {/* Gold question mark inside box gap */}
            <text
              x="100"
              y="104"
              textAnchor="middle"
              fill="rgba(232,185,106,0.9)"
              fontSize="22"
              fontFamily="Georgia, serif"
              fontStyle="italic"
              fontWeight="700"
            >
              ?
            </text>

            {/* Sparkles */}
            <circle cx="58" cy="72" r="2.5" fill="var(--gold)" opacity="0.8" />
            <circle cx="148" cy="64" r="1.8" fill="var(--gold)" opacity="0.6" />
            <circle cx="170" cy="95" r="1.5" fill="var(--cream)" opacity="0.5" />
            <circle cx="35" cy="88" r="2" fill="var(--gold)" opacity="0.7" />
          </svg>
        </div>

        {/* Product title */}
        <h1
          className="fade-up fade-up-3 shimmer-text"
          style={{
            fontSize: 'clamp(42px, 9vw, 64px)',
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            textAlign: 'center',
            marginBottom: '12px',
          }}
        >
          The Mystery Box
        </h1>

        <p
          className="fade-up fade-up-3"
          style={{
            fontSize: '17px',
            fontStyle: 'italic',
            fontWeight: 300,
            color: 'rgba(240,232,216,0.55)',
            textAlign: 'center',
            letterSpacing: '0.02em',
            marginBottom: '32px',
          }}
        >
          One box. Endless possibilities.
        </p>

        <div className="divider fade-up fade-up-3" style={{ width: '100%', marginBottom: '32px' }} />

        {/* What&apos;s inside teaser */}
        <div className="fade-up fade-up-4" style={{ width: '100%', marginBottom: '36px' }}>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(240,232,216,0.35)',
              marginBottom: '16px',
            }}
          >
            What&apos;s inside
          </p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {REVEALS.map((item, i) => (
              <li
                key={i}
                className="reveal-item"
                style={{
                  fontSize: '16px',
                  fontWeight: 300,
                  color: 'rgba(240,232,216,0.75)',
                  letterSpacing: '0.01em',
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="divider fade-up fade-up-4" style={{ width: '100%', marginBottom: '32px' }} />

        {/* Price */}
        <div className="fade-up fade-up-5" style={{ textAlign: 'center', marginBottom: '28px' }}>
          <p
            className="price-badge"
            style={{
              fontSize: '13px',
              letterSpacing: '0.12em',
              color: 'rgba(240,232,216,0.35)',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}
          >
            One-time price
          </p>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: '4px' }}>
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '14px',
                fontWeight: 300,
                color: 'var(--gold)',
                marginTop: '12px',
              }}
            >
              $
            </span>
            <span
              className="shimmer-text"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '72px',
                fontWeight: 300,
                lineHeight: 1,
                letterSpacing: '-0.03em',
              }}
            >
              99
            </span>
          </div>
        </div>

        {/* Apple Pay button */}
        <div className="fade-up fade-up-6" style={{ width: '100%', marginBottom: '20px' }}>
          <BuyButton onError={(msg) => setError(msg)} />
          {error && (
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '12px',
                color: '#e06060',
                textAlign: 'center',
                marginTop: '12px',
                letterSpacing: '0.04em',
              }}
            >
              {error}
            </p>
          )}
        </div>

        {/* Trust badges */}
        <div
          className="fade-up fade-up-6"
          style={{
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '48px',
          }}
        >
          {[
            { icon: '🔒', label: 'Secure Checkout' },
            { icon: '🔐', label: 'End-to-End Encrypted' },
            { icon: '📦', label: 'Ships within 48h' },
          ].map(({ icon, label }) => (
            <span key={label} className="trust-badge">
              <span>{icon}</span>
              <span>{label}</span>
            </span>
          ))}
        </div>

        {/* Footer note */}
        <p
          className="fade-up fade-up-6"
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: '10px',
            letterSpacing: '0.1em',
            color: 'rgba(240,232,216,0.2)',
            textAlign: 'center',
          }}
        >
          All sales final · No refunds on mystery items
        </p>
      </div>
    </main>
  );
}
