import { motion } from 'framer-motion';
import HeroParticles, { HeroContent } from './HeroElements';

// Decorative SVG molecular lines on the right side
function MolecularDecoration() {
  return (
    <div aria-hidden="true" style={{ position: 'relative', width: '100%', height: '100%' }}>
      <svg
        viewBox="0 0 500 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }}
      >
        {/* Molecular structure lines */}
        <circle cx="250" cy="200" r="6" stroke="#20B8A6" strokeWidth="1" />
        <circle cx="180" cy="140" r="4" stroke="#4D8DFF" strokeWidth="1" />
        <circle cx="320" cy="140" r="4" stroke="#4D8DFF" strokeWidth="1" />
        <circle cx="140" cy="240" r="3" stroke="#20B8A6" strokeWidth="1" />
        <circle cx="360" cy="240" r="3" stroke="#20B8A6" strokeWidth="1" />
        <circle cx="200" cy="300" r="4" stroke="#4D8DFF" strokeWidth="1" />
        <circle cx="300" cy="300" r="4" stroke="#4D8DFF" strokeWidth="1" />
        <circle cx="250" cy="370" r="5" stroke="#20B8A6" strokeWidth="1" />

        <line x1="250" y1="200" x2="180" y2="140" stroke="#20B8A6" strokeWidth="0.75" />
        <line x1="250" y1="200" x2="320" y2="140" stroke="#20B8A6" strokeWidth="0.75" />
        <line x1="180" y1="140" x2="140" y2="240" stroke="#4D8DFF" strokeWidth="0.75" />
        <line x1="320" y1="140" x2="360" y2="240" stroke="#4D8DFF" strokeWidth="0.75" />
        <line x1="140" y1="240" x2="200" y2="300" stroke="#20B8A6" strokeWidth="0.75" />
        <line x1="360" y1="240" x2="300" y2="300" stroke="#20B8A6" strokeWidth="0.75" />
        <line x1="200" y1="300" x2="250" y2="370" stroke="#4D8DFF" strokeWidth="0.75" />
        <line x1="300" y1="300" x2="250" y2="370" stroke="#4D8DFF" strokeWidth="0.75" />
        <line x1="250" y1="200" x2="200" y2="300" stroke="#4D8DFF" strokeWidth="0.5" strokeDasharray="4 4" />
        <line x1="250" y1="200" x2="300" y2="300" stroke="#4D8DFF" strokeWidth="0.5" strokeDasharray="4 4" />

        {/* Outer atoms */}
        <circle cx="120" cy="100" r="2.5" stroke="#20B8A6" strokeWidth="0.8" />
        <circle cx="380" cy="100" r="2.5" stroke="#20B8A6" strokeWidth="0.8" />
        <circle cx="80" cy="290" r="2" stroke="#4D8DFF" strokeWidth="0.8" />
        <circle cx="420" cy="290" r="2" stroke="#4D8DFF" strokeWidth="0.8" />
        <circle cx="250" cy="450" r="3" stroke="#20B8A6" strokeWidth="0.8" />

        <line x1="180" y1="140" x2="120" y2="100" stroke="#20B8A6" strokeWidth="0.5" opacity="0.6" />
        <line x1="320" y1="140" x2="380" y2="100" stroke="#20B8A6" strokeWidth="0.5" opacity="0.6" />
        <line x1="140" y1="240" x2="80" y2="290" stroke="#4D8DFF" strokeWidth="0.5" opacity="0.6" />
        <line x1="360" y1="240" x2="420" y2="290" stroke="#4D8DFF" strokeWidth="0.5" opacity="0.6" />
        <line x1="250" y1="370" x2="250" y2="450" stroke="#20B8A6" strokeWidth="0.5" opacity="0.6" />
      </svg>

    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        background: 'radial-gradient(ellipse at 20% 50%, rgba(16,42,67,0.8) 0%, #07111F 60%)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Particle field */}
      <HeroParticles />

      {/* Gradient overlays */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 80% 20%, rgba(32,184,166,0.04) 0%, transparent 60%)', pointerEvents: 'none' }} />
      <div aria-hidden="true" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 200, background: 'linear-gradient(to top, #07111F, transparent)', pointerEvents: 'none' }} />

      {/* Content grid */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: 1280,
          margin: '0 auto',
          padding: 'clamp(100px, 12vw, 140px) clamp(1.5rem, 5vw, 4rem) clamp(3rem, 6vw, 5rem)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
          gap: 'clamp(3rem, 6vw, 5rem)',
          alignItems: 'center',
        }}
      >
        <HeroContent />

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ height: 'clamp(400px, 55vw, 560px)', position: 'relative' }}
        >
          <MolecularDecoration />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <p style={{ fontFamily: 'Inter', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(203,213,225,0.35)' }}>
          Scroll
        </p>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(32,184,166,0.6), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
