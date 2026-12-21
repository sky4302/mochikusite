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
  const highlights = useRef<HTMLCanvasElement>(null);
  const moving = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => startReaderMotion(
    layer.current!, source.current!, paper.current!, highlights.current!, moving.current!,
  ), []);

  return (
    <div className="portrait">
      <div ref={layer} className={paused ? 'portrait-art paused' : 'portrait-art'}>
        <img ref={source} src={reader} width={1254} height={1254} alt="A manga reader looking down at her phone under a gold sun"
          fetchPriority="high" draggable={false} />
        {/* Keep the paper highlights in the portrait while letting the dark sky show through.
            Coordinates refer to the original square illustration, in pixels. */}
        <svg width="0" height="0" aria-hidden="true">
          <defs>
            <clipPath id="portrait-ink" clipPathUnits="objectBoundingBox">
              <circle transform="scale(0.000797448)" cx="476" cy="399" r="336" />
              <path transform="scale(0.000797448)" d="M289 525 L301 670 L376 699 L390 721 Q407 728 412 738 Q433 791 467 761 L496 740 L499 747 L506 771
                  L520 788 L564 813 L552 822 L525 834 L477 837 Q414 842 395 848 L373 890 Q311 914 276 983
                  L267 1059 L257 1083 L202 1124 L202 1082 L209 1044 Q248 1039 238 1029 L233 1025 L224 1023
                  L229 1006 Q267 984 233 979 L221 979 L212 962 Q229 936 200 936 L187 936 L93 778 Q86 766 69 771
                  L28 790 Q13 796 21 810 L74 904 L47 924 Q40 931 45 943 L54 981 L55 1001 Q48 1041 74 1051
                  Q72 1061 95 1083 L127 1131 Q71 1169 81 1196 L62 1254 L977 1254 L1001 1160 Q962 1071 931 1006
                  Q924 953 873 911 L870 889 L846 878 L851 798 Q849 783 788 784 L766 783 L733 721 L663 521 L607 381 Z" />
            </clipPath>
          </defs>
        </svg>
        <img className="portrait-light" src={reader} alt="" aria-hidden="true" draggable={false} />
        <canvas ref={paper} className="portrait-paper" aria-hidden="true" />
        <canvas ref={highlights} className="portrait-light" aria-hidden="true" />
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
