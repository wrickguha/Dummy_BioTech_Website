import { Suspense, lazy, useEffect } from 'react';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import ResearchStats from './components/ResearchStats/ResearchStats';
import LabMembers from './components/LabMembers/LabMembers';

// Lazy load below-the-fold sections for performance
const ResearchFocus = lazy(() => import('./components/ResearchFocus/ResearchFocus'));
const ResearchNetwork = lazy(() => import('./components/ResearchNetwork/ResearchNetwork'));
const FeaturedResearch = lazy(() => import('./components/FeaturedResearch/FeaturedResearch'));
const Publications = lazy(() => import('./components/Publications/Publications'));
const AcademicJourney = lazy(() => import('./components/AcademicJourney/AcademicJourney'));
const Awards = lazy(() => import('./components/Awards/Awards'));
const AcademicIdentity = lazy(() => import('./components/AcademicIdentity/AcademicIdentity'));
const About = lazy(() => import('./components/About/About'));
const Teaching = lazy(() => import('./components/Teaching/Teaching'));
const Contact = lazy(() => import('./components/Contact/Contact'));
const Footer = lazy(() => import('./components/Footer/Footer'));

// Minimal section skeleton for Suspense fallbacks
function SectionSkeleton() {
  return (
    <div
      aria-hidden="true"
      style={{
        minHeight: 200,
        background: 'rgba(16,42,67,0.2)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    />
  );
}

// Scroll-progress bar
function ScrollProgressBar() {
  return (
    <div
      id="scroll-progress"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: 2,
        background: 'linear-gradient(90deg, #20B8A6, #4D8DFF)',
        zIndex: 9998,
        transformOrigin: 'left center',
        width: '100%',
        transform: 'scaleX(0)',
        transition: 'transform 0.05s linear',
        pointerEvents: 'none',
      }}
    />
  );
}

// Register scroll-progress bar handler once, with cleanup
function useScrollProgressBar() {
  useEffect(() => {
    const handler = () => {
      const el = document.getElementById('scroll-progress');
      if (el) {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        el.style.transform = `scaleX(${docHeight > 0 ? scrollTop / docHeight : 0})`;
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
}

export default function App() {
  useScrollProgressBar();

  return (
    <>
      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* Scroll progress indicator */}
      <ScrollProgressBar />

      {/* Skip-to-content for accessibility */}
      <a
        href="#research-focus"
        style={{
          position: 'fixed',
          top: -100,
          left: 12,
          zIndex: 9999,
          background: '#20B8A6',
          color: '#07111F',
          padding: '10px 18px',
          borderRadius: 2,
          fontFamily: 'Inter',
          fontSize: '0.8rem',
          fontWeight: 600,
          textDecoration: 'none',
          transition: 'top 0.2s ease',
        }}
        onFocus={(e) => ((e.target as HTMLElement).style.top = '12px')}
        onBlur={(e) => ((e.target as HTMLElement).style.top = '-100px')}
      >
        Skip to main content
      </a>

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main id="main-content">
        {/* Hero — always eager loaded */}
        <Hero />

        {/* Research statistics */}
        <ResearchStats />

        <LabMembers />

        {/* Lazy-loaded sections */}
        <Suspense fallback={<SectionSkeleton />}>
          <ResearchFocus />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <ResearchNetwork />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <FeaturedResearch />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <Publications />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <AcademicJourney />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <Awards />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <AcademicIdentity />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <Teaching />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <Contact />
        </Suspense>
      </main>

      {/* Footer */}
      <Suspense fallback={<SectionSkeleton />}>
        <Footer />
      </Suspense>
    </>
  );
}
