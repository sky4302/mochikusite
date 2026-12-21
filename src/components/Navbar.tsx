import { useState } from 'react';
import { GithubLogo, List, X } from '@phosphor-icons/react';
import { GITHUB_REPO_URL } from '../shared/releaseTypes.ts';

const NAV_LINKS = [
  { label: 'Spotlight', href: '#showcase' },
  { label: 'Studios', href: '#studios' },
  { label: 'Architecture', href: '#engine' },
  { label: 'Download', href: '#download' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/[0.06] bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5 text-[#fcfdff] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#fcfdff]">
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
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-[0.01em] text-white/70 transition-colors hover:text-[#fcfdff]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-white/[0.14] bg-black px-3.5 text-sm font-medium text-[#fcfdff] transition-colors hover:bg-[#101012] sm:inline-flex"
          >
            <GithubLogo size={16} weight="regular" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href="#download"
            className="inline-flex h-9 items-center rounded-lg border border-white/[0.14] bg-[#101012] px-3.5 text-sm font-medium text-[#fcfdff] whitespace-nowrap transition-transform hover:border-white/25 active:-translate-y-[1px]"
          >
            Download APK
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.14] bg-[#0a0a0c] text-[#fcfdff] lg:hidden"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <List size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-b border-white/[0.06] bg-black px-4 py-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-white/80 hover:bg-[#101012] hover:text-[#fcfdff]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-white/80 hover:bg-[#101012] hover:text-[#fcfdff]"
            >
              <GithubLogo size={16} aria-hidden="true" />
              <span>GitHub Repository</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
