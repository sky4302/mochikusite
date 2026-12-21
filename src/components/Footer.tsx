import { ArrowUp } from '@phosphor-icons/react';
import { ATTRIBUTION_LINKS } from '../data/showcaseItems.ts';
import { GITHUB_RELEASES_URL, GITHUB_REPO_URL } from '../shared/releaseTypes.ts';

const PROJECT_LINKS = [
  { name: 'Source repository', href: GITHUB_REPO_URL },
  { name: 'All releases', href: GITHUB_RELEASES_URL },
  { name: 'Issue tracker', href: GITHUB_REPO_URL + '/issues' },
  { name: 'Apache License 2.0', href: GITHUB_REPO_URL + '/blob/main/LICENSE' },
];

export function Footer() {
  return (
    <footer className="wrap site-footer">
      <div className="footer-grid">
        <div>
          <a className="brand" href="/#top">
            <img src="/media/mochiku.png" alt="" width="32" height="32" /> Mochiku <span lang="ja">餅ク</span>
          </a>
          <p>
            Disclaimer: Mochiku is a local reader and library viewer shell built on top of upstream Komikku and Mihon architecture. It does not host, own, index, upload, cache, or distribute manga or copyrighted media of any kind, and ships with zero pre-installed sources or extension repositories. All showcase artwork and titles displayed on this site are original fictional placeholders.
          </p>
        </div>
        {[{ title: 'Upstream & Credits', links: ATTRIBUTION_LINKS }, { title: 'Project', links: PROJECT_LINKS }].map(
          ({ title, links }) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {links.map(({ name, href }) => (
                  <li key={href}><a href={href} target="_blank" rel="noreferrer">{name}</a></li>
                ))}
              </ul>
            </div>
          ),
        )}
      </div>
      <div className="footer-base">
        <span>Open-source fork of Komikku · No site cookies or third-party trackers</span>
        <a href={GITHUB_REPO_URL + '/actions/workflows/build_apk.yml'} target="_blank" rel="noreferrer">APK CI pipeline</a>
        <a className="inline-flex items-center gap-2" href="/#top">Back to top <ArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
