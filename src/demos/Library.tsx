import { useRef, useState } from 'react';
import { Icon } from './Icon.tsx';
import { covers } from './model.ts';

const sources = ['Picks', 'Local Source', 'Demo Catalog'];
const picks = [[0, 1, 2, 3, 4], [8, 0, 6, 3, 5], [5, 7, 4, 2, 1]];
interface LibraryProps {
  favorites: number[];
  toggle: (id: number) => void;
  read: (id: number) => void;
  showResume: boolean;
  toggleResume: () => void;
}

export function Library({ favorites, toggle, read, showResume, toggleResume }: LibraryProps) {
  const [source, setSource] = useState(0);
  const [active, setActive] = useState(0);
  const [offset, setOffset] = useState(0);
  const [menu, setMenu] = useState('');
  const [query, setQuery] = useState('');
  const startX = useRef(0);
  const selection = picks[source];
  const featured = selection[active];
  const genre = covers[featured].genre;
  const step = (by: number) => setActive(i => (i + by + selection.length) % selection.length);
  const chooseSource = (i: number) => { setActive(0); setSource(i); };
  const shelf = covers.map((_, i) => (featured + i + 1) % covers.length)
    .filter(id => id !== featured && covers[id].title.toLowerCase().includes(query.toLowerCase()))
    .slice(0, query ? 9 : 6);

  return <div className="app-scroll library">
    <div className="app-head">
      <span>Library <small>{623 + favorites.length}</small></span>
      <button aria-label="Search library" aria-pressed={menu === 'search'}
        onClick={() => { setQuery(''); setMenu(menu === 'search' ? '' : 'search'); }}>
        <Icon name="search" />
      </button>
    </div>
    <div className="source-row">
      {sources.map((name, i) => <button key={name} aria-pressed={source === i} onClick={() => chooseSource(i)}>{name}</button>)}
      <button aria-label="Refresh picks" onClick={() => step(1)}><Icon name="refresh" size={17} /></button>
      <button aria-label="Spotlight settings" aria-expanded={menu === 'settings'}
        onClick={() => { setQuery(''); setMenu(menu === 'settings' ? '' : 'settings'); }}>
        <Icon name="settings" size={18} />
      </button>
    </div>
    {menu === 'settings' && <label className="app-setting">Continue Reading
      <input type="checkbox" checked={showResume} onChange={toggleResume} /></label>}
    {menu === 'search' && <input className="app-setting" aria-label="Search picks" placeholder="Search library"
      value={query} onChange={e => setQuery(e.target.value)} />}
    {!query && <div className="spotlight" aria-label="Spotlight picks" role="group" tabIndex={0}
      onKeyDown={e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          step(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onPointerDown={e => {
        startX.current = e.clientX;
        if (!(e.target as HTMLElement).closest('button')) e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const dx = e.clientX - startX.current;
        setOffset(Math.max(-300, Math.min(300, dx)));
      }}
      onPointerUp={e => {
        const dx = e.clientX - startX.current;
        if (e.currentTarget.hasPointerCapture(e.pointerId) && Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
        setOffset(0);
      }}
      onPointerCancel={() => setOffset(0)}>
      {selection.map((id, i) => {
        const book = covers[id];
        const distance = (i - active + 7) % 5 - 2;
        const saved = favorites.includes(id);
        return <div key={id} className="pick" inert={i !== active} style={{
          transform: 'translateX(' + (distance * 354 + offset) + 'px)',
          transition: offset || Math.abs(distance) === 2 ? 'none' : undefined,
        }}>
          <img draggable={false} src={book.src} alt="" loading="lazy" />
          <div className="pick-badges">
            <b>#{(i + 2) % 5 + 1} {book.genre.toUpperCase()}</b>
            <div>{selection.map((key, j) => <button key={key} aria-label={'Show ' + covers[key].title}
              aria-pressed={i === j} onClick={() => setActive(j)} />)}</div>
          </div>
          <strong>{book.title}</strong><small>{book.genre}</small>
          <div className="pick-buttons">
            <button onClick={() => read(id)}><Icon name="play" size={16} />Read Now</button>
            <button aria-pressed={saved} onClick={() => toggle(id)}>
              <Icon name={saved ? 'check' : 'plus'} size={16} />{saved ? 'In Library' : 'Favorite'}
            </button>
          </div>
        </div>;
      })}
    </div>}
    <div className="shelf-title">
      <strong>{query ? 'Library' : 'Best Picks · ' + genre}</strong>
      {!query && <><small>Taste Match</small><button onClick={() => chooseSource(source === 1 ? 2 : 1)}>
        {source === 1 ? 'Demo Catalog' : 'Local Source'} →</button></>}
    </div>
    <div className="pick-shelf">
      {(query && covers[featured].title.toLowerCase().includes(query.toLowerCase()) ? [featured, ...shelf] : shelf)
        .map(id => <button key={id} onClick={() => read(id)}>
          <img src={covers[id].src} alt="" draggable={false} loading="lazy" />{covers[id].title}
        </button>)}
    </div>
  </div>;
}
