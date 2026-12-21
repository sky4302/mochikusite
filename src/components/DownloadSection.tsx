import { useState } from 'react';
import { ArrowUpRight, Check, DownloadSimple, Fingerprint } from '@phosphor-icons/react';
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
    <section id="download" className="border-t border-white/[0.06] bg-black pt-20 pb-24 lg:pt-24 lg:pb-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="hairline-card rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col gap-6 border-b border-white/[0.06] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="hairline-elevated inline-flex items-center gap-2 rounded-md px-2.5 py-1 text-xs text-white/85">
                <span className="h-2 w-2 rounded-full bg-[#11ff99]" aria-hidden="true" />
                {loading ? (
                  <span className="inline-block h-3.5 w-28 animate-pulse rounded bg-white/10" aria-label="Loading release details" />
                ) : (
                  <>
                    <span className="font-mono tabular-nums">{release.tag}</span>
                    {totalDownloadsLabel ? (
                      <>
                        <span className="text-white/30" aria-hidden="true">/</span>
                        <span className="font-mono tabular-nums text-[#a1a4a5]">
                          {totalDownloadsLabel} downloads
                        </span>
                      </>
                    ) : null}
                    <span className="text-white/30" aria-hidden="true">/</span>
                    <span className="font-mono text-[#888e90]">
                      {release.source === 'live-cache' ? 'Edge-cached' : 'Direct fallback'}
                    </span>
                  </>
                )}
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
              className="group inline-flex h-10 shrink-0 items-center gap-1.5 self-start rounded-lg border border-white/[0.14] bg-[#101012] px-3.5 text-sm font-medium text-[#fcfdff] transition-all duration-200 hover:border-white/25 active:scale-[0.98] lg:self-auto"
            >
              <span>Release notes</span>
              <ArrowUpRight size={15} className="translate-y-[0.5px] text-[#a1a4a5] transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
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
                      className={`flex min-h-20 flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 active:scale-[0.985] ${
                        active
                          ? 'hairline-elevated border-white/30'
                          : 'border-white/[0.06] bg-black hover:border-white/[0.16]'
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[#fcfdff]">{asset.label}</span>
                        {active ? (
                          <Check size={15} className="text-[#11ff99]" aria-hidden="true" />
                        ) : asset.recommended ? (
                          <span className="rounded border border-white/[0.14] bg-[#101012] px-1.5 py-0.5 font-mono text-[10px] text-white/80">
                            Recommended
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-2.5 flex items-center justify-between font-mono text-xs tabular-nums text-[#888e90]">
                        <span>{asset.arch}</span>
                        <span>{formatBytes(asset.sizeBytes)}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hairline-elevated flex flex-col justify-between rounded-xl p-6 lg:col-span-5">
              <div>
                <p className="font-mono text-xs text-[#a1a4a5]">{selectedAsset.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{selectedAsset.hint}</p>

                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#888e90]">
                  <span className="inline-flex items-center gap-1.5">
                    <Fingerprint size={15} className="text-[#11ff99]" aria-hidden="true" />
                    Permanent release key
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{formatBytes(selectedAsset.sizeBytes)}</span>
                </div>
              </div>

              <a
                href={selectedAsset.url}
                className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#fcfdff] px-5 text-sm font-medium text-black whitespace-nowrap transition-all duration-200 hover:bg-[#f1f7fe] active:scale-[0.98]"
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
