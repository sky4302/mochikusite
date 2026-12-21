import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar.tsx';
import { Landing } from './Landing';
import { EngineRow } from './components/EngineRow.tsx';
import { DownloadSection } from './components/DownloadSection.tsx';
import { Footer } from './components/Footer.tsx';
import { NotFoundView } from './components/NotFoundView.tsx';
import { useLatestRelease } from './hooks/useLatestRelease.ts';

export function App() {
  const { release, loading } = useLatestRelease();
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const isHomeRoute = path === '/' || path === '/index.html';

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

        {!isHomeRoute && <Navbar activeSection="" />}

        {isHomeRoute ? (
          <main id="main-content">
            <Landing />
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
