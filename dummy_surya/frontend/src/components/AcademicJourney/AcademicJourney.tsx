import { useInView } from 'react-intersection-observer';
import { timelineEvents } from '../../data/timeline';
import type { TimelineEvent } from '../../data/timeline';

const TYPE_COLORS: Record<TimelineEvent['type'], string> = {
  education: '#4D8DFF',
  position: '#20B8A6',
  research: '#CBD5E1',
  award: '#F7F5F0',
  funding: '#20B8A6',
};

function TimelineItem({ event, index }: { event: TimelineEvent; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const isLeft = index % 2 === 0;
  const color = TYPE_COLORS[event.type];

  return (
    <div
      ref={ref}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 40px 1fr',
        gap: 0,
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : `translateX(${isLeft ? -20 : 20}px)`,
        transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s ease ${index * 0.1}s`,
      }}
    >
      {/* Left content */}
      <div style={{ paddingRight: 32, paddingBottom: 48, textAlign: 'right', ...(isLeft ? {} : { opacity: 0, pointerEvents: 'none' }) }}>
        {isLeft && <EventContent event={event} color={color} align="right" />}
      </div>

      {/* Centre spine */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: event.highlight ? color : 'rgba(255,255,255,0.15)',
            border: `2px solid ${color}`,
            flexShrink: 0,
            zIndex: 1,
            boxShadow: event.highlight ? `0 0 16px ${color}40` : 'none',
            marginTop: 4,
            transition: 'box-shadow 0.3s ease',
          }}
        />
        <div style={{ flex: 1, width: 1, background: 'rgba(255,255,255,0.07)', minHeight: 48 }} />
      </div>

      {/* Right content */}
      <div style={{ paddingLeft: 32, paddingBottom: 48, ...(!isLeft ? {} : { opacity: 0, pointerEvents: 'none' }) }}>
        {!isLeft && <EventContent event={event} color={color} align="left" />}
      </div>
    </div>
  );
}

function EventContent({
  event,
  color,
  align,
}: {
  event: TimelineEvent;
  color: string;
  align: 'left' | 'right';
}) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: align === 'right' ? 'flex-end' : 'flex-start', marginBottom: 8 }}>
        <span
          style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: '1.3rem',
            color,
            lineHeight: 1,
          }}
        >
          {event.year}
        </span>
        {event.period && (
          <span style={{ fontFamily: 'Inter', fontSize: '0.65rem', color: 'rgba(203,213,225,0.4)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 2, padding: '2px 7px' }}>
            {event.period}
          </span>
        )}
      </div>

      <h3
        style={{
          fontFamily: event.highlight ? 'DM Serif Display, serif' : 'Inter',
          fontSize: event.highlight ? '1.15rem' : '0.95rem',
          fontWeight: event.highlight ? 400 : 500,
          color: '#F7F5F0',
          lineHeight: 1.3,
          marginBottom: 5,
        }}
      >
        {event.title}
      </h3>

      {event.subtitle && (
        <p style={{ fontFamily: 'Inter', fontSize: '0.72rem', letterSpacing: '0.08em', color, marginBottom: 8, textTransform: event.type === 'education' ? 'none' : 'none' }}>
          {event.subtitle}
        </p>
      )}

      <p style={{ fontFamily: 'Inter', fontSize: '0.82rem', color: 'rgba(203,213,225,0.6)', lineHeight: 1.65 }}>
        {event.description}
      </p>
    </div>
  );
}

// Each mobile timeline row as its own component to satisfy Rules of Hooks
function MobileTimelineItem({ event, index }: { event: TimelineEvent; index: number }) {
  const color = TYPE_COLORS[event.type];
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        gap: 20,
        paddingBottom: 36,
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(16px)',
        transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`,
      }}
    >
            {/* Spine */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: event.highlight ? color : 'rgba(255,255,255,0.15)',
                  border: `2px solid ${color}`,
                  marginTop: 4,
                  boxShadow: event.highlight ? `0 0 12px ${color}40` : 'none',
                }}
              />
              <div style={{ flex: 1, width: 1, background: 'rgba(255,255,255,0.07)', minHeight: 36 }} />
            </div>
            {/* Content */}
            <EventContent event={event} color={color} align="left" />
    </div>
  );
}

// Mobile single-column timeline wrapper
function MobileTimeline() {
  return (
    <div>
      {timelineEvents.map((event, i) => (
        <MobileTimelineItem key={event.id} event={event} index={i} />
      ))}
    </div>
  );
}

export default function AcademicJourney() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="journey"
      aria-label="Academic journey"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
        background: '#07111F',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
      }}
    >
      {/* Background accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 100%, rgba(77,141,255,0.04) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: 'clamp(3rem, 6vw, 5rem)',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <p className="section-label" style={{ marginBottom: 16, display: 'block' }}>
            Academic Journey
          </p>
          <h2
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#F7F5F0',
              maxWidth: 600,
              margin: '0 auto',
            }}
          >
            A Journey Through{' '}
            <span style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.55)' }}>Science</span>
          </h2>
          <p
            style={{
              fontFamily: 'Inter',
              fontSize: '0.9rem',
              color: 'rgba(203,213,225,0.5)',
              maxWidth: 440,
              margin: '16px auto 0',
              lineHeight: 1.7,
            }}
          >
            From doctoral research to leading funded scientific investigations — a timeline of academic milestones.
          </p>
        </div>

        {/* Desktop: alternating two-column timeline */}
        <div
          className="hidden md:block"
          style={{ maxWidth: 900, margin: '0 auto' }}
        >
          {timelineEvents.map((event, i) => (
            <TimelineItem key={event.id} event={event} index={i} />
          ))}
        </div>

        {/* Mobile: single column */}
        <div className="md:hidden">
          <MobileTimeline />
        </div>
      </div>
    </section>
  );
}
