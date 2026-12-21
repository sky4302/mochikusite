import { useEffect, useState } from 'react';
import { BookOpen, Books, ChartBar, Receipt, Scissors, SquaresFour } from '@phosphor-icons/react';
import { avatar, type Navigate } from './model.ts';
import { Icon } from './Icon.tsx';

const stamps = ['First Page', 'Bookworm', 'Grand Archivist', 'Week Streak', 'Monthly Habit', 'Night Owl', 'Marathoner', 'Series Finisher'];
const symbols = [BookOpen, Books, SquaresFour];
const statuses = { front: '', back: 'TAP TO SCAN & UNLOCK RECAP', scan: 'SCANNING BARCODE...', verified: 'OPENING RECAP...' };

// Code 128-B run widths for the fixed sample ID, including start B, checksum 54 and stop.
const widths = '2112141131231323113121132122222232111231222232112231122122221221322122221232211232212122222122221231221231222211322211322122223211222132122232113111232331112';
let width = 0;
const bars = Array.from(widths, (digit, i) => {
  const x = width;
  width += Number(digit);
  return i % 2 ? null : <rect key={i} x={x} width={digit} height="70" />;
});

interface PassportProps {
  name: string;
  rename: (name: string) => void;
  navigate: Navigate;
}

export function Passport({ name, rename, navigate }: PassportProps) {
  const [face, setFace] = useState<keyof typeof statuses>('front');
  const [editing, setEditing] = useState(false);
  const [badges, setBadges] = useState(stamps.slice(0, 3));
  const [draft, setDraft] = useState(name);
  const [selected, setSelected] = useState(badges);
  const scanning = face === 'scan' || face === 'verified';

  useEffect(() => {
    if (face !== 'scan') return;
    const timer = window.setTimeout(() => setFace('verified'), 1050);
    return () => clearTimeout(timer);
  }, [face]);
  useEffect(() => {
    if (face !== 'verified') return;
    const timer = window.setTimeout(() => navigate('story'), 1150);
    return () => clearTimeout(timer);
  }, [face, navigate]);

  return <div className="app-scroll profile">
    <div className="passport-head dotted">
      <div className="app-head">
        <span>Hello again, {name}!<small>Mochiku Manga Profile</small></span>
        <button className="edit-profile" onClick={() => {
          setDraft(name);
          setSelected(badges);
          setEditing(true);
          setFace('front');
        }}><Icon name="edit" size={13} />Edit Profile</button>
      </div>
      <div className={'passport-stage' + (face !== 'front' ? ' turned dotted' : '')}>
        {face !== 'front' && <button className="back-close" aria-label="Close passport" onClick={() => setFace('front')}>
          <Icon name="close" size={24} />
        </button>}
        <div className="passport-card" data-face={face}>
          <div className="passport-front" inert={face !== 'front'}>
            <button className="card-flip" onClick={() => setFace('back')} aria-label="Flip Reader Passport">
              <span>PROFILE USR#61280033952</span>
              <span className="card-owner">
                <img className="reader-avatar" src={avatar} alt="" />
                <span>ID CARD OF<strong>{name}</strong><small>joined at 10 Nov 2026</small></span>
              </span>
              <span>TAP CARD TO FLIP &gt;</span>
              <span className="stamp-line">
                {badges.map(stamp => {
                  const Mark = symbols[stamps.indexOf(stamp) % symbols.length];
                  return <span key={stamp} title={stamp}><Mark size={15} />{stamp}</span>;
                })}
              </span>
              <span className="card-spine">Reader's CARD</span>
            </button>
            <button className="card-pencil" aria-label="Edit reader card" onClick={() => {
              setSelected(badges);
              setDraft(name);
              setEditing(true);
            }}><Icon name="edit" size={13} /></button>
          </div>
          <button className="passport-back" inert={face === 'front'} aria-disabled={scanning}
            onClick={() => { if (face === 'back') setFace('scan'); }}>
            <span className="barcode">
              <svg viewBox={'0 0 ' + width + ' 70'} preserveAspectRatio="none" fill="currentColor" aria-hidden="true">{bars}</svg>
              {face === 'scan' && <i />}
              {face === 'verified' && <strong>✓ VERIFIED</strong>}
            </span>
            <span>MFY 2026 - 11  0033 952</span>
            <b aria-live="polite">{statuses[face]}</b>
            <span className="card-spine">Reader's CARD</span>
          </button>
        </div>
      </div>
    </div>
    <div className="profile-links">
      <button onClick={() => navigate('story')}><ChartBar size={23} /><span>10h 0m<small>This Month · 294 ch read</small></span>View Stats →</button>
      <button onClick={() => navigate('receipt')}><Receipt size={22} />Thermal Receipt</button>
      <button onClick={() => navigate('grid')}><SquaresFour size={22} />Manga 3×3</button>
      <button onClick={() => navigate('print')}><Scissors size={22} />Panel Print</button>
    </div>
    {editing && <form className="profile-edit" onSubmit={e => {
      e.preventDefault();
      rename(draft.trim() || 'Reader');
      setBadges(selected);
      setEditing(false);
    }}>
      <div className="app-head"><span>Edit Profile</span>
        <button type="button" aria-label="Close editor" onClick={() => setEditing(false)}><Icon name="close" /></button>
      </div>
      <label>ID CARD OF<input maxLength={14} value={draft} onChange={e => setDraft(e.target.value)} /></label>
      <span>Passport Stamps · {selected.length}/3</span>
      {stamps.map(stamp => <label key={stamp}>{stamp}
        <input type="checkbox" checked={selected.includes(stamp)} disabled={selected.length === 3 && !selected.includes(stamp)}
          onChange={e => setSelected(e.target.checked ? [...selected, stamp] : selected.filter(s => s !== stamp))} />
      </label>)}
      <button className="solid">Save</button>
    </form>}
  </div>;
}
