export interface ShowcaseTab {
  id: 'spotlight' | 'passport' | 'recap' | 'receipt' | 'leaderboard';
  code: string;
  label: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  highlights: { label: string; value: string }[];
}

export const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: 'spotlight',
    code: '01',
    label: 'Library Spotlight',
    title: 'Taste-matched discovery scored entirely on your device',
    summary:
      'Ranks genres using both recent reads and reading depth, surfacing a 5-card Hero Pager and Extension or offline Library picks without cloud profiling.',
    image: '/media/showcase/01_library_spotlight.png',
    alt: 'Mochiku Library Spotlight showing hero pager, mood override pills, continue-reading bar, and Haze frosted capsule dock',
    highlights: [
      { label: 'Engine', value: 'LibrarySpotlightEngine' },
      { label: 'Discovery Modes', value: 'Extension Feed / Offline Backlog' },
      { label: 'Default State', value: 'Opt-in inside Settings -> Library' },
    ],
  },
  {
    id: 'passport',
    code: '02',
    label: '3D Reader Passport',
    title: 'Local USR# identity, sticky stamps, and verifiable barcode',
    summary:
      'Flip your Passport Card in 3D perspective between front achievement mini-stamps and a rear Code128 barcode with laser launch into Story Recap.',
    image: '/media/showcase/03_passport_verified.png',
    alt: 'Mochiku 3D Reader Passport verified barcode and sticky milestone stamps',
    highlights: [
      { label: 'Milestones', value: '8 Sticky Passport Stamps' },
      { label: 'Identity', value: 'Local PROFILE USR# Card' },
      { label: 'Telemetry', value: 'Zero accounts, survives clears' },
    ],
  },
  {
    id: 'recap',
    code: '03',
    label: 'Story Recap & Tempo',
    title: '8-slide monthly and yearly rewind generated from SQLite',
    summary:
      'Inspect hourly reading tempo, chapter velocity, calendar consistency, and interactive scratch-foil reveals rendered offline from your reading history.',
    image: '/media/showcase/04_recap_tempo.png',
    alt: 'Mochiku Story Recap showing 24-hour reading tempo chart',
    highlights: [
      { label: 'Timeframes', value: 'Calendar Month & Full Year' },
      { label: 'Story Deck', value: '8 Animated Rewind Slides' },
      { label: 'Reveal', value: 'Interactive Scratch-Foil Card' },
    ],
  },
  {
    id: 'receipt',
    code: '04',
    label: 'Thermal Receipt',
    title: 'Itemized convenience-store ledger of every session',
    summary:
      'Generate a serrated thermal receipt summarizing chapters completed, reading hours, and top titles, exportable with one-tap identity redaction.',
    image: '/media/showcase/05_recap_receipt.png',
    alt: 'Mochiku vintage thermal paper receipt showing reading summary',
    highlights: [
      { label: 'Export Size', value: 'Theme-adaptive 9:16 PNG' },
      { label: 'Privacy Guard', value: 'One-tap Name & Title Redact' },
      { label: 'Renderer', value: 'Offline rememberGraphicsLayer' },
    ],
  },
  {
    id: 'leaderboard',
    code: '05',
    label: 'Top 5 & Collage',
    title: 'Ranked library milestones paired with custom 12-tile grids',
    summary:
      'Compare top read series inside Story Recap, inspect full-screen stamp slam animations, and export clean status-free stats shots.',
    image: '/media/showcase/08_top_leaderboard.png',
    alt: 'Mochiku Top 5 series leaderboard inside Story Recap',
    highlights: [
      { label: 'Data Source', value: 'Local SQLDelight History' },
      { label: 'Color Modes', value: 'Mochy OLED, Light & Monet' },
      { label: 'Upstream Core', value: '100% Komikku & Mihon Compat' },
    ],
  },
];

export const CORE_CAPABILITIES = [
  {
    label: 'Upstream Foundation',
    value: 'Komikku + TachiyomiSY + Mihon',
    detail: 'Preserves extension sandboxes, Paged/Webtoon/Dual-Page reader modes, local .tachibk backups, WebDAV sync, and two-way AniList/MAL/Kitsu trackers.',
  },
  {
    label: 'Release Hardening',
    value: 'R8 + Baseline Profiles',
    detail: 'Zero reader-thread decoding, self-healing ChapterCache, Android 8 transaction guards, and unconditional in-app self-updater.',
  },
  {
    label: 'Visual Architecture',
    value: 'Mochy Pure #000000 OLED',
    detail: 'Grouped squircle containers (#101012 / #18181A), Haze frosted-glass capsule dock, and automatic adaptation across Monet palettes.',
  },
];

export const ATTRIBUTION_LINKS = [
  { name: 'Komikku (Upstream Base)', href: 'https://github.com/komikku-app/komikku' },
  { name: 'TachiyomiSY', href: 'https://github.com/jobobby04/TachiyomiSY' },
  { name: 'Mihon', href: 'https://github.com/mihonapp/mihon' },
  { name: 'Mochy-Music (UI Inspiration)', href: 'https://github.com/realidkroo/Mochy-Music' },
];
