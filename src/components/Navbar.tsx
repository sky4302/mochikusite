import { useEffect, useState } from 'react';
import { GithubLogo, List, X } from '@phosphor-icons/react';
import { GITHUB_REPO_URL } from '../shared/releaseTypes.ts';

const NAV_LINKS = [
  { id: 'showcase', label: 'Spotlight', href: '#showcase' },
  { id: 'studios', label: 'Studios', href: '#studios' },
  { id: 'engine', label: 'Architecture', href: '#engine' },
  { id: 'download', label: 'Download', href: '#download' },
];

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/[0.06] bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/#top"
          aria-label="Mochiku home"
          className="flex items-center gap-2.5 rounded-lg py-1 pr-1 text-[#fcfdff]"
        >
          <img
            src="/media/mochiku.png"
            alt="Mochiku icon"
            width={28}
            height={28}
            className="h-7 w-7 rounded-lg border border-white/[0.14] object-cover"
          />
          <span className="font-display text-[15px] font-medium tracking-tight text-[#fcfdff]">
            Mochiku
          </span>
          <span className="font-mono text-xs text-[#888e90]">餅ク</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={`/${item.href}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium tracking-[0.01em] transition-colors duration-200 ${
                  isActive ? 'text-[#fcfdff]' : 'text-white/65 hover:text-[#fcfdff]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    className="absolute inset-x-0 -bottom-[2px] h-[1px] bg-[#3b9eff]"
                    aria-hidden="true"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-white/[0.14] bg-black px-3.5 text-sm font-medium text-[#fcfdff] transition-all duration-200 hover:bg-[#101012] active:scale-[0.98] sm:inline-flex"
          >
            <GithubLogo size={16} weight="regular" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href="/#download"
            className="hairline-elevated inline-flex h-9 items-center rounded-lg px-3.5 text-sm font-medium text-[#fcfdff] whitespace-nowrap transition-all duration-200 hover:border-white/25 active:scale-[0.98]"
          >
            Download APK
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.14] bg-[#0a0a0c] text-[#fcfdff] transition-colors duration-200 hover:border-white/25 lg:hidden"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <List size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-b border-white/[0.06] bg-black px-4 py-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors duration-200 hover:bg-[#101012] hover:text-[#fcfdff] ${
                    isActive ? 'bg-[#101012] text-[#fcfdff]' : 'text-white/80'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-white/80 transition-colors duration-200 hover:bg-[#101012] hover:text-[#fcfdff]"
            >
              <GithubLogo size={16} aria-hidden="true" />
              <span>GitHub repository</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
