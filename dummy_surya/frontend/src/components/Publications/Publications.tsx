import { useState, useMemo } from 'react';
import { useInView } from 'react-intersection-observer';
import { publications, publicationCategories } from '../../data/publications';
import type { Publication } from '../../data/publications';

function PublicationCard({ pub, index }: { pub: Publication; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const isPlaceholder = pub.title.startsWith('[');

  return (
    <div
      ref={ref}
      style={{
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(12px)',
        transition: `opacity 0.5s ease ${Math.min(index * 0.05, 0.4)}s, transform 0.5s ease ${Math.min(index * 0.05, 0.4)}s`,
      }}
    >
      <div
        onClick={() => !isPlaceholder && setExpanded(!expanded)}
        role={isPlaceholder ? undefined : 'button'}
        tabIndex={isPlaceholder ? undefined : 0}
        onKeyDown={(e) => e.key === 'Enter' && !isPlaceholder && setExpanded(!expanded)}
        aria-expanded={isPlaceholder ? undefined : expanded}
        data-cursor={isPlaceholder ? undefined : 'view'}
        style={{
          display: 'grid',
          gridTemplateColumns: '80px 1fr auto',
          gap: 24,
          padding: '20px 0',
          cursor: isPlaceholder ? 'default' : 'pointer',
          alignItems: 'start',
        }}
        className={isPlaceholder ? '' : 'group'}
      >
        {/* Year */}
        <span
          style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: '1.5rem',
            color: 'rgba(32,184,166,0.5)',
            lineHeight: 1,
            paddingTop: 2,
          }}
        >
          {pub.year}
        </span>

        {/* Title + journal */}
        <div>
          <h3
            style={{
              fontFamily: isPlaceholder ? 'Inter' : 'Inter',
              fontSize: '0.9rem',
              fontWeight: 500,
              color: isPlaceholder ? 'rgba(203,213,225,0.3)' : 'rgba(247,245,240,0.9)',
              fontStyle: isPlaceholder ? 'italic' : 'normal',
              lineHeight: 1.5,
              marginBottom: 5,
              transition: 'color 0.2s ease',
            }}
          >
            {pub.title}
          </h3>
          {!isPlaceholder && (
            <p style={{ fontFamily: 'Inter', fontSize: '0.78rem', color: 'rgba(203,213,225,0.5)' }}>
              <span style={{ color: '#4D8DFF' }}>{pub.journal}</span>
              {' · '}
              <span>{pub.authors}</span>
            </p>
          )}
        </div>

        {/* Expand icon */}
        {!isPlaceholder && (
          <div
            style={{
              color: 'rgba(203,213,225,0.35)',
              transition: 'transform 0.25s ease, color 0.2s ease',
              transform: expanded ? 'rotate(180deg)' : 'none',
              paddingTop: 4,
            }}
            className="group-hover:text-teal"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        )}
      </div>

      {/* Expanded panel */}
      {expanded && !isPlaceholder && (
        <div
          style={{
            paddingLeft: 104,
            paddingBottom: 20,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            alignItems: 'center',
          }}
        >
          {pub.doi && (
            <a
              href={`https://doi.org/${pub.doi.replace('[DOI — ', '').replace(']', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              style={{
                fontFamily: 'Inter',
                fontSize: '0.72rem',
                letterSpacing: '0.08em',
                color: '#20B8A6',
                border: '1px solid rgba(32,184,166,0.3)',
                borderRadius: 2,
                padding: '5px 12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                transition: 'all 0.2s ease',
              }}
              className="hover:bg-teal hover:bg-opacity-10"
            >
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path d="M2 9L9 2M9 2H5M9 2v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              DOI
            </a>
          )}
          {pub.pubmedUrl && (
            <a
              href={pub.pubmedUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              style={{
                fontFamily: 'Inter',
                fontSize: '0.72rem',
                letterSpacing: '0.08em',
                color: '#4D8DFF',
                border: '1px solid rgba(77,141,255,0.3)',
                borderRadius: 2,
                padding: '5px 12px',
                transition: 'all 0.2s ease',
              }}
              className="hover:bg-research-blue hover:bg-opacity-10"
            >
              PubMed
            </a>
          )}
          <span
            style={{
              fontFamily: 'Inter',
              fontSize: '0.68rem',
              color: 'rgba(203,213,225,0.35)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 2,
              padding: '5px 10px',
              textTransform: 'capitalize',
            }}
          >
            {pub.category.replace('-', ' ')}
          </span>
        </div>
      )}
    </div>
  );
}

// Simple publication timeline bar
function PublicationTimeline({ years }: { years: number[] }) {
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const range = maxYear - minYear || 1;
  const uniqueYears = [...new Set(years)].sort();

  return (
    <div aria-label="Publication timeline" style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <p className="section-label" style={{ marginBottom: 24 }}>Publication Timeline</p>
      <div style={{ position: 'relative', height: 40 }}>
        {/* Line */}
        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: 'rgba(255,255,255,0.08)', transform: 'translateY(-50%)' }} />

        {/* Year markers */}
        {uniqueYears.map((year) => {
          const pct = ((year - minYear) / range) * 100;
          return (
            <div
              key={year}
              style={{
                position: 'absolute',
                left: `${pct}%`,
                top: '50%',
                transform: 'translate(-50%, -50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#20B8A6', boxShadow: '0 0 8px rgba(32,184,166,0.5)' }} />
              <p style={{ fontFamily: 'Inter', fontSize: '0.62rem', color: 'rgba(203,213,225,0.5)', marginTop: 10, whiteSpace: 'nowrap' }}>
                {year}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Publications() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [showAll, setShowAll] = useState(false);

  const VISIBLE_COUNT = 6;

  const filtered = useMemo(() => {
    return publications.filter((p) => {
      const matchCat = category === 'all' || p.category === category;
      const matchSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.journal.toLowerCase().includes(search.toLowerCase()) ||
        p.authors.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, category]);

  const visible = showAll ? filtered : filtered.slice(0, VISIBLE_COUNT);
  const publicationYears = publications.map((p) => p.year);

  return (
    <section
      id="publications"
      aria-label="Publications"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'rgba(16,42,67,0.25)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: 24,
            alignItems: 'end',
            marginBottom: 'clamp(2rem, 4vw, 3.5rem)',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div>
            <p className="section-label" style={{ marginBottom: 16 }}>Scholarly Work</p>
            <h2
              style={{
                fontFamily: 'DM Serif Display, serif',
                fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: '#F7F5F0',
              }}
            >
              Publications
            </h2>
          </div>
          <a
            href="https://scholar.google.com/citations?user=PLACEHOLDER"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="view"
            style={{
              fontFamily: 'Inter',
              fontSize: '0.72rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#20B8A6',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              borderBottom: '1px solid rgba(32,184,166,0.3)',
              paddingBottom: 2,
              transition: 'border-color 0.2s ease',
              whiteSpace: 'nowrap',
            }}
            className="hover:border-teal"
          >
            Google Scholar
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M2 9L9 2M9 2H5M9 2v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.6s ease 0.1s',
          }}
        >
          {/* Search */}
          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <input
              type="search"
              placeholder="Search publications…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search publications"
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 2,
                padding: '10px 16px 10px 38px',
                color: '#F7F5F0',
                fontFamily: 'Inter',
                fontSize: '0.85rem',
                outline: 'none',
                transition: 'border-color 0.2s ease',
              }}
              className="focus:border-teal"
            />
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(203,213,225,0.35)' }}
            >
              <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M10 10l2.5 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Category buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }} role="group" aria-label="Filter by category">
            {publicationCategories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                aria-pressed={category === cat.value}
                style={{
                  fontFamily: 'Inter',
                  fontSize: '0.72rem',
                  letterSpacing: '0.06em',
                  padding: '8px 14px',
                  borderRadius: 2,
                  border: category === cat.value
                    ? '1px solid rgba(32,184,166,0.5)'
                    : '1px solid rgba(255,255,255,0.1)',
                  background: category === cat.value ? 'rgba(32,184,166,0.1)' : 'transparent',
                  color: category === cat.value ? '#20B8A6' : 'rgba(203,213,225,0.55)',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Publication list */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.6s ease 0.2s',
          }}
        >
          {visible.length === 0 ? (
            <p style={{ fontFamily: 'Inter', fontSize: '0.9rem', color: 'rgba(203,213,225,0.4)', padding: '2rem 0' }}>
              No publications match your search.
            </p>
          ) : (
            visible.map((pub, i) => (
              <PublicationCard key={pub.id} pub={pub} index={i} />
            ))
          )}
        </div>

        {/* Show more / less */}
        {filtered.length > VISIBLE_COUNT && (
          <div style={{ marginTop: 32, textAlign: 'center' }}>
            <button
              onClick={() => setShowAll(!showAll)}
              data-cursor="view"
              style={{
                fontFamily: 'Inter',
                fontSize: '0.78rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#20B8A6',
                background: 'transparent',
                border: '1px solid rgba(32,184,166,0.3)',
                borderRadius: 2,
                padding: '12px 28px',
                transition: 'all 0.25s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
              className="hover:bg-teal hover:bg-opacity-8"
            >
              {showAll ? 'Show Less' : `View All ${filtered.length} Publications`}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ transform: showAll ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }}>
                <path d="M2 5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}

        {/* Timeline */}
        <PublicationTimeline years={publicationYears} />
      </div>
    </section>
  );
}
