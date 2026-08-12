import { useInView } from 'react-intersection-observer';

const TEACHING_AREAS = [
  { title: 'Medical Biotechnology', level: 'Undergraduate & Postgraduate', description: '[PLACEHOLDER — Add verified course details]' },
  { title: 'Molecular Biology', level: 'Postgraduate', description: '[PLACEHOLDER — Add verified course details]' },
  { title: 'Research Methodology', level: '[PLACEHOLDER]', description: '[PLACEHOLDER — Add verified course details]' },
  { title: '[PLACEHOLDER — Add verified course]', level: '[Level]', description: '[PLACEHOLDER]' },
];

const MENTORSHIP = [
  { label: 'PhD Research Supervision', description: '[PLACEHOLDER — Add details of PhD students supervised or co-supervised]' },
  { label: 'Masters Dissertation Guidance', description: '[PLACEHOLDER — Add details of Masters students mentored]' },
  { label: 'Research Internships', description: '[PLACEHOLDER — Add details of student research programmes]' },
  { label: 'Scientific Workshops & Talks', description: '[PLACEHOLDER — Add details of workshops, seminars or public lectures delivered]' },
];

export default function Teaching() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="teaching"
      aria-label="Teaching and mentorship"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
        background: '#07111F',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            marginBottom: 'clamp(3rem, 5vw, 5rem)',
            alignItems: 'end',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <div>
            <p className="section-label" style={{ marginBottom: 16 }}>Academic Role</p>
            <h2
              style={{
                fontFamily: 'DM Serif Display, serif',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: '#F7F5F0',
              }}
            >
              Teaching &{' '}
              <span style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.55)' }}>Mentorship</span>
            </h2>
          </div>
          <p style={{ fontFamily: 'Inter', fontSize: '0.85rem', color: 'rgba(203,213,225,0.5)', lineHeight: 1.7 }}>
            Education and mentorship are central to the academic mission — shaping future scientists and contributing to the growth of the biotechnology research community.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 500px), 1fr))',
            gap: 'clamp(2rem, 4vw, 4rem)',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.7s ease 0.15s',
          }}
        >
          {/* Teaching */}
          <div>
            <p style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#4D8DFF', marginBottom: 20 }}>
              Courses Taught
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {TEACHING_AREAS.map((course, i) => (
                <div
                  key={i}
                  style={{
                    padding: '16px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gap: 16,
                    alignItems: 'start',
                  }}
                >
                  <div>
                    <h3 style={{ fontFamily: 'Inter', fontSize: '0.9rem', fontWeight: 500, color: course.title.startsWith('[') ? 'rgba(203,213,225,0.3)' : '#F7F5F0', marginBottom: 3, fontStyle: course.title.startsWith('[') ? 'italic' : 'normal' }}>
                      {course.title}
                    </h3>
                    <p style={{ fontFamily: 'Inter', fontSize: '0.75rem', color: course.description.startsWith('[') ? 'rgba(203,213,225,0.25)' : 'rgba(203,213,225,0.5)', fontStyle: 'italic' }}>
                      {course.description}
                    </p>
                  </div>
                  <span style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.08em', color: '#4D8DFF', opacity: 0.7, whiteSpace: 'nowrap', paddingTop: 3 }}>
                    {course.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mentorship */}
          <div>
            <p style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#20B8A6', marginBottom: 20 }}>
              Research Mentorship
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {MENTORSHIP.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 16,
                    alignItems: 'flex-start',
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: 'rgba(32,184,166,0.4)',
                      border: '1px solid #20B8A6',
                      flexShrink: 0,
                      marginTop: 7,
                    }}
                  />
                  <div>
                    <h3 style={{ fontFamily: 'Inter', fontSize: '0.9rem', fontWeight: 500, color: '#F7F5F0', marginBottom: 4 }}>
                      {item.label}
                    </h3>
                    <p style={{ fontFamily: 'Inter', fontSize: '0.8rem', color: 'rgba(203,213,225,0.4)', fontStyle: 'italic', lineHeight: 1.6 }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
