export type ApkArchId = 'universal' | 'arm64' | 'armv7' | 'x86_64';

export interface NormalizedApkAsset {
  id: ApkArchId;
  name: string;
  label: string;
  arch: string;
  hint: string;
  sizeBytes: number | null;
  downloadCount: number;
  url: string;
  recommended: boolean;
}

export interface ReleasePayload {
  tag: string;
  name: string;
  publishedAt: string | null;
  htmlUrl: string;
  totalDownloads: number;
  source: 'live-cache' | 'fallback';
  assets: NormalizedApkAsset[];
}

export const GITHUB_REPO_URL = 'https://github.com/sky4302/mochiku';
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const GITHUB_RELEASES_API = 'https://api.github.com/repos/sky4302/mochiku/releases/latest';
const BASE_DOWNLOAD_URL = `${GITHUB_RELEASES_URL}/latest/download`;

export const FALLBACK_ASSETS: NormalizedApkAsset[] = [
  {
    id: 'universal',
    name: 'Mochiku-Universal.apk',
    label: 'Universal APK',
    arch: 'universal',
    hint: 'Works on all Android 8.0+ devices (recommended if unsure).',
    sizeBytes: null,
    downloadCount: 0,
    url: `${BASE_DOWNLOAD_URL}/Mochiku-Universal.apk`,
    recommended: true,
  },
  {
    id: 'arm64',
    name: 'Mochiku-arm64-v8a.apk',
    label: 'ARM64-v8a',
    arch: 'arm64-v8a',
    hint: 'Lighter build for modern 64-bit Android phones.',
    sizeBytes: null,
    downloadCount: 0,
    url: `${BASE_DOWNLOAD_URL}/Mochiku-arm64-v8a.apk`,
    recommended: false,
  },
  {
    id: 'armv7',
    name: 'Mochiku-armeabi-v7a.apk',
    label: 'ARMv7',
    arch: 'armeabi-v7a',
    hint: 'Compatibility build for older 32-bit Android phones.',
    sizeBytes: null,
    downloadCount: 0,
    url: `${BASE_DOWNLOAD_URL}/Mochiku-armeabi-v7a.apk`,
    recommended: false,
  },
  {
    id: 'x86_64',
    name: 'Mochiku-x86_64.apk',
    label: 'x86_64',
    arch: 'x86_64',
    hint: 'Built for Windows Subsystem for Android, emulators, and Chromebooks.',
    sizeBytes: null,
    downloadCount: 0,
    url: `${BASE_DOWNLOAD_URL}/Mochiku-x86_64.apk`,
    recommended: false,
  },
];

export const FALLBACK_PAYLOAD: ReleasePayload = {
  tag: 'v1.15.2',
  name: 'Mochiku v1.15.2',
  publishedAt: null,
  htmlUrl: `${GITHUB_RELEASES_URL}/latest`,
  totalDownloads: 0,
  source: 'fallback',
  assets: FALLBACK_ASSETS,
};
