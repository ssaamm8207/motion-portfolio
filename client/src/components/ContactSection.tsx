/**
 * ContactSection — Open field layout with contact form
 * Design: Luminous Naturalism
 * - Slightly darker cream (#f4f1ea) to distinguish from projects
 * - Large oversized email as hero element
 * - Minimal form with forest green accents
 * - Footer with social links
 */

import { useEffect, useRef, useState } from 'react';

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputBase: React.CSSProperties = {
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid rgba(45, 106, 79, 0.28)',
    padding: '0.7rem 0',
    fontFamily: "'Outfit', sans-serif",
    fontSize: '1rem',
    fontWeight: 300,
    color: '#1c2b2d',
    outline: 'none',
    transition: 'border-color 0.3s',
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        background: '#f4f1ea',
        position: 'relative',
        zIndex: 20,
        paddingTop: '8rem',
        overflow: 'hidden',
      }}
    >
      {/* Ghost number */}
      <div
        style={{
          position: 'absolute',
          right: '-1rem',
          top: '3rem',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(10rem, 22vw, 20rem)',
          fontWeight: 300,
          color: 'rgba(45, 106, 79, 0.06)',
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        03
      </div>

      <div className="container" style={{ position: 'relative' }}>
        {/* Header */}
        <div
          style={{
            marginBottom: '4.5rem',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="label-text" style={{ color: '#2d6a4f', marginBottom: '0.9rem' }}>
            Get In Touch
          </div>
          <h2
            className="display-text"
            style={{
              fontSize: 'clamp(3rem, 5.5vw, 5rem)',
              color: '#1c2b2d',
              lineHeight: 1.0,
            }}
          >
            Let&apos;s Create{' '}
            <span style={{ fontStyle: 'italic' }}>Together</span>
          </h2>
          <div style={{ width: '3.5rem', height: '1px', background: '#2d6a4f', marginTop: '1.25rem' }} />
        </div>

        {/* Two-column */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '6vw',
            alignItems: 'start',
            marginBottom: '5rem',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(50px)',
            transition: 'opacity 0.9s 0.18s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Left: Info */}
          <div>
            <p
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 300,
                fontSize: '1.05rem',
                lineHeight: 1.8,
                color: '#4a5c5e',
                marginBottom: '2.8rem',
                maxWidth: '40ch',
              }}
            >
              Available for freelance projects, collaborations, and creative partnerships.
              Let&apos;s build something extraordinary together.
            </p>

            {[
              {
                label: 'Email',
                content: (
                  <a
                    href="mailto:hello@alexmeridian.com"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: 'clamp(1.3rem, 2.2vw, 1.8rem)',
                      fontWeight: 400,
                      color: '#1c2b2d',
                      textDecoration: 'none',
                      transition: 'color 0.3s',
                    }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#2d6a4f')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#1c2b2d')}
                  >
                    hello@alexmeridian.com
                  </a>
                ),
              },
              {
                label: 'Based In',
                content: (
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1rem', color: '#4a5c5e', fontWeight: 300 }}>
                    London, UK · Available Worldwide
                  </p>
                ),
              },
            ].map(({ label, content }) => (
              <div key={label} style={{ marginBottom: '2.2rem' }}>
                <div className="label-text" style={{ color: '#2d6a4f', marginBottom: '0.45rem' }}>
                  {label}
                </div>
                {content}
              </div>
            ))}

            <div>
              <div className="label-text" style={{ color: '#2d6a4f', marginBottom: '0.9rem' }}>
                Follow
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem' }}>
                {['Instagram', 'Behance', 'Vimeo', 'LinkedIn'].map(s => (
                  <a
                    key={s}
                    href="#"
                    className="label-text"
                    style={{ color: '#4a5c5e', textDecoration: 'none', transition: 'color 0.3s' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#2d6a4f')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#4a5c5e')}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            {submitted ? (
              <div
                style={{
                  padding: '3rem 2rem',
                  border: '1px solid rgba(45, 106, 79, 0.18)',
                  borderRadius: '3px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    border: '1.5px solid #2d6a4f',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem',
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10l5 5 7-8" stroke="#2d6a4f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="display-text" style={{ fontSize: '1.8rem', color: '#1c2b2d', marginBottom: '0.6rem' }}>
                  Message Sent
                </h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", color: '#4a5c5e', fontWeight: 300 }}>
                  Thank you for reaching out. I&apos;ll be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {[
                  { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                  { key: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
                ].map(({ key, label, type, placeholder }) => (
                  <div key={key} style={{ marginBottom: '1.8rem' }}>
                    <label className="label-text" style={{ color: '#2d6a4f', display: 'block', marginBottom: '0.4rem' }}>
                      {label}
                    </label>
                    <input
                      type={type}
                      required
                      placeholder={placeholder}
                      value={formState[key as keyof typeof formState]}
                      onChange={e => setFormState(s => ({ ...s, [key]: e.target.value }))}
                      style={inputBase}
                      onFocus={e => (e.currentTarget.style.borderBottomColor = '#2d6a4f')}
                      onBlur={e => (e.currentTarget.style.borderBottomColor = 'rgba(45, 106, 79, 0.28)')}
                    />
                  </div>
                ))}
                <div style={{ marginBottom: '2.2rem' }}>
                  <label className="label-text" style={{ color: '#2d6a4f', display: 'block', marginBottom: '0.4rem' }}>
                    Message
                  </label>
                  <textarea
                    required
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={formState.message}
                    onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                    style={{
                      ...inputBase,
                      borderBottom: 'none',
                      border: '1px solid rgba(45, 106, 79, 0.28)',
                      padding: '0.7rem 0.75rem',
                      borderRadius: '2px',
                      resize: 'none',
                    }}
                    onFocus={e => (e.currentTarget.style.borderColor = '#2d6a4f')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'rgba(45, 106, 79, 0.28)')}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.7rem',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '0.68rem',
                    fontWeight: 500,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#faf8f3',
                    background: '#2d6a4f',
                    border: 'none',
                    borderRadius: '2px',
                    padding: '0.95rem 2rem',
                    cursor: 'pointer',
                    transition: 'background 0.3s, transform 0.3s',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = '#1e4f3a';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = '#2d6a4f';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  }}
                >
                  Send Message
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: '1px solid rgba(45, 106, 79, 0.12)',
          padding: '1.8rem 0',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.9s 0.4s',
        }}
      >
        <div
          className="container"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}
        >
          <span className="label-text" style={{ color: '#8a9e9f' }}>© 2025 Zohan Lin</span>
          <span className="label-text" style={{ color: '#8a9e9f' }}>Motion Design Portfolio</span>
        </div>
      </div>
    </section>
  );
}
