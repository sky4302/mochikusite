import { useEffect, useRef, useState } from 'react';
import { AndroidLogo, DownloadSimple, BookOpen } from '@phosphor-icons/react';
import { startReaderMotion } from '../readerMotion.ts';
import reader from '../reader.webp';
import { formatCount } from '../hooks/useLatestRelease.ts';
import type { ReleasePayload } from '../shared/releaseTypes.ts';

interface HeroProps {
  release: ReleasePayload;
  loading: boolean;
}

function ReaderPortrait() {
  const layer = useRef<HTMLDivElement>(null);
  const source = useRef<HTMLImageElement>(null);
  const paper = useRef<HTMLCanvasElement>(null);
  const moving = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => startReaderMotion(
    layer.current!, source.current!, paper.current!, moving.current!,
  ), []);

  return (
    <div className="portrait">
      <div ref={layer} className={paused ? 'portrait-art paused' : 'portrait-art'}>
        {reader ? (
          <img ref={source} src={reader} width={1254} height={1254} alt="A manga reader looking down at her phone under a gold sun"
            loading="eager" decoding="sync" fetchPriority="high" draggable={false} />
        ) : null}
        <canvas ref={paper} className="portrait-paper" aria-hidden="true" />
        <canvas ref={moving} aria-hidden="true" />
      </div>
      <button type="button" className="icon-btn portrait-control" onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play animation' : 'Pause animation'}>
        <svg width="17" height="17" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M5 2L18 10 5 18Z' : 'M5 3h3v14H5zm7 0h3v14h-3z'} />
        </svg>
      </button>
    </div>
  );
}

export function Hero({ release, loading }: HeroProps) {
  const downloads = formatCount(release.totalDownloads);

  return (
    <section id="top" className="hero" aria-labelledby="intro-title">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="kicker">
            <AndroidLogo size={20} weight="fill" aria-hidden="true" />
            Open-source manga reader
          </p>
          <h1 id="intro-title">Your manga,<br />your pace<span>.</span></h1>
          <p className="lead">
            Read offline, discover new series, and pick up right where you left off with Mochiku for Android.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#download">
              <DownloadSimple size={19} weight="bold" aria-hidden="true" /> Download APK
            </a>
            <a className="button secondary" href="#showcase">
              <BookOpen size={19} aria-hidden="true" /> Try the app
            </a>
          </div>
          <p className="meta version" aria-busy={loading}>
            <span>{loading ? 'Mochiku' : release.tag}</span>
            <span>Android 8.0+</span>
            {downloads && <span>{downloads} downloads</span>}
          </p>
        </div>
      </div>
      <ReaderPortrait />
    </section>
  );
}
