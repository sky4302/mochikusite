export interface Preview {
  title: string;
  src: string;
  alt: string;
}

export const screens = {
  library: {
    title: 'Library Spotlight',
    src: '/media/showcase/01_library_spotlight.png',
    alt: 'Library recommendations with Starfall Horizon and the continue reading bar',
  },
  profile: {
    title: 'Profile hub',
    src: '/media/showcase/02_more_profile_hub.png',
    alt: 'Reader profile, milestone stamps, monthly statistics and the Haze dock',
  },
  passport: {
    title: 'Reader Passport',
    src: '/media/showcase/03_passport_verified.png',
    alt: 'Reverse side of the reader passport with a verified barcode',
  },
  tempo: {
    title: 'Reading tempo',
    src: '/media/showcase/04_recap_tempo.png',
    alt: 'A chart of reading activity by hour of the day',
  },
  receipt: {
    title: 'Thermal receipt',
    src: '/media/showcase/05_recap_receipt.png',
    alt: 'An itemized paper-style reading summary',
  },
  grid: {
    title: '3×3 Grid Studio',
    src: '/media/showcase/06_manga_3x3_studio.png',
    alt: 'A three-by-three poster of nine fictional covers and layout controls',
  },
  print: {
    title: 'Panel Print Studio',
    src: '/media/showcase/07_panel_print_studio.png',
    alt: 'A framed panel from Lantern Shrine with crop and caption controls',
  },
  top: {
    title: 'Top five',
    src: '/media/showcase/08_top_leaderboard.png',
    alt: 'Top five titles ranked by chapters and reading time',
  },
} satisfies Record<string, Preview>;

export const GALLERY = Object.values(screens);

export const TOUR: Preview[] = [
  {
    title: 'Library Spotlight',
    src: '/media/banners/banner_01_spotlight.png',
    alt: 'The library screen, a recommended series and the quick resume control',
  },
  {
    title: 'Reader Passport',
    src: '/media/banners/banner_02_passport.png',
    alt: 'Profile with both sides of the reader passport and its milestone stamps',
  },
  {
    title: 'Story Recap',
    src: '/media/banners/banner_03_recap.png',
    alt: 'Top five series, a reading receipt, total chapters and hourly tempo',
  },
  {
    title: 'Creative studios',
    src: '/media/banners/banner_04_studios.png',
    alt: 'Side-by-side previews of the grid and panel print editors',
  },
];

export const READER_FEATURES = [
  {
    id: 'library', label: 'Library Spotlight', image: screens.library,
    title: 'What to read next',
    copy: 'Spotlight looks at what you’ve read lately and which series you’ve spent time with. It uses those clues to pick five stories from your library or extension feed.',
    tip: 'Turn on Spotlight in Settings under Library. Recommendations stay on your device.',
  },
  {
    id: 'passport', label: 'Reader Passport', image: screens.passport,
    title: 'A passport for your library',
    copy: 'Choose an avatar and collect eight milestone stamps on your personal reading card. Flip it over to see the barcode that opens your Story Recap.',
    tip: 'Find your passport at the top of your profile. Your reader ID stays on your device.',
  },
  {
    id: 'recap', label: 'Story Recap', image: screens.tempo,
    title: 'Your year in chapters',
    copy: 'Look back at your month or year in nine slides. See when you read most, how many chapters you finished, and which titles kept you up late.',
    tip: 'Open Statistics and choose a month or year. Scratch the final card to reveal your result.',
  },
  {
    id: 'receipt', label: 'Reading receipt', image: screens.receipt,
    title: 'A keepsake for every month',
    copy: 'Get an itemized reading receipt with your top titles, hours, and chapter counts. Save it as a portrait image to keep or share.',
    tip: 'Before exporting, you can hide your name and titles with a single tap.',
  },
  {
    id: 'top', label: 'Top five', image: screens.top,
    title: 'The stories you return to',
    copy: 'See which five series took up the most space in your reading month. Compare chapters and time side by side, then build a twelve-tile collage.',
    tip: 'Open the leaderboard in Story Recap. Your rankings come from your local history.',
  },
] as const;

// The illustrated landing page uses the same feature descriptions and image paths.
export const SHOWCASE_TABS = READER_FEATURES.map(({ id, label, copy, image }) => ({
  id, label, summary: copy, image: image.src, alt: image.alt,
}));

export const CORE_CAPABILITIES = [
  {
    label: 'Reading modes and navigation',
    detail: 'Read page by page, open a two-page spread, or scroll through a webtoon. Slide across the frosted Haze dock to switch tabs with one hand.',
  },
  {
    label: 'Resuming a re-read',
    detail: 'Return to the exact page you left or continue to the next chapter in a finished series. Your original read marks stay intact.',
  },
  {
    label: 'Extensions, backups, and sync',
    detail: 'Use compatible extensions, save local .tachibk backups, or sync with WebDAV and SyncYomi. Connect AniList, MyAnimeList, Kitsu, or Shikimori for two-way tracking.',
  },
  {
    label: 'Android and updates',
    detail: 'Mochiku runs on Android 8.0 and newer. The app uses Jetpack Compose, R8, and Baseline Profiles. Its built-in updater checks GitHub Releases for signed builds.',
  },
];

export const ATTRIBUTION_LINKS = [
  { name: 'Komikku (Upstream Base)', href: 'https://github.com/komikku-app/komikku' },
  { name: 'TachiyomiSY', href: 'https://github.com/jobobby04/TachiyomiSY' },
  { name: 'Mihon', href: 'https://github.com/mihonapp/mihon' },
  { name: 'Mochy-Music (UI Inspiration)', href: 'https://github.com/realidkroo/Mochy-Music' },
];
