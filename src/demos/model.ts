export const covers = [
  { title: 'Starfall Horizon', src: '/media/art/cover_01_starfall.jpg', genre: 'Fantasy' },
  { title: 'Ash & Clockwork', src: '/media/covers/clockwork.webp', genre: 'Adventure' },
  { title: 'Glass Orchard', src: '/media/covers/orchard.webp', genre: 'Fantasy' },
  { title: 'Velvet Eclipse', src: '/media/art/cover_04_velvet.jpg', genre: 'Mystery' },
  { title: 'Neon Ronin', src: '/media/covers/ronin.webp', genre: 'Action' },
  { title: 'Orbital Library', src: '/media/art/cover_06_orbital.jpg', genre: 'Sci-Fi' },
  { title: 'Hearth & Ember', src: '/media/art/cover_07_hearth.jpg', genre: 'Fantasy' },
  { title: 'Cloudspire Academy', src: '/media/art/cover_08_academy.jpg', genre: 'Adventure' },
  { title: 'Crimson Bamboo', src: '/media/covers/bamboo.webp', genre: 'Action' },
];

export const panel = '/media/art/panel_01_lantern_shrine.jpg';
export const avatar = covers[7].src;
export const reads = [
  { author: 'M. Ren', chapters: 46, time: '1h 28m' },
  { author: 'K. Sato', chapters: 36, time: '1h 10m' },
  { author: 'H. Lin', chapters: 23, time: '32m' },
  { author: 'A. Vance', chapters: 19, time: '36m' },
  { author: 'T. Kurosawa', chapters: 17, time: '29m' },
].map((read, i) => ({ ...read, ...covers[i] }));

export const modes = ['library', 'passport', 'story', 'receipt', 'grid', 'print'] as const;
export type Mode = typeof modes[number];
export type Navigate = (mode: Mode) => void;

export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}
