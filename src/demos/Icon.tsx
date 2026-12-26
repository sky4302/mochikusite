const paths = {
  play: 'M6 4v16l13-8z',
  refresh: 'M20 11a8 8 0 1 0-2 6M20 4v7h-7',
  settings: 'M3 7h6m4 0h8M3 17h10m4 0h4M9 4v6m8 4v6',
  share: 'M8 11l8-5m-8 7 8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  close: 'M5 5l14 14M19 5 5 19',
  edit: 'M15 5l4 4M4 16 17 3l4 4L8 20l-5 1z',
  save: 'M4 3h12l5 5v13H3V3h1M8 3v6h7V3M8 21v-7h8v7',
  plus: 'M12 4v16M4 12h16',
  check: 'M4 12l5 5L20 6',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  filter: 'M4 6h16M7 12h10M10 18h4',
  dots: 'M12 5h.01M12 12h.01M12 19h.01',
  bookmark: 'M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z',
  swap: 'M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4',
  more: 'M5 12h.4M12 12h.4M19 12h.4',
  navLib: 'M4 4h6v16H4zM14 4h6v16h-6z',
  navUpd: 'M12 4v10m0 0l-4-4m4 4l4-4M4 19h16',
  navHis: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm0-12v4l3 2',
  navBro: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm0-16c2.6 2.3 2.6 13.7 0 16M4 12h16',
  navMore: 'M6 12h.01M12 12h.01M18 12h.01',
  clock: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm0-12v4l2.5 1.5',
  download: 'M12 4v11m0 0l-4-4m4 4l4-4M5 20h14',
  incognito: 'M3 10h18M7 10l2-5h6l2 5M8 16a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm8 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm-5.5-2.5h3',
  tag: 'M4 7V4h6l10 10-6 6L4 10V7zm3.5.5h.01',
  stats: 'M5 20V10M12 20V4M19 20v-7',
  storage: 'M4 6a8 2 0 1 0 16 0A8 2 0 1 0 4 6zm0 6c0 1.1 3.6 2 8 2s8-.9 8-2M4 6v12c0 1.1 3.6 2 8 2s8-.9 8-2V6',
  cog: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm7.4-3a7.4 7.4 0 0 0-.1-1l2-1.5-2-3.5-2.4 1a7.4 7.4 0 0 0-1.7-1L15 3.5h-6l-.2 2.5a7.4 7.4 0 0 0-1.7 1l-2.4-1-2 3.5 2 1.5a7.4 7.4 0 0 0 0 2l-2 1.5 2 3.5 2.4-1a7.4 7.4 0 0 0 1.7 1l.2 2.5h6l.2-2.5a7.4 7.4 0 0 0 1.7-1l2.4 1 2-3.5-2-1.5c.1-.3.1-.7.1-1z',
  chevronRight: 'M9 6l6 6-6 6',
  arrowDown: 'M12 5v14m-6-6l6 6 6-6',
};

const filledIcons = new Set(['play', 'bookmark']);
const dottedIcons = new Set(['dots', 'more', 'navMore']);

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  const isDot = dottedIcons.has(name);
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
    fill={filledIcons.has(name) ? 'currentColor' : 'none'} stroke="currentColor"
    strokeWidth={isDot ? 3.2 : 1.85}
    strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
