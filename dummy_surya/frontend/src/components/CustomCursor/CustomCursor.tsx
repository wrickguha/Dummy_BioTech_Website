import { useEffect, useRef, useState } from 'react';

type CursorState = 'default' | 'hover' | 'explore' | 'view';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [cursorState, setCursorState] = useState<CursorState>('default');
  const [isVisible, setIsVisible] = useState(false);

  const pos = useRef({ x: -100, y: -100 });
  const smoothPos = useRef({ x: -100, y: -100 });
  const rafId = useRef<number>(0);

  // Only render on desktop
  const isTouchDevice =
    typeof window !== 'undefined' &&
    (window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (isTouchDevice) return;

    const onMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);

    const onElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const closest = target.closest('a, button, [data-cursor]');
      if (closest) {
        const label = (closest as HTMLElement).dataset.cursor;
        setCursorState(label === 'explore' ? 'explore' : label === 'view' ? 'view' : 'hover');
      } else {
        setCursorState('default');
      }
    };

    // Smooth animation loop
    const animate = () => {
      const ease = 0.12;
      smoothPos.current.x += (pos.current.x - smoothPos.current.x) * ease;
      smoothPos.current.y += (pos.current.y - smoothPos.current.y) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${smoothPos.current.x}px, ${smoothPos.current.y}px) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onElementHover);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onElementHover);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, [isTouchDevice, isVisible]);

  if (isTouchDevice) return null;

  const isExpanded = cursorState === 'hover' || cursorState === 'explore' || cursorState === 'view';
  const hasLabel = cursorState === 'explore' || cursorState === 'view';

  return (
    <>
      {/* Main cursor ring */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 9999,
          pointerEvents: 'none',
          width: isExpanded ? (hasLabel ? 80 : 48) : 32,
          height: isExpanded ? (hasLabel ? 80 : 48) : 32,
          border: `1px solid rgba(32,184,166,${isExpanded ? 0.9 : 0.6})`,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: isVisible ? 1 : 0,
          transition: 'width 0.3s ease, height 0.3s ease, opacity 0.3s ease, border-color 0.3s ease',
          backgroundColor: hasLabel ? 'rgba(32,184,166,0.12)' : 'transparent',
          backdropFilter: hasLabel ? 'blur(4px)' : 'none',
        }}
      >
        {hasLabel && (
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '9px',
              fontWeight: 500,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#20B8A6',
              userSelect: 'none',
            }}
          >
            {cursorState === 'explore' ? 'EXPLORE' : 'VIEW'}
          </span>
        )}
      </div>

      {/* Precise dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 10000,
          pointerEvents: 'none',
          width: 4,
          height: 4,
          borderRadius: '50%',
          backgroundColor: '#20B8A6',
          opacity: isVisible ? (isExpanded ? 0 : 1) : 0,
          transition: 'opacity 0.2s ease',
        }}
      />
    </>
  );
}
