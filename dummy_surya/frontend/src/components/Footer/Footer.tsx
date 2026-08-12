import { useRef, useEffect } from 'react';

function FooterParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    resize();

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.08,
      r: Math.random() * 1.2 + 0.4,
      alpha: Math.random() * 0.25 + 0.05,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W(), H());
      particles.forEach((p) => {
        p.x = (p.x + p.vx + W()) % W();
        p.y = (p.y + p.vy + H()) % H();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(32,184,166,${p.alpha})`;
        ctx.fill();
      });
      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => { cancelAnimationFrame(animRef.current); ro.disconnect(); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.6 }}
    />
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const NAV = [
    { label: 'Research', href: '#research-focus' },
    { label: 'Publications', href: '#publications' },
    { label: 'Academic Journey', href: '#journey' },
    { label: 'Awards', href: '#awards' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      role="contentinfo"
      style={{
        position: 'relative',
        background: '#07111F',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: 'clamp(3rem, 5vw, 4.5rem) clamp(1.5rem, 5vw, 4rem)',
        overflow: 'hidden',
      }}
    >
      <FooterParticles />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Top row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '3rem',
            marginBottom: 48,
            paddingBottom: 48,
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Identity */}
          <div>
            <p
              style={{
                fontFamily: 'Inter',
                fontSize: '0.65rem',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#F7F5F0',
                marginBottom: 12,
              }}
            >
              DR. SURYA RAMACHANDRAN
            </p>
            <p style={{ fontFamily: 'Inter', fontSize: '0.8rem', color: 'rgba(203,213,225,0.45)', lineHeight: 1.7 }}>
              Associate Professor<br />
              Medical Biotechnology<br />
              Gujarat Biotechnology University
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <p style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(203,213,225,0.3)', marginBottom: 14 }}>
              Navigate
            </p>
            <ul role="list" style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    style={{
                      fontFamily: 'Inter',
                      fontSize: '0.82rem',
                      color: 'rgba(203,213,225,0.5)',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    className="hover:text-teal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Academic links */}
          <div>
            <p style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(203,213,225,0.3)', marginBottom: 14 }}>
              Academic Profiles
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'ORCID: 0000-0003-0019-6624', href: 'https://orcid.org/0000-0003-0019-6624' },
                { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=PLACEHOLDER' },
                { label: 'Vidwan Profile', href: 'https://vidwan.inflibnet.ac.in/profile/PLACEHOLDER' },
                { label: 'GBU Faculty Profile', href: 'https://gbu.edu.in/faculty/PLACEHOLDER' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: 'Inter',
                    fontSize: '0.8rem',
                    color: 'rgba(203,213,225,0.45)',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    transition: 'color 0.2s ease',
                  }}
                  className="hover:text-teal"
                >
                  {link.label}
                  <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
                    <path d="M1.5 7.5L7.5 1.5M7.5 1.5H4.5M7.5 1.5v3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontFamily: 'Inter', fontSize: '0.72rem', color: 'rgba(203,213,225,0.3)' }}>
            © {year} Dr. Surya Ramachandran. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#20B8A6', opacity: 0.7 }} />
            <p style={{ fontFamily: 'Inter', fontSize: '0.7rem', color: 'rgba(203,213,225,0.3)' }}>
              Gujarat Biotechnology University · Gandhinagar, Gujarat
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
