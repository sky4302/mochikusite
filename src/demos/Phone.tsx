import { useRef, useState } from 'react';
import { Books, ChartBar, Scissors, SquaresFour } from '@phosphor-icons/react';
import { covers, type Mode, type Navigate } from './model.ts';
import { Icon } from './Icon.tsx';
import { Library } from './Library.tsx';
import { Passport } from './Passport.tsx';
import { Recap } from './Recap.tsx';
import { Studio } from './Studio.tsx';

const dock = [
  { mode: 'library', name: 'Library', icon: Books },
  { mode: 'grid', name: 'Manga 3×3', icon: SquaresFour },
  { mode: 'story', name: 'Story Recap', icon: ChartBar },
  { mode: 'print', name: 'Panel Print', icon: Scissors },
  { mode: 'passport', name: 'Profile', icon: () => <Icon name="more" /> },
] as const;

function Dock({ mode, navigate }: { mode: Mode; navigate: Navigate }) {
  const [hover, setHover] = useState<number | null>(null);
  const active = hover ?? dock.findIndex(tab => tab.mode === mode);
  function position(node: HTMLElement, x: number) {
    const bounds = node.getBoundingClientRect();
    return Math.max(0, Math.min(dock.length - 1, Math.floor((x - bounds.left) / bounds.width * dock.length)));
  }
  return <nav className="app-dock glass" aria-label="Mochiku capsule dock"
    onPointerDown={e => {
      e.currentTarget.setPointerCapture(e.pointerId);
      setHover(position(e.currentTarget, e.clientX));
    }}
    onPointerMove={e => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) setHover(position(e.currentTarget, e.clientX));
    }}
    onPointerCancel={() => setHover(null)}
    onPointerUp={e => {
      if (hover !== null) navigate(dock[position(e.currentTarget, e.clientX)].mode);
      setHover(null);
    }}>
    <span style={{ transform: 'translateX(' + active * 100 + '%)' }} />
    {dock.map(({ mode: id, name, icon: Tab }, i) =>
      <button key={id} aria-current={mode === id ? 'page' : undefined} data-highlight={active === i}
        aria-label={name} onClick={() => navigate(id)}><Tab size={24} /></button>)}
  </nav>;
}

function Resume({ index, open, dismiss }: { index: number; open: () => void; dismiss: () => void }) {
  const start = useRef(0);
  const dragged = useRef(false);
  const [offset, setOffset] = useState(0);
  const book = covers[index];

  return <button className="continue-pill glass" aria-label={'Continue reading ' + book.title}
    style={{ transform: 'translateX(' + offset + 'px)', opacity: 1 - Math.min(0.85, Math.abs(offset) / 185) }}
    onPointerDown={e => {
      e.currentTarget.setPointerCapture(e.pointerId);
      start.current = e.clientX;
      dragged.current = false;
    }}
    onPointerMove={e => {
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
      const dx = e.clientX - start.current;
      if (Math.abs(dx) > 5) dragged.current = true;
      setOffset(dx);
    }}
    onPointerUp={e => {
      if (Math.abs(e.clientX - start.current) > 60) dismiss();
      setOffset(0);
    }}
    onPointerCancel={() => setOffset(0)}
    onKeyDown={e => { if (e.key === 'Delete') dismiss(); }}
    onClick={e => { if (!e.detail || !dragged.current) open(); }}>
    <img src={book.src} alt="" draggable={false} />
    <span>{book.title}<small>Ch. 1 · Pg 1</small></span>
    <i><Icon name="play" size={16} /></i>
  </button>;
}

export function Phone({ mode, navigate }: { mode: Mode; navigate: Navigate }) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [resume, setResume] = useState<number | null>(0);
  const [reading, setReading] = useState<Mode | null>(null);
  const [username, setUsername] = useState('Reader');
  const [origin, setOrigin] = useState<Mode>('library');
  const enter: Navigate = id => {
    setOrigin(mode);
    navigate(id);
  };
  const close = () => navigate(origin);

  if (mode === 'story' || mode === 'receipt') {
    return <Recap key={mode} first={mode === 'receipt' ? 7 : 0} username={username} close={close} />;
  }
  if (mode === 'grid' || mode === 'print') return <Studio key={mode} kind={mode} close={close} />;

  const book = resume !== null ? covers[resume] : null;
  return <>
    {mode === 'library'
      ? <Library favorites={favorites} toggle={id => setFavorites(previous => previous.includes(id)
          ? previous.filter(item => item !== id) : [...previous, id])}
          showResume={resume !== null} toggleResume={() => setResume(resume === null ? 0 : null)}
          read={id => { setResume(id); setReading(mode); }} />
      : <Passport name={username} rename={setUsername} navigate={enter} />}
    {resume !== null && <Resume index={resume} open={() => setReading(mode)} dismiss={() => setResume(null)} />}
    <Dock mode={mode} navigate={enter} />
    {reading === mode && book && <div className="cover-reader" role="group" aria-label="Reader preview">
      <div className="app-head">
        <button aria-label="Close reader" onClick={() => setReading(null)}><Icon name="close" /></button>
        {book.title}
      </div>
      <img src={book.src} alt={book.title + ' cover'} />
      <span>Ch. 1 · Pg 1</span>
    </div>}
  </>;
}
