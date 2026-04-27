/**
 * GrassTransition — Smooth wave curtain between hero grass and content
 * Design: Luminous Naturalism × Storybook
 * - Organic SVG wave edge rises from bottom as user scrolls
 * - Reveals the warm cream portfolio section beneath
 */

interface GrassTransitionProps {
  scrollProgress: number;
}

export default function GrassTransition({ scrollProgress }: GrassTransitionProps) {
  const rawY = 1 - Math.min(1, scrollProgress / 0.45);
  const curtainTranslate = rawY * 105;

  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 15,
        pointerEvents: 'none',
        height: '115vh',
        transform: `translateY(${curtainTranslate}%)`,
        willChange: 'transform',
      }}
    >
      {/* Wavy top edge — matches cream background */}
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        style={{ width: '100%', height: 100, display: 'block', marginBottom: -2 }}
        aria-hidden="true"
      >
        <path
          d="M0,50 
             C90,85 180,15 270,50 
             C360,85 450,15 540,50 
             C630,85 720,15 810,50 
             C900,85 990,15 1080,50 
             C1170,85 1260,15 1350,50 
             C1395,67 1420,58 1440,50
             L1440,100 L0,100 Z"
          fill="#faf8f3"
        />
      </svg>
      <div style={{ background: '#faf8f3', height: '100%' }} />
    </div>
  );
}
