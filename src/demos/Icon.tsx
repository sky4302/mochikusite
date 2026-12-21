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
  more: 'M5 12h.4M12 12h.4M19 12h.4',
};

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
    fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={name === 'more' ? 3.5 : 1.8}
    strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
