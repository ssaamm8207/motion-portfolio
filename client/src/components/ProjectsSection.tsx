/**
 * ProjectsSection — Editorial magazine layout
 * Design: Luminous Naturalism
 * - Warm cream (#faf8f3) background
 * - Large project numbers as structural anchors
 * - Alternating left/right image-text pairs on desktop
 * - Single column on mobile
 * - Scroll-triggered reveal animations via IntersectionObserver
 */

import { useEffect, useRef } from 'react';

const PROJECTS = [
  {
    id: '01',
    title: 'Maison Paris',
    subtitle: 'Title Sequence',
    category: 'Brand Film',
    year: '2024',
    description:
      'A luxury fashion brand identity film featuring abstract silk ribbons and gold particle typography. The sequence captures the essence of Parisian elegance through fluid motion and cinematic depth.',
    tags: ['Motion Graphics', 'Brand Identity', 'VFX'],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663383282658/Azvuu6wBe6C358spTzjZRc/project1-M5DCvRGySMmNEWCWnK2RyY.webp',
    accent: '#2d6a4f',
  },
  {
    id: '02',
    title: 'Luminary Forest',
    subtitle: 'Visual Effects',
    category: 'Documentary',
    year: '2024',
    description:
      'Award-winning VFX work for a nature documentary series. Bioluminescent environments were crafted entirely in CG, blending seamlessly with practical photography to create otherworldly natural landscapes.',
    tags: ['VFX', 'CGI', 'Compositing'],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663383282658/Azvuu6wBe6C358spTzjZRc/project2-2wmS7RHtVzskUfB9evVTNx.webp',
    accent: '#1a6b9e',
  },
  {
    id: '03',
    title: 'Synaptiq',
    subtitle: 'Brand Identity',
    category: 'Tech Startup',
    year: '2023',
    description:
      'A complete motion identity system for a deep-tech startup. The geometric logo construction animation communicates precision and innovation, forming the backbone of all brand communications.',
    tags: ['Logo Animation', 'Motion Identity', '3D'],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663383282658/Azvuu6wBe6C358spTzjZRc/project3-MtqJyjZp5fxrXyJTjqVkWr.webp',
    accent: '#2d6a4f',
  },
  {
    id: '04',
    title: 'Chromatic Collision',
    subtitle: 'Art Installation',
    category: 'Experimental',
    year: '2023',
    description:
      'An immersive gallery installation exploring the moment of collision between opposing forces. High-speed fluid dynamics captured at macro scale, transformed into a meditative visual experience.',
    tags: ['Experimental', 'Installation', 'Photography'],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663383282658/Azvuu6wBe6C358spTzjZRc/project4-VdnrmWbZAtwfoarp7ZpP5k.webp',
    accent: '#8b1a1a',
  },
  {
    id: '05',
    title: 'Horizon',
    subtitle: 'Main Title Design',
    category: 'Feature Film',
    year: '2023',
    description:
      'Opening title sequence for an epic feature film. Vast desert landscapes at golden hour, with volumetric light and dust particles creating a sense of mythic scale and timeless drama.',
    tags: ['Title Design', 'Cinematics', 'Color Grading'],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663383282658/Azvuu6wBe6C358spTzjZRc/project5-foAD274ZhmZtwiwb7phMQZ.webp',
    accent: '#9e6b1a',
  },
];

function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

