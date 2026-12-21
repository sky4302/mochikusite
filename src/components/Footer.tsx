import { ArrowUp } from '@phosphor-icons/react';
import { ATTRIBUTION_LINKS } from '../data/showcaseItems.ts';
import { GITHUB_RELEASES_URL, GITHUB_REPO_URL } from '../shared/releaseTypes.ts';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-black pt-16 pb-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <img
                src="/media/mochiku.png"
                alt="Mochiku icon"
                width={24}
                height={24}
                className="h-6 w-6 rounded-md border border-white/[0.14] object-cover"
              />
              <span className="font-display text-sm font-medium text-[#fcfdff]">Mochiku (餅ク)</span>
            </div>
            <p className="mt-4 max-w-[52ch] text-xs leading-relaxed text-[#888e90]">
              Disclaimer: Mochiku is a local reader and library viewer shell built on top of upstream Komikku and Mihon architecture. It does not host, own, index, upload, cache, or distribute manga or copyrighted media of any kind, and ships with zero pre-installed sources or extension repositories. All showcase artwork and titles displayed on this site are original fictional placeholders.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-7">
            <div>
              <h3 className="text-xs font-medium text-[#fcfdff]">Upstream & Credits</h3>
              <ul className="mt-3 space-y-2.5">
                {ATTRIBUTION_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-[#a1a4a5] transition-colors duration-200 hover:text-[#fcfdff]"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium text-[#fcfdff]">Project</h3>
              <ul className="mt-3 space-y-2.5">
                <li>
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#a1a4a5] transition-colors duration-200 hover:text-[#fcfdff]"
                  >
                    Source Repository
                  </a>
                </li>
                <li>
                  <a
                    href={GITHUB_RELEASES_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#a1a4a5] transition-colors duration-200 hover:text-[#fcfdff]"
                  >
                    All Releases
                  </a>
                </li>
                <li>
                  <a
                    href={`${GITHUB_REPO_URL}/issues`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#a1a4a5] transition-colors duration-200 hover:text-[#fcfdff]"
                  >
                    Issue Tracker
                  </a>
                </li>
                <li>
                  <a
                    href={`${GITHUB_REPO_URL}/blob/main/LICENSE`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#a1a4a5] transition-colors duration-200 hover:text-[#fcfdff]"
                  >
                    Apache License 2.0
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.04] pt-8 text-xs text-[#888e90] sm:flex-row sm:items-center">
          <span>Open-source fork of Komikku · Zero site cookies or third-party trackers</span>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`${GITHUB_REPO_URL}/actions/workflows/build_apk.yml`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[#a1a4a5] transition-colors duration-200 hover:text-[#fcfdff]"
            >
              <span className="h-2 w-2 rounded-full bg-[#11ff99]" aria-hidden="true" />
              <span>APK CI Pipeline</span>
            </a>
            <a
              href="/#top"
              className="inline-flex items-center gap-1 text-[#a1a4a5] transition-colors duration-200 hover:text-[#fcfdff]"
            >
              <span>Top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
