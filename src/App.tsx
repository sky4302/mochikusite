import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { ShowcaseSection } from './components/ShowcaseSection.tsx';
import { EngineRow } from './components/EngineRow.tsx';
import { DownloadSection } from './components/DownloadSection.tsx';
import { Footer } from './components/Footer.tsx';
import { NotFoundView } from './components/NotFoundView.tsx';
import { useLatestRelease } from './hooks/useLatestRelease.ts';

const path = window.location.pathname.replace(/\/+$/, '') || '/';
const isHome = path === '/' || path === '/index.html';

export default function App() {
  const { release, loading } = useLatestRelease();
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!isHome) return;

    // Resolve deep links after React has mounted the sections.
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'instant' });

    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'));
    const update = () => {
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= 112);
      setActive(current?.id ?? '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar activeSection={active} homePath={isHome ? '' : '/'} />
      {isHome ? (
        <main id="main-content" tabIndex={-1}>
          <Hero release={release} loading={loading} />
          <ShowcaseSection />
          <EngineRow />
          <DownloadSection release={release} loading={loading} />
        </main>
      ) : <NotFoundView />}
      <Footer />
    </MotionConfig>
  );
}
