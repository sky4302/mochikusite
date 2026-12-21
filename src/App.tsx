import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { ShowcaseSection } from './components/ShowcaseSection.tsx';
import { StudiosBento } from './components/StudiosBento.tsx';
import { EngineRow } from './components/EngineRow.tsx';
import { DownloadSection } from './components/DownloadSection.tsx';
import { Footer } from './components/Footer.tsx';
import { useLatestRelease } from './hooks/useLatestRelease.ts';

export function App() {
  const { release, loading } = useLatestRelease();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black text-[#fcfdff]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#fcfdff] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero release={release} />
          <ShowcaseSection />
          <StudiosBento />
          <EngineRow />
          <DownloadSection release={release} loading={loading} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
