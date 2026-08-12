import { useInView } from 'react-intersection-observer';
import { useCountUp } from '../../hooks/useCountUp';

interface StatItemProps {
  value: number;
  suffix?: string;
  label: string;
  note?: string;
}

function StatItem({ value, suffix = '', label, note }: StatItemProps) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  const count = useCountUp(value, 1800, inView);

  return (
    <div
      ref={ref}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
        <span
          style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: 'clamp(3rem, 5vw, 4.5rem)',
            fontWeight: 400,
            color: '#F7F5F0',
            lineHeight: 1,
            letterSpacing: '-0.03em',
          }}
        >
          {count}
        </span>
        <span
          style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: 'clamp(1.5rem, 2.5vw, 2.5rem)',
            color: '#20B8A6',
            lineHeight: 1,
          }}
        >
          {suffix}
        </span>
      </div>
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.78rem',
          fontWeight: 500,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'rgba(203,213,225,0.6)',
        }}
      >
        {label}
      </p>
      {note && (
        <p style={{ fontFamily: 'Inter', fontSize: '0.68rem', color: 'rgba(203,213,225,0.35)', letterSpacing: '0.04em' }}>
          {note}
        </p>
      )}
    </div>
  );
}

const STATS = [
  { value: 34, suffix: '+', label: 'Publications', note: 'Peer-reviewed journals' },
  { value: 300, suffix: '+', label: 'Citations', note: 'Google Scholar' },
  { value: 7, suffix: '', label: 'H-Index', note: 'Research impact metric' },
  { value: 2015, suffix: '—', label: 'Academic Journey', note: 'Gujarat Biotechnology Univ.' },
];

export default function ResearchStats() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      id="research-stats"
      aria-label="Research at a glance"
      ref={ref}
      style={{
        background: 'rgba(16,42,67,0.4)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 5vw, 4rem)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Label row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginBottom: 'clamp(2rem, 4vw, 3.5rem)',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(12px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div style={{ width: 32, height: 1, background: '#20B8A6' }} />
          <p className="section-label">Research at a Glance</p>
        </div>

        {/* Stats grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 'clamp(2rem, 4vw, 3rem)',
          }}
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transition: `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`,
                paddingLeft: i > 0 ? 'clamp(1rem, 2vw, 2rem)' : 0,
                borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.07)' : 'none',
              }}
            >
              <StatItem {...stat} />
            </div>
          ))}
        </div>

        {/* Fine print */}
        <p
          style={{
            fontFamily: 'Inter',
            fontSize: '0.68rem',
            color: 'rgba(203,213,225,0.3)',
            marginTop: 'clamp(2rem, 3vw, 2.5rem)',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.6s ease 0.6s',
          }}
        >
          * Metrics are approximate and sourced from publicly available academic records. Data as of 2026.
        </p>
      </div>
    </section>
  );
}
