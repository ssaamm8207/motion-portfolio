/**
 * CustomCursor — Elegant nature-inspired cursor
 * Design: Luminous Naturalism
 * - Outer ring follows with spring lag
 * - Inner dot snaps to position
 * - Expands on hover over interactive elements
 */

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const ringPosRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const handleHoverIn = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"], .project-card')) {
        setIsHovering(true);
      }
    };
    const handleHoverOut = () => setIsHovering(false);

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseover', handleHoverIn);
    document.addEventListener('mouseout', handleHoverOut);

    const animate = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot && ring) {
        // Dot snaps instantly
        dot.style.transform = `translate(${posRef.current.x - 4}px, ${posRef.current.y - 4}px)`;

        // Ring follows with spring lag
        ringPosRef.current.x += (posRef.current.x - ringPosRef.current.x) * 0.12;
        ringPosRef.current.y += (posRef.current.y - ringPosRef.current.y) * 0.12;
        const size = isHovering ? 48 : 28;
        ring.style.transform = `translate(${ringPosRef.current.x - size / 2}px, ${ringPosRef.current.y - size / 2}px)`;
        ring.style.width = `${size}px`;
        ring.style.height = `${size}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleHoverIn);
      document.removeEventListener('mouseout', handleHoverOut);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isHovering, isVisible]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null; // No custom cursor on touch devices
  }

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="custom-cursor"
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#2d6a4f',
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.3s',
          top: 0,
          left: 0,
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="custom-cursor"
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          border: '1.5px solid rgba(45, 106, 79, 0.7)',
          background: 'transparent',
          opacity: isVisible ? 1 : 0,
          top: 0,
          left: 0,
          transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s',
        }}
      />
    </>
  );
}
