import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { BookOpen, Books, SquaresFour } from '@phosphor-icons/react';
import { avatar, type Navigate } from './model.ts';
import { Icon } from './Icon.tsx';

const stamps = ['First Page', 'Bookworm', 'Grand Archivist', 'Week Streak', 'Monthly Habit', 'Night Owl', 'Marathoner', 'Series Finisher'];
const symbols = [BookOpen, Books, SquaresFour];
const statuses = { front: '', back: 'SCRATCH FOIL TO SCAN', scan: 'SCANNING BARCODE...', verified: 'VERIFIED · OPENING RECAP...' };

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
  const [downloadedOnly, setDownloadedOnly] = useState(false);
  const [incognitoMode, setIncognitoMode] = useState(false);
  const [notice, setNotice] = useState('');
  const [scratchPct, setScratchPct] = useState(0);
  const scratchedRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    if (face !== 'scan') return;
    const timer = window.setTimeout(() => setFace('verified'), 1050);
    return () => clearTimeout(timer);
  }, [face]);

  useEffect(() => {
    if (face !== 'verified') return;
    const timer = window.setTimeout(() => navigate('story'), 950);
    return () => clearTimeout(timer);
  }, [face, navigate]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 2200);
    return () => clearTimeout(timer);
  }, [notice]);

  function openBackModal() {
    scratchedRef.current.clear();
    setScratchPct(0);
    setFace('back');
  }

  function triggerScan() {
    if (face !== 'back') return;
    setScratchPct(100);
    setFace('scan');
  }

  function handleFoilScratch(e: PointerEvent<HTMLButtonElement>) {
    if (face !== 'back') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const col = Math.min(7, Math.max(0, Math.floor(((e.clientX - rect.left) / rect.width) * 8)));
    const row = Math.min(2, Math.max(0, Math.floor(((e.clientY - rect.top) / rect.height) * 3)));
    scratchedRef.current.add(row * 8 + col);
    const pct = Math.round((scratchedRef.current.size / 24) * 100);
    setScratchPct(pct);
    if (pct >= 35) triggerScan();
  }

  return <div className="app-scroll profile">
    <div className="passport-head dotted">
      <div className="app-head">
        <span>Hello again, {name}!<small>Mochiku Manga Profile</small></span>
        <button type="button" className="edit-profile" onClick={() => {
          setDraft(name);
          setSelected(badges);
          setEditing(true);
          setFace('front');
        }}><Icon name="edit" size={13} />Edit Profile</button>
      </div>
      <div className={'passport-stage' + (face !== 'front' ? ' turned dotted' : '')}>
        {face !== 'front' && <button type="button" className="back-close" aria-label="Close passport" onClick={() => setFace('front')}>
          <Icon name="close" size={22} />
        </button>}
        <div className="passport-card" data-face={face}>
          <div className="passport-front" inert={face !== 'front'}>
            <div className="card-flip" role="button" tabIndex={face === 'front' ? 0 : -1}
              aria-label="Tap to unlock recap"
              onClick={openBackModal}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openBackModal();
                }
              }}>
              <div className="card-top-row">
                <span className="card-usr">PROFILE USR#61280033952</span>
                <span className="rank-period-pill"><i aria-hidden="true" />SS · Dec</span>
              </div>
              <span className="card-owner">
                {avatar ? <img className="reader-avatar" src={avatar} alt="" loading="eager" decoding="sync" /> : null}
                <span>ID CARD OF<strong>{name}</strong><small>joined at 10 Nov 2026</small></span>
              </span>
              <span className="card-cta">TAP TO UNLOCK RECAP &gt;</span>
              <span className="stamp-line">
                {badges.map(stamp => {
                  const Mark = symbols[stamps.indexOf(stamp) % symbols.length];
                  return <span key={stamp} title={stamp}><Mark size={14} />{stamp}</span>;
                })}
              </span>
              <span className="card-spine">READER&apos;S CARD</span>
            </div>
            <button type="button" className="card-pencil" aria-label="Edit reader card" onClick={e => {
              e.stopPropagation();
              setSelected(badges);
              setDraft(name);
              setEditing(true);
            }}><Icon name="edit" size={12} /></button>
          </div>
          <div className="passport-back" inert={face === 'front'}>
            <div className="barcode">
              <svg viewBox={'0 0 ' + width + ' 70'} preserveAspectRatio="none" fill="currentColor" aria-hidden="true">{bars}</svg>
              <button type="button"
                className={'scratch-foil' + (face !== 'back' ? ' scratched' : '')}
                style={{ opacity: face === 'back' ? Math.max(0.25, 1 - scratchPct / 100) : 0 }}
                aria-label="Scratch foil to verify barcode"
                onPointerDown={e => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  handleFoilScratch(e);
                }}
                onPointerMove={e => {
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) handleFoilScratch(e);
                }}
                onClick={triggerScan}>
                <span>SCRATCH  MOCHIKU  SCRATCH</span>
                <small>MOCHIKU  SCRATCH  MOCHIKU</small>
                <span>SCRATCH  MOCHIKU  SCRATCH</span>
              </button>
              {face === 'scan' && <span className="laser-brackets" aria-hidden="true" />}
              {face === 'scan' && <i aria-hidden="true" />}
              {face === 'verified' && <strong>✓ VERIFIED</strong>}
            </div>
            <span className="barcode-code">MFY 2026 - 11  0033 952</span>
            <b aria-live="polite">{statuses[face]}</b>
            <span className="card-spine">READER&apos;S CARD</span>
          </div>
        </div>
        {face !== 'front' && <div className="passport-prompt">
          {face === 'back' ? <>
            <span>scratch!</span>
            <button type="button" onClick={triggerScan}>TAP TO SKIP</button>
          </> : <span className="scan-status">{face === 'verified' ? '✓ PASSPORT VERIFIED' : 'SCANNING…'}</span>}
        </div>}
      </div>
      <button type="button" className="passport-down" aria-label="Open Story Recap" onClick={openBackModal}>
        <Icon name="arrowDown" size={16} />
      </button>
    </div>

    <div className="more-stats-wrap">
      <button type="button" className="stats-pill-card" onClick={() => navigate('story')}>
        <span className="stats-left">
          <span className="stats-ico"><Icon name="clock" size={18} /></span>
          <span>
            <strong>10h 0m</strong>
            <small>This Month · 294 ch read</small>
          </span>
        </span>
        <span className="stats-cta">View Stats →</span>
      </button>

      <div className="quick-toggle-grid">
        <button type="button" role="switch" aria-checked={downloadedOnly}
          className="quick-toggle-pill" onClick={() => setDownloadedOnly(v => !v)}>
          <div className="qt-top">
            <span className="qt-ico"><Icon name="download" size={15} /></span>
            <span className="qt-switch" aria-hidden="true"><i /></span>
          </div>
          <span>Downloaded only</span>
        </button>
        <button type="button" role="switch" aria-checked={incognitoMode}
          className="quick-toggle-pill" onClick={() => setIncognitoMode(v => !v)}>
          <div className="qt-top">
            <span className="qt-ico"><Icon name="incognito" size={15} /></span>
            <span className="qt-switch" aria-hidden="true"><i /></span>
          </div>
          <span>Incognito mode</span>
        </button>
      </div>

      <div className="more-list">
        <button type="button" className="more-row" onClick={() => setNotice('Download queue is empty')}>
          <span className="more-ico"><Icon name="download" size={16} /></span>
          <span className="more-label">Download queue</span>
          <small>Empty</small>
        </button>
        <button type="button" className="more-row" onClick={() => setNotice('Categories · Default')}>
          <span className="more-ico"><Icon name="tag" size={16} /></span>
          <span className="more-label">Categories</span>
          <Icon name="chevronRight" size={15} />
        </button>
        <button type="button" className="more-row" onClick={() => navigate('story')}>
          <span className="more-ico"><Icon name="stats" size={16} /></span>
          <span className="more-label">Statistics</span>
          <Icon name="chevronRight" size={15} />
        </button>
        <button type="button" className="more-row" onClick={() => setNotice('Local storage · 1.2 GB free')}>
          <span className="more-ico"><Icon name="storage" size={16} /></span>
          <span className="more-label">Data and storage</span>
          <Icon name="chevronRight" size={15} />
        </button>
        <button type="button" className="more-row" onClick={() => setNotice('Settings · OLED theme active')}>
          <span className="more-ico"><Icon name="cog" size={16} /></span>
          <span className="more-label">Settings</span>
          <Icon name="chevronRight" size={15} />
        </button>
      </div>
    </div>

    {notice && <span role="status" className="app-notice">{notice}</span>}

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
