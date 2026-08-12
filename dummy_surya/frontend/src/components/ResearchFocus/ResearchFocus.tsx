import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { researchAreas } from '../../data/research';

export default function ResearchFocus() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="research-focus"
      aria-label="Research focus areas"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
        background: '#07111F',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '40%',
          height: '100%',
          background: 'radial-gradient(ellipse at 80% 30%, rgba(32,184,166,0.04) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        {/* Section header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            alignItems: 'end',
            marginBottom: 'clamp(3rem, 5vw, 5rem)',
            gap: '2rem',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <div>
            <p className="section-label" style={{ marginBottom: 16 }}>Scientific Research</p>
            <h2
              style={{
                fontFamily: 'DM Serif Display, serif',
                fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: '#F7F5F0',
              }}
            >
              Research<br />
              <span style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.55)' }}>Focus</span>
            </h2>
          </div>
          <p
            style={{
              fontFamily: 'Inter',
              fontSize: '0.85rem',
              color: 'rgba(203,213,225,0.55)',
              maxWidth: 240,
              lineHeight: 1.7,
              textAlign: 'right',
            }}
          >
            Six interconnected research areas driving scientific discovery
          </p>
        </div>

        {/* Research items */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 560px), 1fr))',
            gap: 0,
          }}
        >
          {researchAreas.map((area, i) => {
            const isHovered = hoveredId === area.id;
            return (
              <div
                key={area.id}
                onMouseEnter={() => setHoveredId(area.id)}
                onMouseLeave={() => setHoveredId(null)}
                data-cursor="explore"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 24,
                  padding: 'clamp(1.5rem, 2.5vw, 2rem)',
                  borderTop: '1px solid rgba(255,255,255,0.07)',
                  borderRight: i % 2 === 0 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                  cursor: 'default',
                  background: isHovered ? 'rgba(32,184,166,0.04)' : 'transparent',
                  transition: 'background 0.3s ease',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(24px)',
                  transitionDelay: `${i * 0.08}s`,
                  transitionProperty: 'opacity, transform, background',
                  transitionDuration: '0.6s, 0.6s, 0.3s',
                  transitionTimingFunction: 'ease',
                }}
              >
                {/* Number */}
                <span
                  style={{
                    fontFamily: 'DM Serif Display, serif',
                    fontSize: '3.5rem',
                    lineHeight: 1,
                    color: isHovered ? 'rgba(32,184,166,0.3)' : 'rgba(247,245,240,0.08)',
                    transition: 'color 0.3s ease',
                    flexShrink: 0,
                    userSelect: 'none',
                  }}
                >
                  {area.number}
                </span>

                {/* Content */}
                <div style={{ flex: 1, paddingTop: 4 }}>
                  <p style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.18em', color: '#20B8A6', textTransform: 'uppercase', marginBottom: 8 }}>
                    {area.subtitle}
                  </p>
                  <h3
                    style={{
                      fontFamily: 'DM Serif Display, serif',
                      fontSize: 'clamp(1.25rem, 2vw, 1.6rem)',
                      color: '#F7F5F0',
                      lineHeight: 1.2,
                      marginBottom: 12,
                    }}
                  >
                    {area.title}
                  </h3>
                  <p style={{ fontFamily: 'Inter', fontSize: '0.85rem', color: 'rgba(203,213,225,0.65)', lineHeight: 1.7 }}>
                    {area.description}
                  </p>

                  {/* Keywords */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14 }}>
                    {area.keywords.map((kw) => (
                      <span
                        key={kw}
                        style={{
                          fontFamily: 'Inter',
                          fontSize: '0.65rem',
                          letterSpacing: '0.06em',
                          color: 'rgba(203,213,225,0.45)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: 2,
                          padding: '3px 8px',
                        }}
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow */}
                <div
                  style={{
                    marginTop: 4,
                    color: isHovered ? '#20B8A6' : 'rgba(247,245,240,0.2)',
                    transition: 'color 0.3s ease, transform 0.3s ease',
                    transform: isHovered ? 'translateX(3px)' : 'none',
                    flexShrink: 0,
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
