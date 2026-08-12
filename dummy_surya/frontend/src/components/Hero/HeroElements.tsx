import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Scientific particle field rendered on canvas
export default function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    type Particle = {
      x: number; y: number;
      vx: number; vy: number;
      r: number; alpha: number;
      pulsePhase: number;
    };

    const COUNT = prefersReducedMotion ? 0 : Math.min(60, Math.floor(W() * H() / 14000));
    const particles: Particle[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      r: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.4 + 0.1,
      pulsePhase: Math.random() * Math.PI * 2,
    }));

    const CONNECTION_DIST = 120;

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W(), H());
      t += 0.008;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W();
        if (p.x > W()) p.x = 0;
        if (p.y < 0) p.y = H();
        if (p.y > H()) p.y = 0;

        const pulse = Math.sin(t + p.pulsePhase) * 0.15 + 0.85;

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(32,184,166,${p.alpha * pulse})`;
        ctx.fill();

        // Draw connections
        particles.forEach((q) => {
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const fade = (1 - dist / CONNECTION_DIST) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(77,141,255,${fade})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}

const stagger = {
  container: {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
  },
  item: {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  },
};

export function HeroContent() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      variants={stagger.container}
      initial="hidden"
      animate="show"
      className="relative z-10 flex flex-col gap-6"
    >
      {/* Meta label */}
      <motion.div variants={stagger.item}>
        <p className="section-label" style={{ color: '#20B8A6' }}>
          ASSOCIATE PROFESSOR · MEDICAL BIOTECHNOLOGY
        </p>
      </motion.div>

      {/* Name */}
      <motion.div variants={stagger.item}>
        <h1
          className="editorial-heading"
          style={{
            fontSize: 'clamp(3rem, 7vw, 6.5rem)',
            color: '#F7F5F0',
            fontFamily: 'DM Serif Display, serif',
            lineHeight: 1.0,
            letterSpacing: '-0.02em',
          }}
        >
          Dr. Surya<br />
          <span style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.75)' }}>
            Ramachandran
          </span>
        </h1>
      </motion.div>

      {/* Tagline */}
      <motion.div variants={stagger.item}>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(0.9rem, 1.5vw, 1.125rem)',
            lineHeight: 1.75,
            color: 'rgba(203,213,225,0.85)',
            maxWidth: 420,
            fontWeight: 300,
          }}
        >
          Exploring the mechanisms behind disease,<br />
          translating biological insight into<br />
          meaningful scientific impact.
        </p>
      </motion.div>

      {/* CTA row */}
      <motion.div variants={stagger.item} className="flex flex-wrap gap-4 pt-2">
        <a
          href="#research-focus"
          onClick={(e) => { e.preventDefault(); document.querySelector('#research-focus')?.scrollIntoView({ behavior: 'smooth' }); }}
          data-cursor="explore"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.78rem',
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#07111F',
            background: '#20B8A6',
            padding: '14px 28px',
            borderRadius: 2,
            transition: 'all 0.25s ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
          className="hover:bg-opacity-90 group"
        >
          Explore Research
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ transition: 'transform 0.2s ease' }} className="group-hover:translate-x-0.5">
            <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a
          href="#publications"
          onClick={(e) => { e.preventDefault(); document.querySelector('#publications')?.scrollIntoView({ behavior: 'smooth' }); }}
          data-cursor="view"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.78rem',
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#F7F5F0',
            background: 'transparent',
            padding: '13px 28px',
            borderRadius: 2,
            border: '1px solid rgba(247,245,240,0.2)',
            transition: 'all 0.25s ease',
          }}
          className="hover:border-opacity-50 hover:bg-white hover:bg-opacity-5"
        >
          View Publications
        </a>
      </motion.div>

      {/* Affiliation */}
      <motion.div variants={stagger.item}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 8 }}>
          <div style={{ width: 28, height: 1, background: 'rgba(32,184,166,0.5)' }} />
          <p style={{ fontFamily: 'Inter', fontSize: '0.72rem', color: 'rgba(203,213,225,0.5)', letterSpacing: '0.08em' }}>
            Gujarat Biotechnology University · Gandhinagar
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
