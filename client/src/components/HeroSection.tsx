/**
 * HeroSection — Full-viewport interactive grass field
 * Design: Luminous Naturalism
 * - Text floats in the sky area (upper 60% of viewport)
 * - White text against cerulean sky background
 * - Smooth fade + lift on scroll
 */

import { useEffect, useState } from 'react';
import GrassCanvas from './GrassCanvas';

interface HeroSectionProps {
  scrollProgress: number;
}

export default function HeroSection({ scrollProgress }: HeroSectionProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 150);
    return () => clearTimeout(t);
  }, []);

  const textOpacity = Math.max(0, 1 - scrollProgress * 5);
  const textY = scrollProgress * -45;

  return (
    <>
      {/* Fixed grass canvas — renders sky + ground + grass */}
      <GrassCanvas scrollProgress={scrollProgress} />

      {/* Hero text overlay — fixed, positioned in sky area */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 10,
          display: 'flex',
          alignItems: 'flex-start',
          paddingTop: '14vh',
          paddingLeft: '8vw',
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          pointerEvents: textOpacity < 0.05 ? 'none' : 'auto',
          willChange: 'opacity, transform',
        }}
      >
        <div style={{ maxWidth: '55vw' }}>
          {/* Label */}
          <div
            className="label-text"
            style={{
              color: 'rgba(255,255,255,0.8)',
              marginBottom: '1.2rem',
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(12px)',
              transition: 'opacity 1s 0.25s, transform 1s 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            Motion Designer &amp; Visual Artist
          </div>

          {/* Main headline */}
          <h1
            className="display-text"
            style={{
              fontSize: 'clamp(4rem, 10vw, 10rem)',
              color: '#ffffff',
              textShadow: '0 4px 60px rgba(0,0,0,0.18)',
              lineHeight: 0.95,
              marginBottom: '0.2em',
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 1.1s 0.4s, transform 1.1s 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            Zohan
            <br />
            <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Lin</span>
          </h1>

          {/* Tagline */}
          <p
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 300,
              fontSize: 'clamp(0.9rem, 1.6vw, 1.15rem)',
              color: 'rgba(255,255,255,0.82)',
              maxWidth: '38ch',
              lineHeight: 1.7,
              marginTop: '1.4rem',
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 1.1s 0.6s, transform 1.1s 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            Crafting immersive visual experiences — from title sequences to brand worlds.
          </p>

          {/* CTA */}
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              marginTop: '2.2rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.7rem',
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.68rem',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#ffffff',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '2px',
              padding: '0.85rem 1.75rem',
              backdropFilter: 'blur(12px)',
              cursor: 'pointer',
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(16px)',
              transition:
                'opacity 1.1s 0.8s, transform 1.1s 0.8s cubic-bezier(0.16, 1, 0.3, 1), background 0.3s, border-color 0.3s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = 'rgba(255,255,255,0.2)';
              el.style.borderColor = 'rgba(255,255,255,0.55)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = 'rgba(255,255,255,0.1)';
              el.style.borderColor = 'rgba(255,255,255,0.3)';
            }}
          >
            View Work
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Scroll indicator — fixed, bottom-right */}
      <div
        style={{
          position: 'fixed',
          bottom: '2.5rem',
          right: '2.5rem',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          opacity: mounted ? Math.max(0, 1 - scrollProgress * 12) : 0,
          transition: 'opacity 1.2s 1.4s',
          pointerEvents: 'none',
        }}
      >
        <span
          className="label-text"
          style={{
            color: 'rgba(255,255,255,0.55)',
            writingMode: 'vertical-rl',
            letterSpacing: '0.14em',
            fontSize: '0.6rem',
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 48,
            background: 'rgba(255,255,255,0.2)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '38%',
              background: 'rgba(255,255,255,0.8)',
              animation: 'scrollPulse 2.2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(360%); }
        }
      `}</style>
    </>
  );
}
