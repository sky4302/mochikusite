import { useEffect, useState } from 'react';
import { BookOpen, Books, SquaresFour } from '@phosphor-icons/react';
import { useReducedMotion } from 'motion/react';
import { avatar, covers, download, reads } from './model.ts';
import { Icon } from './Icon.tsx';

const marks = ['YOUR JOURNEY', 'PROGRESS', 'FAVORITE WEEKDAY', 'TEMPO', 'TOP COVERS',
  'TOP 5', 'OTAKU RANK', 'THERMAL ARCHIVE', 'DECEMBER RECAP'];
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
      const t = Math.max(0, Math.min(1, (now - start) / 900));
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
        style={{ height: height + '%', animationDelay: (i * 22) + 'ms' }} />)}</div>
      <footer>{['00:00', '06:00', '12:00', '18:00', '23:00'].map(time => <span key={time}>{time}</span>)}</footer>
    </div>
    <b className="persona">✦ DAYLIGHT BINGER ✦</b>
    <div><b><Count to={33} />% of this month&apos;s reading happened here</b>
      <p>Turning panels between daylight hours.</p></div>
  </>;
}

function Leaderboard() {
  return <>
    <small className="recap-kicker">TOP 5 DECEMBER READS</small>
    <strong>Your Leaderboard</strong>
    <div className="rank-list">
      {reads.map(({ title, author, src, chapters, time }, i) => <div key={title}>
        <b>#{i + 1}</b>
        {src ? <img src={src} alt="" loading="eager" /> : null}
        <div>
          <b>{title}</b>
          <small>{author}</small>
          <span>{chapters} ch · {time}</span>
          <div><i style={{ width: chapters * 100 / reads[0].chapters + '%' }} /></div>
        </div>
      </div>)}
    </div>
  </>;
}

function MasonryCovers() {
  const rows = [0, 1, 2, 3, 4];
  const cols = [0, 1, 2, 3, 4];
  const hero = covers[0];
  return <>
    <div className="masonry-wall" aria-hidden="true">
      {rows.map(r => (
        <div key={r} className={'masonry-row' + (r % 2 === 1 ? ' offset' : '')}>
          {cols.map(c => {
            const isSpot = r === 2 && c === 2;
            const item = isSpot ? hero : covers[(r * 5 + c + 1) % covers.length];
            return (
              <div key={c} className={'masonry-tile' + (isSpot ? ' spot' : '')}>
                {item.src ? <img src={item.src} alt="" loading="eager" /> : null}
              </div>
            );
          })}
        </div>
      ))}
    </div>
    <div className="masonry-caption">
      <small>Turn the page..</small>
      <strong>294 Chapters!</strong>
      <span>#1 · {hero.title}</span>
    </div>
  </>;
}

