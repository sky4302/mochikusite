import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { ShowcaseSection } from './components/ShowcaseSection.tsx';
import { StudiosBento } from './components/StudiosBento.tsx';
import { EngineRow } from './components/EngineRow.tsx';
import { DownloadSection } from './components/DownloadSection.tsx';
import { Footer } from './components/Footer.tsx';
import { NotFoundView } from './components/NotFoundView.tsx';
import { useLatestRelease } from './hooks/useLatestRelease.ts';

const SECTION_IDS = ['showcase', 'studios', 'engine', 'download'];

export function App() {
  const { release, loading } = useLatestRelease();
  const [activeSection, setActiveSection] = useState<string>('');

  const normalizedPath =
    typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') || '/' : '/';
  const isHomeRoute = normalizedPath === '/' || normalizedPath === '/index.html';

  useEffect(() => {
    if (!isHomeRoute) return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-28% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isHomeRoute]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-black text-[#fcfdff]">
        <div className="film-grain pointer-events-none fixed inset-0 z-50" aria-hidden="true" />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#fcfdff] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} />

        {isHomeRoute ? (
          <main id="main-content">
            <Hero release={release} loading={loading} />
            <ShowcaseSection />
            <StudiosBento />
            <EngineRow />
            <DownloadSection release={release} loading={loading} />
          </main>
        ) : (
          <NotFoundView />
        )}

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
