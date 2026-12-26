import { useRef, useState } from 'react';
import { covers, reads, type Mode, type Navigate } from './model.ts';
import { Icon } from './Icon.tsx';
import { Library } from './Library.tsx';
import { Passport } from './Passport.tsx';
import { Recap } from './Recap.tsx';
import { Studio } from './Studio.tsx';

type NavTabId = 'library' | 'updates' | 'history' | 'browse' | 'more';

const dock = [
  { id: 'library', name: 'Library', icon: 'navLib' },
  { id: 'updates', name: 'Updates', icon: 'navUpd' },
  { id: 'history', name: 'History', icon: 'navHis' },
  { id: 'browse', name: 'Browse', icon: 'navBro' },
  { id: 'more', name: 'More', icon: 'navMore' },
] as const;

function Dock({ activeTab, onSelect }: { activeTab: NavTabId; onSelect: (tab: NavTabId) => void }) {
  const [hover, setHover] = useState<number | null>(null);
  const active = hover ?? dock.findIndex(tab => tab.id === activeTab);

  function position(node: HTMLElement, x: number) {
    const bounds = node.getBoundingClientRect();
    return Math.max(0, Math.min(dock.length - 1, Math.floor((x - bounds.left) / bounds.width * dock.length)));
  }

  return <nav className="app-dock glass" aria-label="Mochiku bottom navigation"
    onPointerDown={e => {
      e.currentTarget.setPointerCapture(e.pointerId);
      setHover(position(e.currentTarget, e.clientX));
    }}
    onPointerMove={e => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) setHover(position(e.currentTarget, e.clientX));
    }}
    onPointerCancel={() => setHover(null)}
    onPointerUp={e => {
      if (hover !== null) onSelect(dock[position(e.currentTarget, e.clientX)].id);
      setHover(null);
    }}>
    <div className="app-dock-track">
      <span className="app-dock-pill" style={{ transform: 'translateX(' + active * 100 + '%)' }} aria-hidden="true" />
      {dock.map(({ id, name, icon }, i) =>
        <button key={id} type="button" aria-current={activeTab === id ? 'page' : undefined} data-highlight={active === i}
          aria-label={name} onClick={() => onSelect(id)}>
          <Icon name={icon} size={18} />
          <small>{name}</small>
        </button>)}
    </div>
  </nav>;
}

function Resume({ index, open, dismiss }: { index: number; open: () => void; dismiss: () => void }) {
  const start = useRef(0);
  const dragged = useRef(false);
  const [offset, setOffset] = useState(0);
  const book = covers[index];

  return <button type="button" className="continue-pill glass" aria-label={'Continue reading ' + book.title}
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
    {book.src ? <img src={book.src} alt="" draggable={false} /> : null}
    <span>{book.title}<small>Ch. 1 · Page 1</small></span>
    <i><Icon name="play" size={14} /></i>
  </button>;
}

function SubTabScreen({ tab, read }: { tab: 'updates' | 'history' | 'browse'; read: (id: number) => void }) {
  if (tab === 'updates') {
    return <div className="app-scroll subtab">
      <div className="app-head"><span>Updates</span></div>
      <div className="subtab-label">Today</div>
      <div className="subtab-list">
        {reads.slice(0, 4).map((item, i) => <button key={item.title} type="button" className="subtab-row" onClick={() => read(i)}>
          {item.src ? <img src={item.src} alt="" /> : null}
          <div><strong>{item.title}</strong><small>Chapter {item.chapters + 1} · {item.time} ago</small></div>
          <Icon name="download" size={16} />
        </button>)}
      </div>
    </div>;
  }
  if (tab === 'history') {
    return <div className="app-scroll subtab">
      <div className="app-head"><span>History</span></div>
      <div className="subtab-label">Today</div>
      <div className="subtab-list">
        {reads.map((item, i) => <button key={item.title} type="button" className="subtab-row" onClick={() => read(i)}>
          {item.src ? <img src={item.src} alt="" /> : null}
          <div><strong>{item.title}</strong><small>Ch. {i === 0 ? 1 : item.chapters} · Page 1</small></div>
          <Icon name="play" size={14} />
        </button>)}
      </div>
    </div>;
  }
  return <div className="app-scroll subtab">
    <div className="app-head"><span>Browse</span></div>
    <div className="subtab-label">Local &amp; Demo Sources</div>
    <div className="subtab-list">
      {['Local Source', 'Demo Catalog'].map((srcName, i) => <div key={srcName} className="subtab-row static">
        <div className="subtab-badge"><Icon name="navBro" size={16} /></div>
        <div><strong>{srcName}</strong><small>{i === 0 ? 'On-device library archive' : 'Fictional showcase catalog'}</small></div>
      </div>)}
    </div>
  </div>;
}

export function Phone({ mode, navigate }: { mode: Mode; navigate: Navigate }) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [resume, setResume] = useState<number | null>(0);
  const [reading, setReading] = useState<Mode | null>(null);
  const [username, setUsername] = useState('Reader');
  const [origin, setOrigin] = useState<Mode>('library');
  const [subTab, setSubTab] = useState<'updates' | 'history' | 'browse' | null>(null);
  const [prevMode, setPrevMode] = useState<Mode>(mode);

  if (mode !== prevMode) {
    setPrevMode(mode);
    if (subTab !== null) setSubTab(null);
  }

  const enter: Navigate = id => {
    setOrigin(mode);
    setSubTab(null);
    navigate(id);
  };
  const close = () => navigate(origin);

  if (mode === 'story' || mode === 'receipt') {
    return <Recap key={mode} first={mode === 'receipt' ? 7 : 0} username={username} close={close} />;
  }
  if (mode === 'grid' || mode === 'print') return <Studio key={mode} kind={mode} close={close} />;

  const activeTab: NavTabId = subTab ?? (mode === 'passport' ? 'more' : 'library');
  const handleSelectTab = (tab: NavTabId) => {
    if (tab === 'library') {
      setSubTab(null);
      if (mode !== 'library') enter('library');
    } else if (tab === 'more') {
      setSubTab(null);
      if (mode !== 'passport') enter('passport');
    } else {
      setSubTab(tab);
    }
  };

  const book = resume !== null ? covers[resume] : null;
  const openBook = (id: number) => {
    setResume(id);
    setReading(mode);
  };

  return <>
    {subTab ? <SubTabScreen tab={subTab} read={openBook} /> : (
      mode === 'library'
        ? <Library favorites={favorites} toggle={id => setFavorites(previous => previous.includes(id)
            ? previous.filter(item => item !== id) : [...previous, id])}
            showResume={resume !== null} toggleResume={() => setResume(resume === null ? 0 : null)}
            read={openBook} />
        : <Passport name={username} rename={setUsername} navigate={enter} />
    )}
    {resume !== null && <Resume index={resume} open={() => setReading(mode)} dismiss={() => setResume(null)} />}
    <Dock activeTab={activeTab} onSelect={handleSelectTab} />
    {reading === mode && book && <div className="cover-reader" role="group" aria-label="Reader preview">
      <div className="app-head">
        <button type="button" aria-label="Close reader" onClick={() => setReading(null)}><Icon name="close" /></button>
        <span>{book.title}</span>
      </div>
      {book.src ? <img src={book.src} alt={book.title + ' cover'} /> : null}
      <span>Ch. 1 · Page 1</span>
    </div>}
  </>;
}
