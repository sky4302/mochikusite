import { useState } from 'react';
import { ArrowUpRight, Check, DownloadSimple, ShieldCheck } from '@phosphor-icons/react';
import type { ApkArchId, ReleasePayload } from '../shared/releaseTypes.ts';
import { formatBytes, formatCount } from '../hooks/useLatestRelease.ts';

interface DownloadSectionProps {
  release: ReleasePayload;
  loading: boolean;
}

export function DownloadSection({ release, loading }: DownloadSectionProps) {
  const [selectedId, setSelectedId] = useState<ApkArchId>('universal');
  const selectedAsset = release.assets.find((asset) => asset.id === selectedId) ?? release.assets[0];
  const totalDownloadsLabel = formatCount(release.totalDownloads);

  return (
    <section id="download" className="border-t border-white/[0.06] bg-black py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.14] bg-[#0a0a0c] p-6 sm:p-10">
          <div className="flex flex-col gap-6 border-b border-white/[0.06] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-[#101012] px-3 py-1 text-xs text-white/85">
                <span className="h-2 w-2 rounded-full bg-[#11ff99]" aria-hidden="true" />
                <span className="font-mono">{loading ? 'Checking release...' : release.tag}</span>
                {totalDownloadsLabel ? (
                  <>
                    <span className="text-white/30" aria-hidden="true">/</span>
                    <span className="font-mono text-[#a1a4a5]">
                      {totalDownloadsLabel} downloads
                    </span>
                  </>
                ) : null}
              </div>

              <h2 className="font-display mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-[#fcfdff] sm:text-[44px]">
                Download Mochiku for Android
              </h2>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-white/75 sm:text-base">
                Signed release APKs built with R8 shrinking, Baseline Profiles, and an in-place updater tracking GitHub Releases.
              </p>
            </div>

            <a
              href={release.htmlUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 self-start rounded-lg border border-white/[0.14] bg-[#101012] px-3.5 text-sm font-medium text-[#fcfdff] transition-colors hover:border-white/25 lg:self-auto"
            >
              <span>Release Notes</span>
              <ArrowUpRight size={15} className="text-[#a1a4a5]" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="mb-3 text-xs font-medium text-[#a1a4a5]">
                Choose build architecture
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" role="radiogroup" aria-label="Android APK Architecture">
                {release.assets.map((asset) => {
                  const active = asset.id === selectedAsset.id;
                  return (
                    <button
                      key={asset.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedId(asset.id)}
                      className={`flex min-h-16 flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                        active
                          ? 'border-white/30 bg-[#101012]'
                          : 'border-white/[0.06] bg-black hover:border-white/[0.14]'
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[#fcfdff]">{asset.label}</span>
                        {active ? (
                          <Check size={15} className="text-[#11ff99]" aria-hidden="true" />
                        ) : asset.recommended ? (
                          <span className="rounded-full border border-white/[0.14] bg-[#101012] px-2 py-0.5 font-mono text-[10px] text-white/80">
                            Recommended
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-2 flex items-center justify-between font-mono text-xs text-[#888e90]">
                        <span>{asset.arch}</span>
                        <span>{formatBytes(asset.sizeBytes)}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.14] bg-[#101012] p-6 lg:col-span-5">
              <p className="font-mono text-xs text-[#a1a4a5]">{selectedAsset.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{selectedAsset.hint}</p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#888e90]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={15} className="text-[#11ff99]" aria-hidden="true" />
                  Permanent release key
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{formatBytes(selectedAsset.sizeBytes)}</span>
              </div>

              <a
                href={selectedAsset.url}
                className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#fcfdff] px-5 text-sm font-medium text-black whitespace-nowrap transition-transform hover:bg-[#f1f7fe] active:-translate-y-[1px]"
              >
                <DownloadSimple size={17} weight="bold" aria-hidden="true" />
                <span>Download APK</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
