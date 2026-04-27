/**
 * Navbar — Glass morphism nav that dissolves in on scroll
 * Design: Luminous Naturalism
 * - Transparent over hero, glass over content
 * - Space Grotesk labels
 * - Thin green left-edge accent line
 */

import { useEffect, useState } from 'react';

interface NavbarProps {
  scrollProgress: number;
}

export default function Navbar({ scrollProgress }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setScrolled(scrollProgress > 0.05);
  }, [scrollProgress]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-700"
      style={{
        background: scrolled ? 'rgba(250, 248, 243, 0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(45, 106, 79, 0.12)' : 'none',
      }}
    >
      <div className="container flex items-center justify-between py-5">
        {/* Logo */}
        <button
          onClick={() => scrollTo('hero')}
          className="group flex items-center gap-3"
          style={{ background: 'none', border: 'none', padding: 0 }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: '1.5px solid',
              borderColor: scrolled ? '#2d6a4f' : 'rgba(255,255,255,0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'border-color 0.5s',
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: scrolled ? '#2d6a4f' : 'rgba(255,255,255,0.9)',
                transition: 'background 0.5s',
              }}
            />
          </div>
          <span
            className="label-text"
            style={{
              color: scrolled ? '#1c2b2d' : 'rgba(255,255,255,0.95)',
              transition: 'color 0.5s',
              letterSpacing: '0.2em',
            }}
          >
            PORTFOLIO
          </span>
        </button>

        {/* Nav links */}
        <div className="flex items-center gap-10">
          {[
            { label: 'Work', id: 'projects' },
            { label: 'Contact', id: 'contact' },
          ].map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="label-text group relative"
              style={{
                background: 'none',
                border: 'none',
                padding: '4px 0',
                color: scrolled ? '#1c2b2d' : 'rgba(255,255,255,0.9)',
                transition: 'color 0.5s',
              }}
            >
              {label}
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '1px',
                  background: scrolled ? '#2d6a4f' : 'rgba(255,255,255,0.8)',
                  transform: 'scaleX(0)',
                  transformOrigin: 'left',
                  transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="nav-underline"
              />
            </button>
          ))}
        </div>
      </div>

      <style>{`
        nav button:hover .nav-underline {
          transform: scaleX(1) !important;
        }
      `}</style>
    </nav>
  );
}
