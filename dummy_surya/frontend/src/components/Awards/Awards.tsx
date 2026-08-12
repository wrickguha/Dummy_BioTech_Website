import { useInView } from 'react-intersection-observer';
import { awards } from '../../data/awards';

export default function Awards() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      id="awards"
      aria-label="Awards and recognition"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'rgba(16,42,67,0.3)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative light effect */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60%',
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(247,245,240,0.08), transparent)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '40%',
          height: '50%',
          background: 'radial-gradient(ellipse at 50% 0%, rgba(247,245,240,0.02) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        {/* Section header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: 'clamp(3rem, 5vw, 4.5rem)',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <p className="section-label" style={{ marginBottom: 16 }}>Recognition</p>
          <h2
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#F7F5F0',
            }}
          >
            Awards &{' '}
            <span style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.55)' }}>Honours</span>
          </h2>
        </div>

        {/* Featured award */}
        {awards.map((award, i) => (
          <div
            key={award.id}
            style={{
              maxWidth: 760,
              margin: '0 auto',
              background: 'linear-gradient(135deg, rgba(247,245,240,0.04) 0%, rgba(16,42,67,0.6) 100%)',
              border: '1px solid rgba(247,245,240,0.1)',
              borderRadius: 4,
              padding: 'clamp(2rem, 4vw, 3.5rem)',
              position: 'relative',
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(24px)',
              transition: `opacity 0.7s ease ${0.15 + i * 0.12}s, transform 0.7s ease ${0.15 + i * 0.12}s`,
            }}
          >
            {/* Award badge */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(247,245,240,0.1) 0%, rgba(247,245,240,0.04) 100%)',
                  border: '1px solid rgba(247,245,240,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <path d="M14 2L17.09 9.26L25 10.27L19.5 15.64L20.91 23.5L14 19.77L7.09 23.5L8.5 15.64L3 10.27L10.91 9.26L14 2Z" stroke="rgba(247,245,240,0.6)" strokeWidth="1.2" strokeLinejoin="round" />
                  <path d="M14 2L17.09 9.26L25 10.27L19.5 15.64L20.91 23.5L14 19.77L7.09 23.5L8.5 15.64L3 10.27L10.91 9.26L14 2Z" fill="rgba(247,245,240,0.06)" />
                </svg>
              </div>
            </div>

            {/* Award details */}
            <div style={{ textAlign: 'center' }}>
              <p
                style={{
                  fontFamily: 'Inter',
                  fontSize: '0.65rem',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'rgba(203,213,225,0.5)',
                  marginBottom: 12,
                }}
              >
                {award.year} · {award.location}
              </p>

              <h3
                style={{
                  fontFamily: 'DM Serif Display, serif',
                  fontSize: 'clamp(1.4rem, 2.8vw, 2.2rem)',
                  lineHeight: 1.2,
                  color: '#F7F5F0',
                  marginBottom: 10,
                  letterSpacing: '-0.01em',
                }}
              >
                {award.title}
              </h3>

              <p
                style={{
                  fontFamily: 'Inter',
                  fontSize: '0.85rem',
                  color: '#20B8A6',
                  letterSpacing: '0.06em',
                  marginBottom: 20,
                }}
              >
                {award.organization}
              </p>

              <div style={{ width: 48, height: 1, background: 'rgba(255,255,255,0.1)', margin: '0 auto 20px' }} />

              <p style={{ fontFamily: 'Inter', fontSize: '0.88rem', color: 'rgba(203,213,225,0.65)', lineHeight: 1.75, maxWidth: 560, margin: '0 auto' }}>
                {award.description}
              </p>
            </div>
          </div>
        ))}

        {/* Placeholder note */}
        <p
          style={{
            textAlign: 'center',
            fontFamily: 'Inter',
            fontSize: '0.72rem',
            color: 'rgba(203,213,225,0.3)',
            marginTop: 28,
            fontStyle: 'italic',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.6s ease 0.5s',
          }}
        >
          Additional awards and recognitions will be added as verified information becomes available.
        </p>
      </div>
    </section>
  );
}
