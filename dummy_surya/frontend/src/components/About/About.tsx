import { useInView } from 'react-intersection-observer';

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      id="about"
      aria-label="About Dr. Surya Ramachandran"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'rgba(16,42,67,0.25)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
            gap: 'clamp(3rem, 6vw, 5rem)',
            alignItems: 'center',
          }}
        >
          {/* Left — portrait */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(-24px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            <div
              style={{
                position: 'relative',
                aspectRatio: '3 / 4',
                maxWidth: 420,
                borderRadius: 4,
                overflow: 'hidden',
                background: 'linear-gradient(160deg, rgba(16,42,67,0.8) 0%, rgba(7,17,31,0.9) 100%)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {/* Replace with actual portrait */}
              <img
                src="/portrait-about.jpg"
                alt="Dr. Surya Ramachandran"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  display: 'none',
                }}
                onLoad={(e) => ((e.target as HTMLImageElement).style.display = 'block')}
              />

              {/* Fallback graphic */}
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg viewBox="0 0 200 260" fill="none" width="55%" opacity={0.1}>
                  <ellipse cx="100" cy="70" rx="50" ry="56" stroke="#F7F5F0" strokeWidth="1" />
                  <path d="M30 260 C30 180 170 180 170 260" stroke="#F7F5F0" strokeWidth="1" />
                </svg>
              </div>

              {/* Grain overlay for texture */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")`,
                  opacity: 0.6,
                  mixBlendMode: 'overlay',
                  pointerEvents: 'none',
                }}
              />

              {/* Bottom caption */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(to top, rgba(7,17,31,0.9) 0%, transparent 100%)',
                  padding: '28px 20px 18px',
                }}
              >
                <p style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#20B8A6' }}>
                  Gujarat Biotechnology University
                </p>
              </div>
            </div>
          </div>

          {/* Right — biography */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(24px)',
              transition: 'opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s',
            }}
          >
            <p className="section-label" style={{ marginBottom: 20 }}>About</p>

            {/* Identity statement */}
            <div style={{ marginBottom: 28 }}>
              {['Scientist.', 'Educator.', 'Researcher.'].map((word, i) => (
                <div
                  key={word}
                  style={{
                    display: 'inline-block',
                    marginRight: 8,
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateY(10px)',
                    transition: `opacity 0.5s ease ${0.3 + i * 0.1}s, transform 0.5s ease ${0.3 + i * 0.1}s`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'DM Serif Display, serif',
                      fontSize: 'clamp(1.5rem, 3vw, 2.4rem)',
                      color: i === 0 ? '#F7F5F0' : i === 1 ? 'rgba(247,245,240,0.6)' : 'rgba(247,245,240,0.3)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {word}
                  </span>
                </div>
              ))}
            </div>

            {/* Biography paragraphs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p className="body-text">
                Dr. Surya Ramachandran is an Associate Professor of Medical Biotechnology at Gujarat Biotechnology University, Gandhinagar — one of India's specialised public universities dedicated to biotechnology education and research.
              </p>
              <p className="body-text">
                Her research investigates the molecular and cellular mechanisms underlying inflammatory macrovascular disease, type 2 diabetes-related pathogenesis, and their intersections with cardiovascular disease. She applies advanced molecular biology and omics approaches to decipher disease mechanisms at the cellular level.
              </p>
              <p className="body-text">
                As Principal Investigator of an ongoing ICMR-funded project, she is currently leading research into cellular heterogeneity in unstable atherosclerotic plaques — work that sits at the intersection of fundamental science and clinical relevance.
              </p>
              <p className="body-text">
                Beyond research, Dr. Ramachandran is deeply committed to science education and the mentorship of the next generation of biotechnology researchers. Her recognition as one of the{' '}
                <em>50 Women in Education Leaders</em> by the World Education Congress in 2025 reflects the breadth of her contribution to both science and academic leadership.
              </p>
            </div>

            {/* Research philosophy */}
            <div
              style={{
                marginTop: 32,
                paddingLeft: 20,
                borderLeft: '2px solid rgba(32,184,166,0.3)',
              }}
            >
              <p
                style={{
                  fontFamily: 'Cormorant Garamond, Georgia, serif',
                  fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
                  fontStyle: 'italic',
                  color: 'rgba(247,245,240,0.7)',
                  lineHeight: 1.65,
                  letterSpacing: '0.01em',
                }}
              >
                "Science becomes meaningful when discovery moves beyond the laboratory and contributes to a deeper understanding of human health."
              </p>
              <p style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(203,213,225,0.35)', marginTop: 10 }}>
                Research Philosophy — Website Copy
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
