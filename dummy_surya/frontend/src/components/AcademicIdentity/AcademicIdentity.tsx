import { useInView } from 'react-intersection-observer';
import { academicProfiles } from '../../data/awards';

function OrcidIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="8.5" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="9" cy="5" r="1.5" fill="currentColor" />
      <rect x="7.5" y="7.5" width="3" height="7" rx="1.5" fill="currentColor" />
    </svg>
  );
}

function ScholarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M9 3L16 7L9 11L2 7L9 3Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
      <path d="M5 9v4c0 1.1 1.8 2 4 2s4-.9 4-2V9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="16" y1="7" x2="16" y2="12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function UniversityIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2 14h14M4 14V8M14 14V8M9 3l7 5H2l7-5Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="7" y="10" width="4" height="4" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

function getIcon(iconName: string) {
  switch (iconName) {
    case 'orcid': return <OrcidIcon />;
    case 'scholar': return <ScholarIcon />;
    case 'university': return <UniversityIcon />;
    default: return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1" />
        <path d="M9 6v6M6 9h6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
    );
  }
}

export default function AcademicIdentity() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      id="academic-identity"
      aria-label="Academic identity and profiles"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 7vw, 6rem) clamp(1.5rem, 5vw, 4rem)',
        background: '#07111F',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            marginBottom: 'clamp(2.5rem, 4vw, 4rem)',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <p className="section-label" style={{ marginBottom: 16 }}>Academic Identity</p>
          <h2
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#F7F5F0',
            }}
          >
            Research Profiles &{' '}
            <span style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.55)' }}>Networks</span>
          </h2>
        </div>

        {/* Profile cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: 1,
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 4,
            overflow: 'hidden',
          }}
        >
          {academicProfiles.map((profile, i) => (
            <a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              aria-label={`${profile.platform} — opens in new tab`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                padding: 'clamp(1.5rem, 2.5vw, 2rem)',
                background: 'rgba(16,42,67,0.3)',
                borderRight: '1px solid rgba(255,255,255,0.07)',
                textDecoration: 'none',
                transition: 'background 0.25s ease',
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transitionDelay: `${i * 0.08}s`,
                transitionProperty: 'opacity, transform, background',
                transitionDuration: '0.6s, 0.6s, 0.25s',
                transitionTimingFunction: 'ease',
              }}
              className="group hover:bg-teal hover:bg-opacity-5"
            >
              {/* Icon + platform */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 2,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(203,213,225,0.6)',
                    transition: 'color 0.2s ease, border-color 0.2s ease',
                    flexShrink: 0,
                  }}
                  className="group-hover:text-teal group-hover:border-teal group-hover:border-opacity-30"
                >
                  {getIcon(profile.icon)}
                </div>
                <span
                  style={{
                    fontFamily: 'Inter',
                    fontSize: '0.65rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(203,213,225,0.4)',
                    transition: 'color 0.2s ease',
                  }}
                  className="group-hover:text-teal"
                >
                  {profile.platform}
                </span>
              </div>

              {/* Label */}
              <div>
                <p
                  style={{
                    fontFamily: profile.platform === 'ORCID' ? 'Inter' : 'DM Serif Display, serif',
                    fontSize: profile.platform === 'ORCID' ? '0.85rem' : '1.05rem',
                    color: '#F7F5F0',
                    letterSpacing: profile.platform === 'ORCID' ? '0.04em' : '-0.01em',
                    fontWeight: profile.platform === 'ORCID' ? 400 : 400,
                    lineHeight: 1.3,
                  }}
                >
                  {profile.label}
                </p>
                {profile.identifier && profile.identifier !== profile.platform && (
                  <p style={{ fontFamily: 'Inter', fontSize: '0.68rem', color: 'rgba(203,213,225,0.35)', marginTop: 3 }}>
                    {profile.identifier}
                  </p>
                )}
              </div>

              {/* External link arrow */}
              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 5, color: 'rgba(203,213,225,0.25)', transition: 'color 0.2s ease' }} className="group-hover:text-teal">
                <span style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  View Profile
                </span>
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M2 9L9 2M9 2H5M9 2v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
