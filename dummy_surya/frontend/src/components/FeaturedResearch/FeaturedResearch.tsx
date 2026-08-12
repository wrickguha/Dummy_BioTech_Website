import { useInView } from 'react-intersection-observer';

export default function FeaturedResearch() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      id="featured-research"
      aria-label="Featured research project"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
        background: '#07111F',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background scientific texture */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(ellipse at 60% 50%, rgba(32,184,166,0.05) 0%, transparent 55%), 
                           radial-gradient(ellipse at 20% 80%, rgba(77,141,255,0.04) 0%, transparent 50%)`,
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        {/* Section label */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(12px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
            marginBottom: 'clamp(2.5rem, 4vw, 4rem)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{ width: 32, height: 1, background: '#20B8A6' }} />
            <p className="section-label">Featured Research</p>
          </div>
          <h2
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#F7F5F0',
              maxWidth: 700,
            }}
          >
            Deciphering Cellular Heterogeneity<br />
            in Unstable Atherosclerotic{' '}
            <span style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.55)' }}>Plaques</span>
          </h2>
        </div>

        {/* Main content card */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(24px)',
            transition: 'opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s',
          }}
        >
          {/* Left — project details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {/* Research objective */}
            <div>
              <p className="section-label" style={{ color: 'rgba(203,213,225,0.5)', marginBottom: 10 }}>Research Objective</p>
              <p style={{ fontFamily: 'Inter', fontSize: '0.95rem', color: 'rgba(203,213,225,0.8)', lineHeight: 1.8 }}>
                To investigate cellular heterogeneity within unstable atherosclerotic plaques using advanced single-cell and molecular biology approaches — with the aim of identifying key cellular populations and molecular signatures contributing to plaque instability and cardiovascular events.
              </p>
            </div>

            {/* Scientific significance */}
            <div>
              <p className="section-label" style={{ color: 'rgba(203,213,225,0.5)', marginBottom: 10 }}>Scientific Significance</p>
              <p style={{ fontFamily: 'Inter', fontSize: '0.9rem', color: 'rgba(203,213,225,0.7)', lineHeight: 1.75 }}>
                Atherosclerosis-related cardiovascular events remain a leading cause of mortality. Understanding the cellular diversity within unstable plaques is critical to advancing our knowledge of disease progression and identifying potential therapeutic targets.
              </p>
            </div>

            {/* Methodology */}
            <div>
              <p className="section-label" style={{ color: 'rgba(203,213,225,0.5)', marginBottom: 10 }}>Methodology</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  'Single-cell analysis',
                  'Molecular profiling techniques',
                  'Advanced omics approaches',
                  'Translational research framework',
                ].map((m) => (
                  <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#20B8A6', flexShrink: 0 }} />
                    <p style={{ fontFamily: 'Inter', fontSize: '0.85rem', color: 'rgba(203,213,225,0.65)' }}>{m}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — project metadata */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {/* ICMR funding banner */}
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(32,184,166,0.12) 0%, rgba(77,141,255,0.08) 100%)',
                border: '1px solid rgba(32,184,166,0.25)',
                borderRadius: 4,
                padding: 24,
                marginBottom: 24,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: 'rgba(32,184,166,0.15)',
                    border: '1px solid rgba(32,184,166,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 1L10.163 5.382L15 6.118L11.5 9.528L12.326 14.346L8 12.07L3.674 14.346L4.5 9.528L1 6.118L5.837 5.382L8 1Z" stroke="#20B8A6" strokeWidth="1" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.18em', color: '#20B8A6', textTransform: 'uppercase' }}>
                    Government Funded
                  </p>
                  <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.1rem', color: '#F7F5F0' }}>
                    ICMR Research Project
                  </p>
                </div>
              </div>
              <p style={{ fontFamily: 'Inter', fontSize: '0.8rem', color: 'rgba(203,213,225,0.65)', lineHeight: 1.6 }}>
                Indian Council of Medical Research (ICMR) — India's apex body for biomedical research under the Ministry of Health and Family Welfare.
              </p>
            </div>

            {/* Metadata items */}
            {[
              { label: 'Principal Investigator', value: 'Dr. Surya Ramachandran' },
              { label: 'Funding Agency', value: 'Indian Council of Medical Research (ICMR)' },
              { label: 'Project Duration', value: '2025 – 2028  (3 years)' },
              { label: 'Institution', value: 'Gujarat Biotechnology University, Gandhinagar' },
              { label: 'Status', value: 'Active / Ongoing' },
              { label: 'Collaborators', value: '[PLACEHOLDER — Add verified collaborator information]' },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1.4fr',
                  gap: 16,
                  padding: '14px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <p style={{ fontFamily: 'Inter', fontSize: '0.72rem', letterSpacing: '0.08em', color: 'rgba(203,213,225,0.4)', textTransform: 'uppercase' }}>
                  {item.label}
                </p>
                <p style={{ fontFamily: 'Inter', fontSize: '0.85rem', color: item.value.startsWith('[') ? 'rgba(203,213,225,0.3)' : 'rgba(203,213,225,0.8)', fontStyle: item.value.startsWith('[') ? 'italic' : 'normal' }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
