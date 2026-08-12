import { useInView } from 'react-intersection-observer';

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      id="contact"
      aria-label="Contact"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'rgba(16,42,67,0.25)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      {/* Background */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 100%, rgba(32,184,166,0.05) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 680, margin: '0 auto', position: 'relative' }}>
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <p className="section-label" style={{ marginBottom: 24, display: 'block' }}>Get in Touch</p>

          <h2
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              color: '#F7F5F0',
              marginBottom: 20,
            }}
          >
            Let's{' '}
            <span style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.55)' }}>Connect</span>
          </h2>

          <p
            style={{
              fontFamily: 'Inter',
              fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
              color: 'rgba(203,213,225,0.6)',
              lineHeight: 1.75,
              marginBottom: 40,
            }}
          >
            For academic collaborations, research discussions<br />
            and professional enquiries.
          </p>

          {/* Email CTA */}
          <a
            href="mailto:surya.ramachandran@gbu.edu.in"
            data-cursor="explore"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: 'Inter',
              fontSize: '0.85rem',
              fontWeight: 500,
              letterSpacing: '0.08em',
              color: '#07111F',
              background: '#20B8A6',
              padding: '16px 32px',
              borderRadius: 2,
              textDecoration: 'none',
              transition: 'all 0.25s ease',
              marginBottom: 20,
            }}
            className="hover:bg-opacity-90 group"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="1" y="3" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M1 5l7 5 7-5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            Send an Email
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ transition: 'transform 0.2s ease' }} className="group-hover:translate-x-0.5" aria-hidden="true">
              <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <div style={{ display: 'block', marginBottom: 8 }}>
            <p style={{ fontFamily: 'Inter', fontSize: '0.85rem', color: 'rgba(203,213,225,0.5)' }}>
              surya.ramachandran@gbu.edu.in
            </p>
          </div>

          {/* Divider */}
          <div style={{ width: 48, height: 1, background: 'rgba(255,255,255,0.1)', margin: '32px auto' }} />

          {/* Affiliation */}
          <div>
            <p style={{ fontFamily: 'Inter', fontSize: '0.78rem', color: 'rgba(203,213,225,0.4)', marginBottom: 4 }}>
              Department of Medical Biotechnology
            </p>
            <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.05rem', color: 'rgba(247,245,240,0.7)', marginBottom: 4 }}>
              Gujarat Biotechnology University
            </p>
            <p style={{ fontFamily: 'Inter', fontSize: '0.78rem', color: 'rgba(203,213,225,0.4)' }}>
              Gandhinagar, Gujarat, India
            </p>
          </div>

          {/* Profile links */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 16, marginTop: 32 }}>
            {[
              { label: 'ORCID', href: 'https://orcid.org/0000-0003-0019-6624' },
              { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=PLACEHOLDER' },
              { label: 'Vidwan', href: 'https://vidwan.inflibnet.ac.in/profile/PLACEHOLDER' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="view"
                style={{
                  fontFamily: 'Inter',
                  fontSize: '0.72rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'rgba(203,213,225,0.4)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  transition: 'color 0.2s ease',
                }}
                className="hover:text-teal"
              >
                {link.label}
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M2 8L8 2M8 2H5M8 2v3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