function ProjectRow({ project, index }: { project: (typeof PROJECTS)[0]; index: number }) {
  const rowRef = useReveal(0.12);
  const isEven = index % 2 === 0;

  return (
    <div
      ref={rowRef}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
        gap: '4vw',
        alignItems: 'center',
        marginBottom: '7rem',
        opacity: 0,
        transform: 'translateY(55px)',
        transition: 'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Image */}
      <div
        style={{
          order: isEven ? 1 : 2,
          position: 'relative',
          borderRadius: '3px',
          overflow: 'hidden',
          aspectRatio: '16/10',
          boxShadow: '0 16px 48px rgba(28, 43, 45, 0.10)',
          cursor: 'pointer',
        }}
        className="project-card"
      >
        <div
          className="card-image"
          style={{ width: '100%', height: '100%', overflow: 'hidden' }}
        >
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </div>
        <div
          className="label-text"
          style={{
            position: 'absolute',
            top: '1.2rem',
            left: '1.2rem',
            background: 'rgba(250, 248, 243, 0.92)',
            color: '#1c2b2d',
            padding: '0.3rem 0.75rem',
            borderRadius: '2px',
            backdropFilter: 'blur(8px)',
          }}
        >
          {project.category}
        </div>
      </div>

      {/* Text */}
      <div
        style={{
          order: isEven ? 2 : 1,
          padding: '0 1vw',
        }}
      >
        {/* Ghost number */}
        <div
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(4.5rem, 9vw, 8rem)',
            fontWeight: 300,
            color: 'rgba(45, 106, 79, 0.1)',
            lineHeight: 1,
            marginBottom: '-0.4rem',
            userSelect: 'none',
          }}
        >
          {project.id}
        </div>

        <div className="label-text" style={{ color: project.accent, marginBottom: '0.6rem' }}>
          {project.subtitle} · {project.year}
        </div>

        <h2
          className="display-text"
          style={{
            fontSize: 'clamp(2rem, 3.2vw, 3rem)',
            color: '#1c2b2d',
            marginBottom: '1.1rem',
            lineHeight: 1.05,
          }}
        >
          {project.title}
        </h2>

        <div
          style={{
            height: '1px',
            background: 'rgba(45, 106, 79, 0.18)',
            marginBottom: '1.1rem',
          }}
        />

        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 300,
            fontSize: '0.98rem',
            lineHeight: 1.75,
            color: '#4a5c5e',
            marginBottom: '1.5rem',
            maxWidth: '44ch',
          }}
        >
          {project.description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.75rem' }}>
          {project.tags.map(tag => (
            <span
              key={tag}
              className="label-text"
              style={{
                padding: '0.28rem 0.7rem',
                border: '1px solid rgba(45, 106, 79, 0.22)',
                borderRadius: '2px',
                color: '#2d6a4f',
                background: 'rgba(45, 106, 79, 0.04)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.55rem',
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.7rem',
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#1c2b2d',
            background: 'none',
            border: 'none',
            padding: '0 0 2px',
            cursor: 'pointer',
            position: 'relative',
            borderBottom: '1px solid transparent',
            transition: 'border-color 0.3s, color 0.3s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.borderBottomColor = '#2d6a4f';
            (e.currentTarget as HTMLElement).style.color = '#2d6a4f';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.borderBottomColor = 'transparent';
            (e.currentTarget as HTMLElement).style.color = '#1c2b2d';
          }}
        >
          View Project
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <style>{`
        .project-card:hover .card-image img {
          transform: scale(1.06);
        }
      `}</style>
    </div>
  );
}

export default function ProjectsSection() {
  const headerRef = useReveal(0.25);

  return (
    <section
      id="projects"
      style={{
        background: '#faf8f3',
        position: 'relative',
        zIndex: 20,
        paddingTop: '7rem',
        paddingBottom: '4rem',
      }}
    >
      {/* Left accent line */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '3px',
          background: 'linear-gradient(to bottom, #2d6a4f 0%, rgba(45,106,79,0.08) 100%)',
        }}
      />

      <div className="container">
        {/* Section header */}
        <div
          ref={headerRef}
          style={{
            marginBottom: '5.5rem',
            opacity: 0,
            transform: 'translateY(40px)',
            transition: 'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="label-text" style={{ color: '#2d6a4f', marginBottom: '0.9rem' }}>
            Selected Work
          </div>
          <h2
            className="display-text"
            style={{
              fontSize: 'clamp(3rem, 5.5vw, 5rem)',
              color: '#1c2b2d',
              lineHeight: 1.0,
            }}
          >
            Projects &amp;{' '}
            <span style={{ fontStyle: 'italic' }}>Craft</span>
          </h2>
          <div
            style={{
              width: '3.5rem',
              height: '1px',
              background: '#2d6a4f',
              marginTop: '1.25rem',
            }}
          />
        </div>

        {PROJECTS.map((project, i) => (
          <ProjectRow key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
