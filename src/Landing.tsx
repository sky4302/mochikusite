import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { SHOWCASE_TABS } from './data/showcaseItems';
import { animateHair } from './hair';
import reader from './reader.webp';
import './landing.css';

const petals = Array.from({ length: 22 }, (_, i) => {
  const duration = 6 + ((i * 7) % 13) / 2;
  return (
    <i
      key={i}
      style={
        {
          '--x': [-12, 36, 55, 8, 48][i % 5] + '%',
          '--y': [8, 1, 38, 74, 63][i % 5] + ((i * 13) % 19) + '%',
          '--size': 7 + ((i * 7) % 12) + 'px',
          '--duration': duration + 's',
          '--delay': '-' + ((i * 0.618) % 1) * duration + 's',
          '--lift': -4 - (i % 6) + 'vw',
        } as CSSProperties
      }
    />
  );
});
const links = (
  <nav>
    <a href="#showcase">Features</a>
    <a href="#studios">Studios</a>
    <a href="#engine">Architecture</a>
    <a href="#download">Download</a>
  </nav>
);
export function Landing() {
  const menu = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const wind = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const layer = wind.current!;
    const stop = animateHair(canvas.current!, layer);
    const visibility = new IntersectionObserver(([entry]) =>
      layer.classList.toggle('away', !entry.isIntersecting),
    );
    visibility.observe(layer);
    const enter = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.classList.toggle('visible', entry.isIntersecting);
    });
    document.querySelectorAll('#studios article').forEach((el) => enter.observe(el));
    return () => {
      stop?.();
      visibility.disconnect();
      enter.disconnect();
    };
  }, []);
  return (
    <div className="landing">
      <svg className="symbols" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <path id="petal" d="M25 24 Q10 11 21 2 L25 6 29 2 Q40 11 25 24" />
          <symbol id="flower" viewBox="0 0 50 50">
            <g fill="currentColor">
              <use href="#petal" />
              <use href="#petal" transform="rotate(72 25 25)" />
              <use href="#petal" transform="rotate(144 25 25)" />
              <use href="#petal" transform="rotate(216 25 25)" />
              <use href="#petal" transform="rotate(288 25 25)" />
            </g>
          </symbol>
          <symbol id="downloadIcon" viewBox="0 0 24 24">
            <path
              d="M12 2v14m-6-6 6 6 6-6M4 16v5h16v-5"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
            />
          </symbol>
        </defs>
      </svg>
      <div className="cover" id="top">
        <svg className="lines" viewBox="0 0 1400 900" preserveAspectRatio="none" aria-hidden="true">
          <g stroke="currentColor" fill="none">
            <circle cx="700" cy="450" r="685" />
            <path d="M0 220H1400M0 720H1400M700 0V900M0 220L1400 720M0 720L1400 220M280 0L925 900M280 900L925 0M35 220L700 900M35 720L700 0" />
          </g>
        </svg>
        <svg
          className="petals"
          viewBox="0 0 1000 620"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <use href="#petal" transform="translate(355 123) rotate(60) scale(.65)" />
          <use href="#petal" transform="translate(397 151) rotate(30) scale(.36)" />
          <use href="#petal" transform="translate(45 364) rotate(115) scale(.42)" />
          <use href="#petal" transform="translate(409 491) rotate(-130) scale(.72)" />
          <use href="#petal" transform="translate(365 516) rotate(-108) scale(.39)" />
        </svg>
        <header>
          <a className="brand" href="#top">
            <svg>
              <use href="#flower" />
            </svg>
            Mochiku
          </a>
          {links}
          <button
            onClick={() => menu.current?.showModal()}
            className="menu"
            aria-label="Open menu"
            aria-haspopup="dialog"
          >
            <i></i>
            <i></i>
            <i></i>
          </button>
        </header>

        <div className="intro">
          <div className="jp" lang="ja">
            餅ク
          </div>
          <h1>Mochiku</h1>
          <p>
            An open-source manga reader for Android.
            <br />
            Made for OLED, built on Komikku.
          </p>
          <div className="actions">
            <a className="cta" href="#download">
              <svg>
                <use href="#downloadIcon" />
              </svg>
              Download APK
            </a>
            <a className="source" href="https://github.com/sky4302/mochiku">
              GitHub <span>↗</span>
            </a>
          </div>
        </div>
        <div className="reader">
          <img
            src={reader}
            alt="Manga illustration of a reader looking at her phone beneath a golden sun"
            fetchPriority="high"
          />
          <canvas ref={canvas} className="hair" aria-hidden="true"></canvas>
          <div ref={wind} className={paused ? 'wind paused' : 'wind'} aria-hidden="true">
            {petals}
          </div>
        </div>
        <button
          id="motion"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play animation' : 'Pause animation'}
        >
          {paused ? '▷' : 'Ⅱ'}
        </button>
        <a className="scroll" href="#showcase">
          <b>↓</b> Scroll to explore
        </a>
      </div>
      <dialog
        ref={menu}
        onClick={(event) => {
          if (
            event.target instanceof Element &&
            (event.target === event.currentTarget || event.target.closest('a,button'))
          )
            menu.current?.close();
        }}
        aria-label="Navigation"
      >
        <button className="close" aria-label="Close menu">
          ×
        </button>
        {links}
      </dialog>
      <Carousel />
      <section id="studios">
        <h2>Creative studios</h2>
        <div className="pair">
          <article>
            <div className="plate">
              <img
                loading="lazy"
                src="/media/showcase/06_manga_3x3_studio.png"
                alt="Manga collage editor"
              />
            </div>
            <div>
              <h3>Manga Grid Studio</h3>
              <p>
                Pick nine covers from your library and save them as a high-resolution PNG collage.
              </p>
            </div>
          </article>
          <article>
            <div className="plate">
              <img
                loading="lazy"
                src="/media/showcase/07_panel_print_studio.png"
                alt="Panel Print editor"
              />
            </div>
            <div>
              <h3>Panel Print Studio</h3>
              <p>Crop a panel as you read, adjust the framing and export your print offline.</p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
const slides = [
  ...SHOWCASE_TABS,
  {
    id: 'profile',
    label: 'Profile hub',
    image: '/media/showcase/02_more_profile_hub.png',
    alt: 'Mochiku profile and statistics shortcuts',
    summary: 'Open your passport, reading stats and creative tools from the More tab.',
  },
];
const last = slides.length - 1;
function Carousel() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const start = useRef<{ clientX: number; clientY: number } | null>(null);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const container = section.current!;
    const panel = stage.current!;
    function sync() {
      const distance = container.offsetHeight - panel.offsetHeight;
      if (distance > 2)
        setCurrent(
          Math.round(
            last * Math.min(1, Math.max(0, -container.getBoundingClientRect().top / distance)),
          ),
        );
    }
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);
  function go(index: number) {
    const target = Math.max(0, Math.min(last, index));
    const container = section.current!;
    const travel = container.offsetHeight - stage.current!.offsetHeight;
    if (travel > 2)
      window.scrollTo({
        top: scrollY + container.getBoundingClientRect().top + (travel * target) / last,
        behavior: 'instant',
      });
    setCurrent(target);
  }
  return (
    <section
      ref={section}
      id="showcase"
      aria-label="Features"
      aria-roledescription="carousel"
      style={{ '--count': last } as CSSProperties}
    >
      <div
        ref={stage}
        className="stage"
        tabIndex={0}
        onKeyDown={(event) => {
          if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
            event.preventDefault();
            go(current + (event.key === 'ArrowLeft' ? -1 : 1));
          }
        }}
        onTouchStart={(e) => {
          start.current = e.touches[0];
        }}
        onTouchEnd={(e) => {
          if (!start.current) return;
          const dx = start.current.clientX - e.changedTouches[0].clientX;
          const dy = start.current.clientY - e.changedTouches[0].clientY;
          if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(current + Math.sign(dx));
          start.current = null;
        }}
      >
        <div className="rail">
          <h2>Features</h2>
          <a href="#studios">Skip to studios ↓</a>
        </div>
        <div className="slides">
          {slides.map((item, i) => (
            <div
              key={item.id}
              className="slide"
              aria-hidden={i !== current}
              style={{ '--side': Math.sign(i - current) } as CSSProperties}
            >
              <div className="description">
                <span>
                  {String(i + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
                <h3>{item.label}</h3>
                <p>{item.summary}</p>
              </div>
              <figure className="plate">
                <img draggable={false} src={item.image} alt={item.alt} />
              </figure>
            </div>
          ))}
        </div>
        <div className="controls">
          <button
            id="prev"
            aria-label="Previous feature"
            disabled={!current}
            onClick={() => go(current - 1)}
          >
            ←
          </button>
          <div className="steps">
            {slides.map((item, i) => (
              <button
                key={item.id}
                title={item.label}
                aria-label={item.label}
                aria-current={i === current}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <button
            id="next"
            aria-label="Next feature"
            disabled={current === last}
            onClick={() => go(current + 1)}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
