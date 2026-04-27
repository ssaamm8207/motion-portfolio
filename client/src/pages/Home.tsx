/**
 * Home — Main page orchestrating all sections
 * Design: Luminous Naturalism × Cinematic Theatre
 *
 * Layout:
 * - Hero (100vh) with fixed canvas + text overlay
 * - Transition spacer (55vh) — gives curtain time to rise
 * - About strip
 * - ProjectTheatre (N * 300vh scroll-pinned cinematic stage)
 * - Contact
 *
 * scrollProgress = scrollY / window.innerHeight (0 → 1)
 */

import { useEffect, useState, useRef, useCallback } from 'react';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import GrassTransition from '@/components/GrassTransition';
import ProjectTheatre from '@/components/ProjectTheatre';
import ContactSection from '@/components/ContactSection';

function AboutStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVis(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        background: '#faf8f3',
        borderTop: '1px solid rgba(45, 106, 79, 0.1)',
        borderBottom: '1px solid rgba(45, 106, 79, 0.1)',
        padding: '5.5rem 0',
      }}
    >
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '5vw',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            opacity: vis ? 1 : 0,
            transform: vis ? 'translateY(0)' : 'translateY(35px)',
            transition: 'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="label-text" style={{ color: '#2d6a4f', marginBottom: '0.9rem' }}>
            About
          </div>
          <h2
            className="display-text"
            style={{
              fontSize: 'clamp(2.4rem, 4vw, 3.8rem)',
              color: '#1c2b2d',
              lineHeight: 1.05,
            }}
          >
            Telling Stories
            <br />
            <span style={{ fontStyle: 'italic' }}>Through Motion</span>
          </h2>
        </div>

        <div
          style={{
            opacity: vis ? 1 : 0,
            transform: vis ? 'translateY(0)' : 'translateY(35px)',
            transition: 'opacity 0.9s 0.15s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <p
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 300,
              fontSize: '1.05rem',
              lineHeight: 1.82,
              color: '#4a5c5e',
              maxWidth: '52ch',
              marginBottom: '2.5rem',
            }}
          >
            With over a decade of experience in motion design, I bridge the gap between
            concept and execution — crafting visual narratives for film, brand, and
            digital experiences. My work lives at the intersection of nature, technology,
            and human emotion.
          </p>

          <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
            {[
              { num: '120+', label: 'Projects' },
              { num: '40+', label: 'Clients' },
              { num: '12', label: 'Awards' },
            ].map(({ num, label }) => (
              <div key={label}>
                <div
                  className="display-text"
                  style={{ fontSize: '2.4rem', color: '#2d6a4f', lineHeight: 1 }}
                >
                  {num}
                </div>
                <div className="label-text" style={{ color: '#8a9e9f', marginTop: '0.25rem' }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const ticking = useRef(false);

  const handleScroll = useCallback(() => {
    if (!ticking.current) {
      requestAnimationFrame(() => {
        const progress = Math.min(1, window.scrollY / window.innerHeight);
        setScrollProgress(progress);
        ticking.current = false;
      });
      ticking.current = true;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div style={{ background: '#faf8f3' }}>
      <CustomCursor />
      <Navbar scrollProgress={scrollProgress} />

      {/* Hero — 100vh, canvas is fixed */}
      <div style={{ height: '100vh', position: 'relative' }}>
        <HeroSection scrollProgress={scrollProgress} />
      </div>

      {/* Transition spacer — 55vh gives curtain time to animate */}
      <div style={{ height: '55vh', background: 'transparent', position: 'relative', zIndex: 1 }} />

      {/* Curtain overlay */}
      <GrassTransition scrollProgress={scrollProgress} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 20, background: '#faf8f3' }}>
        <AboutStrip />
      </div>

      {/* Cinematic project theatre */}
      <div style={{ position: 'relative', zIndex: 20 }}>
        <ProjectTheatre />
      </div>

      {/* Contact */}
      <div style={{ position: 'relative', zIndex: 20, background: '#faf8f3' }}>
        <ContactSection />
      </div>
    </div>
  );
}
