import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { avatar, covers, download, reads } from './model.ts';
import { Icon } from './Icon.tsx';

const marks = ['YOUR JOURNEY', 'CALENDAR PACE', 'FAVORITE WEEKDAY', '24 HOUR RHYTHM', 'DECEMBER COLLAGE',
  'TOP 5 READS', 'CHAPTER MILESTONE', 'THERMAL ARCHIVE', 'DECEMBER RECAP'];
const hours = [25, 23, 4, 2, 2, 3, 5, 11, 19, 22, 15, 48, 39, 58, 16, 12, 5, 31, 13, 14, 72, 31, 15, 8];
const teeth = Array.from({ length: 33 }, (_, i) => i * 100 / 32);
const edge = 'polygon(' + [
  ...teeth.map((x, i) => x + '% ' + (i % 2 ? '0' : '9px')),
  ...teeth.map((x, i) => (100 - x) + '% ' + (i % 2 ? '100%' : 'calc(100% - 9px)')),
].join(',') + ')';

function Count({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const start = performance.now();
    let frame = requestAnimationFrame(tick);
    function tick(now: number) {
      const t = Math.max(0, Math.min(1, (now - start) / 1100));
      setValue(to * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(frame);
  }, [to, reduce]);
  return <>{(reduce ? to : value).toFixed(decimals)}</>;
}

function Tempo() {
  return <>
    <span>and when the clock hits</span>
    <strong className="peak">11:00 - 14:00</strong>
    <div className="tempo">
      <div>{hours.map((height, i) => <i key={i} data-peak={i >= 11 && i < 14}
        style={{ height: height + '%', animationDelay: (i * 27) + 'ms' }} />)}</div>
      <footer>{['00:00', '06:00', '12:00', '18:00', '23:00'].map(time => <span key={time}>{time}</span>)}</footer>
    </div>
    <b className="persona">✦ DAYLIGHT BINGER ✦</b>
    <div><b><Count to={33} />% of this month's reading happened here</b>
      <p>Turning panels between daylight hours.</p></div>
  </>;
}

function Leaderboard() {
  return <>
    <small>TOP 5 DECEMBER READS</small><strong>Your Leaderboard</strong>
    <div className="rank-list">
      {reads.map(({ title, author, src, chapters, time }, i) => <div key={title} style={{ animationDelay: (150 + i * 100) + 'ms' }}>
        <b>#{i + 1}</b><img src={src} alt="" />
        <div><b>{title}</b><small>{author}</small><span>{chapters} ch · {time}</span>
          <div><i style={{ width: chapters * 100 / reads[0].chapters + '%' }} /></div>
        </div>
      </div>)}
    </div>
  </>;
}

function Receipt({ name, advance }: { name: string; advance: () => void }) {
  return <div className="bill">
    <strong>Let's see your bill</strong>
    <div className="paper-roll" role="region" aria-label="December receipt" tabIndex={0}>
      <div className="thermal-paper" style={{ clipPath: edge }}>
        <strong>MOCHIKU</strong>
        <div>December recap · {name} (#3952)</div>
        <div>printed at 20/12/2026 09:25</div>
        <hr />
        {['Top Authors', 'Top Manga'].map((heading, i) => <section key={heading}>
          <b>{heading}</b>
          {reads.map(item => <div key={item.title}>
            {i ? <img src={item.src} alt="" /> : <i>{item.author[0]}</i>}
            {item.chapters}x {i ? item.title : item.author}<span>~ {item.time}</span>
          </div>)}
        </section>)}
        <hr />
        <b>Total : 10h 0m playtime</b>
        <div>294 chapters · 623 titles in library</div>
        <strong>END OF LINE</strong>
      </div>
    </div>
    <button onClick={advance}>TAP TO CONTINUE</button>
  </div>;
}

function Slide({ slide, name, restart, close }: { slide: number; name: string; restart: () => void; close: () => void }) {
  switch (slide) {
    case 0: return <>
      <img className="reader-avatar" src={avatar} alt="" />
      <span>{name} you started your journey in Mochiku on...</span>
      <strong>10 Nov 2026</strong>
      <b className="persona"><Count to={40} /> days ago</b>
    </>;
    case 1: return <>
      <small>DECEMBER 2026</small>
      <strong className="metric"><Count to={20 / 31 * 100} decimals={2} />%</strong>
      <span>of December has passed</span>
      <div className="month-grid">{Array.from({ length: 31 }, (_, i) =>
        <span key={i} data-past={i < 20} style={{ animationDelay: i * 28 + 'ms' }}>{i + 1}</span>)}</div>
    </>;
    case 2: return <>
      <small>YOUR FAVORITE WEEKDAY</small><strong className="metric">Sunday</strong>
      <div className="week-chart">{[18, 32, 24, 46, 59, 75, 100].map((amount, i) =>
        <div key={i}><i style={{ height: amount + '%', animationDelay: i * 80 + 'ms' }} />{'MTWTFSS'[i]}</div>)}</div>
      <span>You read the most on Sundays.</span>
    </>;
    case 3: return <Tempo />;
    case 4: return <>
      <small>DECEMBER 2026</small><strong>Your month in covers</strong>
      <div className="recap-collage">{[0, 1, 2, 3, 4, 5, 6, 7, 8, 2, 0, 3].map((id, i) =>
        <img key={i} src={covers[id].src} alt={covers[id].title} style={{ animationDelay: i * 55 + 'ms' }} />)}</div>
    </>;
    case 5: return <Leaderboard />;
    case 6: return <>
      <span>Your reading feat this month!!!</span><strong className="metric"><Count to={294} /></strong>
      <strong>Chapters!</strong><b className="persona">✦ S-RANK OTAKU RATING ✦</b>
    </>;
    default: return <>
      <img className="reader-avatar" src={avatar} alt="" />
      <small>DECEMBER RECAP</small>
      <strong>That's a wrap, {name}!</strong>
      <span>294 chapters · 10h 0m</span>
      <button className="solid" onClick={restart}>Replay recap</button>
      <button onClick={close}>Close</button>
    </>;
  }
}

export function Recap({ first, username, close }: { first: number; username: string; close: () => void }) {
  const [slide, setSlide] = useState(first);
  const [notice, setNotice] = useState('');
  const step = (by: number) => setSlide(i => Math.min(8, Math.max(0, i + by)));

  async function share() {
    const text = 'Mochiku Recap · December 2026\n' + username + ' · 294 chapters · 10h 0m\n' +
      reads.map((item, i) => '#' + (i + 1) + ' ' + item.title + ' · ' + item.chapters + ' ch').join('\n');
    try {
      if (navigator.share) await navigator.share({ title: 'Mochiku Recap', text });
      else {
        await navigator.clipboard.writeText(text);
        setNotice('Recap copied');
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      download(new Blob([text], { type: 'text/plain' }), 'Mochiku-Recap.txt');
      setNotice('Recap downloaded');
    }
  }

  return <div className="recap dotted" tabIndex={0} role="group" aria-label="December recap"
    onKeyDown={e => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        step(e.key === 'ArrowLeft' ? -1 : 1);
      }
    }}>
    <div className="recap-mark" aria-hidden="true">{Array(15).fill(marks[slide]).join('   ·   ')}</div>
    <div className="recap-progress">
      {marks.map((mark, i) => <button key={mark} aria-label={'Slide ' + (i + 1) + ' · ' + mark}
        aria-current={i === slide ? 'step' : undefined} data-lit={i <= slide} onClick={() => setSlide(i)} />)}
    </div>
    <div className="recap-head">
      <img className="reader-avatar" src={avatar} alt="" />
      <span>Mochiku Recap · December 2026</span>
      <button onClick={share} aria-label="Share recap"><Icon name="share" size={17} /></button>
      <button onClick={close} aria-label="Close recap"><Icon name="close" size={24} /></button>
    </div>
    <div key={slide} className="recap-body" onClick={e => {
      if ((e.target as HTMLElement).closest('button')) return;
      const bounds = e.currentTarget.getBoundingClientRect();
      if (e.clientX - bounds.left < bounds.width * 0.3) step(-1);
      else if (slide === 8) close();
      else step(1);
    }}>
      {slide === 7 ? <Receipt name={username} advance={() => step(1)} /> :
        <Slide slide={slide} name={username} restart={() => setSlide(0)} close={close} />}
    </div>
    {notice && <button className="app-notice" onClick={() => setNotice('')}>{notice} ×</button>}
  </div>;
}