function Receipt({ name, advance }: { name: string; advance: () => void }) {
  return <div className="bill">
    <strong>Let&apos;s see your bill</strong>
    <div className="paper-roll" role="region" aria-label="December receipt" tabIndex={0}>
      <div className="thermal-paper" style={{ clipPath: edge }}>
        <strong>MOCHIKU</strong>
        <div>December recap · {name} (#3952)</div>
        <div>printed at 20/12/2026 09:25</div>
        <hr />
        {['Top Authors', 'Top Manga'].map((heading, i) => <section key={heading}>
          <b>{heading}</b>
          {reads.map(item => <div key={item.title}>
            {i ? (item.src ? <img src={item.src} alt="" loading="eager" /> : null) : <i>{item.author[0]}</i>}
            {item.chapters}x {i ? item.title : item.author}<span>~ {item.time}</span>
          </div>)}
        </section>)}
        <hr />
        <b>Total : 10h 0m playtime</b>
        <div>294 chapters · 623 titles in library</div>
        <strong className="receipt-end-box">END OF LINE</strong>
      </div>
    </div>
    <button type="button" onClick={advance}>TAP TO CONTINUE</button>
  </div>;
}

function Slide({ slide, name, advance, restart, close }: {
  slide: number;
  name: string;
  advance: () => void;
  restart: () => void;
  close: () => void;
}) {
  switch (slide) {
    case 0: return <>
      {avatar ? <img className="reader-avatar" src={avatar} alt="" loading="eager" decoding="sync" /> : null}
      <span>{name}, you started your journey in Mochiku on...</span>
      <strong>10 Nov 2026</strong>
      <strong className="journey-time">10h 0m</strong>
      <p className="journey-farewell">so long, partners!</p>
      <button type="button" className="tap-pill-btn" onClick={advance}>TAP !</button>
    </>;
    case 1: return <>
      <span className="progress-intro">December is</span>
      <strong className="metric"><Count to={64.52} decimals={2} />%</strong>
      <span className="progress-sub">out of 100%</span>
      <div className="month-progress-track" aria-hidden="true">
        <div className="month-progress-fill" style={{ width: '64.52%' }} />
      </div>
      <p className="progress-foot">Day 20 of 31 · 294 chapters read this month</p>
    </>;
    case 2: return <>
      <small className="recap-kicker">YOUR FAVORITE WEEKDAY</small>
      <strong className="metric">Sunday</strong>
      <div className="week-chart">{[38, 28, 48, 32, 44, 56, 86].map((amount, i) =>
        <div key={i}><i style={{ height: amount + '%', animationDelay: i * 65 + 'ms' }} />{'MTWTFSS'[i]}</div>)}</div>
      <span>You read the most on Sundays.</span>
    </>;
    case 3: return <Tempo />;
    case 4: return <MasonryCovers />;
    case 5: return <Leaderboard />;
    case 6: return (
      <div className="rank-plate">
        <span className="rank-plate-kicker">MONTHLY OTAKU RANK</span>
        <div className="rank-tier-serif">SS</div>
        <strong className="rank-plate-name">Shadow Archivist</strong>
        <p className="rank-plate-ch">294 chapters read this month</p>
        <div className="rank-plate-track" aria-hidden="true">
          <div className="rank-plate-fill" style={{ width: '58.8%' }} />
        </div>
        <small className="rank-plate-next">Next: SSS — Grand Curators · 500+ ch</small>
      </div>
    );
    default: return <>
      <strong className="conclusion-head">There you go</strong>
      <div className="mini-id-card">
        <div className="mini-id-top">
          <span>USR#61280033952</span>
          <span className="rank-period-pill"><i aria-hidden="true" />SS · Dec</span>
        </div>
        <div className="mini-id-owner">
          {avatar ? <img className="reader-avatar" src={avatar} alt="" loading="eager" decoding="sync" /> : null}
          <div>
            <small>ID CARD OF</small>
            <strong>{name}</strong>
          </div>
        </div>
        <div className="mini-id-bottom">
          <span>294 CH · 10H 0M</span>
          <div className="mini-stamps" aria-hidden="true">
            <span><BookOpen size={11} /></span>
            <span><Books size={11} /></span>
            <span><SquaresFour size={11} /></span>
          </div>
        </div>
        <div className="mini-id-ribbon">READER&apos;S CARD</div>
      </div>
      <strong className="conclusion-title">That&apos;s your December recap!</strong>
      <p>Ready to read again anytime.</p>
      <button type="button" className="tap-pill-btn" onClick={close}>TAP TO FINISH</button>
      <button type="button" className="replay-link" onClick={restart}>Replay recap</button>
    </>;
  }
}

export function Recap({ first, username, close }: { first: number; username: string; close: () => void }) {
  const [slide, setSlide] = useState(first);
  const [notice, setNotice] = useState('');
  const step = (by: number) => setSlide(i => Math.min(8, Math.max(0, i + by)));
  const isReceipt = slide === 7;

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
      {marks.map((mark, i) => <button key={mark} type="button" aria-label={'Slide ' + (i + 1) + ' · ' + mark}
        aria-current={i === slide ? 'step' : undefined} data-lit={i <= slide} onClick={() => setSlide(i)} />)}
    </div>
    <div className="recap-head">
      {avatar ? <img className="reader-avatar" src={avatar} alt="" loading="eager" decoding="sync" /> : null}
      <span>December 2026</span>
      <button type="button" onClick={share} aria-label="Share recap"><Icon name="share" size={17} /></button>
      <button type="button" onClick={close} aria-label="Close recap"><Icon name="close" size={22} /></button>
    </div>
    <div key={slide} className={'recap-body' + (isReceipt ? ' is-receipt' : '')} onClick={e => {
      if ((e.target as HTMLElement).closest('button')) return;
      const bounds = e.currentTarget.getBoundingClientRect();
      if (e.clientX - bounds.left < bounds.width * 0.3) step(-1);
      else if (slide === 8) close();
      else step(1);
    }}>
      {isReceipt ? <Receipt name={username} advance={() => step(1)} /> :
        <Slide slide={slide} name={username} advance={() => step(1)} restart={() => setSlide(0)} close={close} />}
    </div>
    {notice && <button type="button" className="app-notice" onClick={() => setNotice('')}>{notice} ×</button>}
  </div>;
}
