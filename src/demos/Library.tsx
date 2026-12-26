import { useRef, useState } from 'react';
import { Icon } from './Icon.tsx';
import { covers } from './model.ts';

const sources = ['Library Picks', 'Local Source', 'Demo Catalog', 'More...'];
const picks = [
  [0, 1, 2, 3, 4],
  [8, 0, 6, 3, 5],
  [5, 7, 4, 2, 1],
  [2, 6, 0, 7, 8],
];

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
  const [menu, setMenu] = useState<'search' | 'filter' | 'overflow' | 'settings' | ''>('');
  const [query, setQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState<string>('All');
  const startX = useRef(0);

  const selection = picks[source] ?? picks[0];
  const featured = selection[active];
  const genre = covers[featured].genre;
  const step = (by: number) => setActive(i => (i + by + selection.length) % selection.length);
  const chooseSource = (i: number) => {
    setActive(0);
    setSource(i);
  };

  const filteredIds = covers
    .map((_, i) => i)
    .filter(id => {
      const book = covers[id];
      const matchesQuery = book.title.toLowerCase().includes(query.toLowerCase());
      const matchesGenre = genreFilter === 'All' || book.genre === genreFilter;
      return matchesQuery && matchesGenre;
    });

  const shelfOrder = covers.map((_, i) => (featured + i) % covers.length);
  const shelf = (query || genreFilter !== 'All'
    ? filteredIds
    : shelfOrder.slice(0, 6)
  );
  const libraryPeek = covers.slice(6, 9);
  const genres = ['All', 'Fantasy', 'Adventure', 'Slice of Life', 'Mystery', 'Action'];
  const badgeSourceLabel = source === 0 || source === 3 ? 'Local Source' : sources[source];

  return <div className="app-scroll library">
    <div className="app-head">
      <span>Library <small>{623 + favorites.length}</small></span>
      <div className="library-toolbar-actions">
        <button type="button" aria-label="Search library" aria-pressed={menu === 'search'}
          onClick={() => { setQuery(''); setMenu(menu === 'search' ? '' : 'search'); }}>
          <Icon name="search" size={18} />
        </button>
        <button type="button" aria-label="Filter library" aria-pressed={menu === 'filter'}
          onClick={() => setMenu(menu === 'filter' ? '' : 'filter')}>
          <Icon name="filter" size={18} />
        </button>
        <button type="button" aria-label="More library options" aria-expanded={menu === 'overflow'}
          onClick={() => setMenu(menu === 'overflow' ? '' : 'overflow')}>
          <Icon name="dots" size={18} />
        </button>
      </div>
    </div>

    {menu === 'overflow' && <div className="library-overflow" role="menu">
      <button type="button" onClick={() => { step(1); setMenu(''); }}>Update library</button>
      <button type="button" onClick={() => { read((featured + 1) % covers.length); setMenu(''); }}>Open random manga</button>
      <button type="button" onClick={() => { toggleResume(); setMenu(''); }}>
        {showResume ? 'Hide Continue Reading' : 'Show Continue Reading'}
      </button>
    </div>}

    <div className="source-row">
      <div className="source-chips">
        {sources.map((name, i) => <button key={name} type="button" aria-pressed={source === i}
          onClick={() => chooseSource(i === 3 ? (source === 3 ? 0 : 3) : i)}>
          {i === 0 && <Icon name="bookmark" size={12} />}
          {name}
        </button>)}
      </div>
      <button type="button" aria-label="Refresh picks" onClick={() => step(1)}><Icon name="refresh" size={17} /></button>
      <button type="button" aria-label="Spotlight settings" aria-expanded={menu === 'settings'}
        onClick={() => { setQuery(''); setMenu(menu === 'settings' ? '' : 'settings'); }}>
        <Icon name="settings" size={17} />
      </button>
    </div>

    {menu === 'settings' && <label className="app-setting">Continue Reading
      <input type="checkbox" checked={showResume} onChange={toggleResume} /></label>}
    {menu === 'search' && <input className="app-setting" aria-label="Search picks" placeholder="Search library"
      value={query} onChange={e => setQuery(e.target.value)} />}
    {menu === 'filter' && <div className="source-chips" style={{ padding: '0 16px 12px' }}>
      {genres.map(g => <button key={g} type="button" aria-pressed={genreFilter === g} onClick={() => setGenreFilter(g)}>{g}</button>)}
    </div>}

    {!query && genreFilter === 'All' && <div className="spotlight" aria-label="Spotlight picks" role="group" tabIndex={0}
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
          transform: 'translateX(' + (distance * 366 + offset) + 'px)',
          transition: offset || Math.abs(distance) === 2 ? 'none' : undefined,
        }}>
          {book.src ? <img draggable={false} src={book.src} alt="" loading="eager" decoding="async" /> : null}
          <div className="pick-badges">
            <b>#{(i + 2) % 5 + 1} {book.genre.toUpperCase()}</b>
            <div>{selection.map((key, j) => <button key={key} type="button" aria-label={'Show ' + covers[key].title}
              aria-pressed={i === j} onClick={() => setActive(j)} />)}</div>
          </div>
          <strong>{book.title}</strong>
          <small>{book.genre} · {book.chapters} chapters</small>
          <div className="pick-buttons">
            <button type="button" onClick={() => read(id)}><Icon name="play" size={14} />Read Now</button>
            <button type="button" aria-pressed={saved} onClick={() => toggle(id)}>
              <Icon name={saved ? 'check' : 'plus'} size={14} />{saved ? 'In Library' : 'Favorite'}
            </button>
          </div>
        </div>;
      })}
    </div>}

    <div className="shelf-title">
      <strong>{query || genreFilter !== 'All' ? 'Filtered Library' : 'Best Picks · ' + genre}</strong>
      {!query && genreFilter === 'All' && <>
        <small>✦ Taste Match</small>
        <button type="button" onClick={() => chooseSource(source === 1 ? 2 : 1)}>{badgeSourceLabel} →</button>
      </>}
    </div>

    <div className="pick-shelf">
      {shelf.map(id => {
        const item = covers[id];
        return <button key={id} type="button" onClick={() => read(id)}>
          {item.src ? <img src={item.src} alt="" draggable={false} loading="eager" /> : null}
          <strong>{item.title}</strong>
          <small>{item.genre}</small>
        </button>;
      })}
    </div>

    <div className="library-divider" />
    <div className="library-peek-label">All Library · {623 + favorites.length}</div>
    <div className="library-peek-row">
      {libraryPeek.map((item, idx) => <button key={item.title} type="button" onClick={() => read(idx + 6)}>
        {item.src ? <img src={item.src} alt="" draggable={false} loading="lazy" /> : null}
        <span>{item.title}</span>
      </button>)}
    </div>
  </div>;
}
