import { useEffect, useRef, useState } from 'react';
import { Check, DownloadSimple, GithubLogo, List, Monitor, Moon, Sun, X } from '@phosphor-icons/react';
import { GITHUB_REPO_URL } from '../shared/releaseTypes.ts';

const LINKS = [
  ['showcase', 'App demos'],
  ['studios', 'Studios'],
  ['engine', 'Architecture'],
] as const;
const THEMES = [
  { id: 'system', label: 'System', icon: Monitor },
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
] as const;
type Theme = typeof THEMES[number]['id'];

export function Navbar({ activeSection, homePath }: { activeSection: string; homePath: string }) {
  const [panel, setPanel] = useState<'nav' | 'theme' | null>(null);
  const [theme, setTheme] = useState<Theme>(() =>
    THEMES.find(({ id }) => id === document.documentElement.dataset.theme)?.id ?? 'system',
  );
  const header = useRef<HTMLElement>(null);
  const themeButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const ThemeIcon = THEMES.find(({ id }) => id === theme)!.icon;

  useEffect(() => {
    const scheme = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && scheme.matches);
      const root = document.documentElement;
      root.dataset.theme = theme;
      root.dataset.scheme = dark ? 'dark' : 'light';
      const meta = document.querySelector<HTMLMetaElement>('meta[name=theme-color]');
      if (meta) meta.content = dark ? '#0D1117' : '#F1F5F9';
    };
    apply();
    scheme.addEventListener('change', apply);
    return () => scheme.removeEventListener('change', apply);
  }, [theme]);

  useEffect(() => {
    if (!panel) return;
    const dismiss = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setPanel(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      (panel === 'theme' ? themeButton : menuButton).current?.focus();
      setPanel(null);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [panel]);

  function chooseTheme(next: Theme) {
    setTheme(next);
    try { localStorage.setItem('mochiku-theme', next); } catch { /* Session only. */ }
    setPanel(null);
    themeButton.current?.focus();
  }

  const links = LINKS.map(([id, label]) => (
    <a key={id} href={homePath + '#' + id} onClick={() => setPanel(null)}
      aria-current={activeSection === id ? 'location' : undefined}>
      {label}
    </a>
  ));
  const github = (
    <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer"
      onClick={() => setPanel(null)}>
      <GithubLogo size={18} weight="fill" aria-hidden="true" /> GitHub
    </a>
  );

  return (
    <header ref={header} className="masthead">
      <div className="wrap bar">
        <a className="brand" href={homePath + '#top'} aria-label="Mochiku home" onClick={() => setPanel(null)}>
          <img src="/media/mochiku.png" width="36" height="36" alt="" />
          Mochiku <span lang="ja">餅ク</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary">{links}{github}</nav>
        <div className="header-tools">
          <div className="theme-picker">
            <button className="icon-btn" ref={themeButton} aria-controls="theme-options"
              aria-label={'Appearance: ' + theme} aria-expanded={panel === 'theme'}
              onClick={() => setPanel(panel === 'theme' ? null : 'theme')}>
              <ThemeIcon size={21} aria-hidden="true" />
            </button>
            <div id="theme-options" role="group" aria-label="Appearance" hidden={panel !== 'theme'}>
              {THEMES.map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => chooseTheme(id)} aria-pressed={theme === id}>
                  <Icon size={18} aria-hidden="true" /> {label}
                  {theme === id && <Check size={16} weight="bold" aria-hidden="true" />}
                </button>
              ))}
            </div>
          </div>
          <a className="button primary compact" href={homePath + '#download'} onClick={() => setPanel(null)}
            aria-current={activeSection === 'download' ? 'location' : undefined}>
            <DownloadSimple size={17} aria-hidden="true" /> Download
          </a>
          <button className="icon-btn menu-toggle" ref={menuButton} aria-label="Navigation menu"
            aria-expanded={panel === 'nav'} aria-controls="mobile-nav"
            onClick={() => setPanel(panel === 'nav' ? null : 'nav')}>
            {panel === 'nav' ? <X size={22} aria-hidden="true" /> : <List size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" hidden={panel !== 'nav'}>{links}{github}</nav>
    </header>
  );
}
