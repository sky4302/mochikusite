import { motion } from 'motion/react';
import { AndroidLogo, ArrowUpRight, DownloadSimple, GithubLogo } from '@phosphor-icons/react';
import { GITHUB_REPO_URL, type ReleasePayload } from '../shared/releaseTypes.ts';
import { formatCount } from '../hooks/useLatestRelease.ts';

interface HeroProps {
  release: ReleasePayload;
}

export function Hero({ release }: HeroProps) {
  const downloadsLabel = formatCount(release.totalDownloads);

  return (
    <section className="relative min-h-[calc(100dvh-4rem)] bg-black">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 pt-12 pb-16 sm:px-6 md:pt-20 md:pb-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start lg:col-span-7"
        >
          <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/[0.14] bg-[#101012] px-3 py-1.5 text-xs text-white/85">
            <span className="h-2 w-2 rounded-full bg-[#11ff99]" aria-hidden="true" />
            <span className="font-mono">{release.tag}</span>
            <span className="text-white/30" aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-1 text-[#a1a4a5]">
              <AndroidLogo size={14} weight="regular" aria-hidden="true" />
              Android 8.0+
            </span>
            {downloadsLabel ? (
              <>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span className="font-mono text-[#a1a4a5]">{downloadsLabel} installs</span>
              </>
            ) : null}
          </div>

          <h1 className="font-display text-[42px] font-medium leading-[1.02] tracking-[-0.04em] text-[#fcfdff] sm:text-[56px] lg:text-[64px]">
            Manga reading,
            <br />
            distilled to pure OLED.
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-white/75 sm:text-lg">
            Community fork of Komikku combining taste-matched Library Spotlight, 8-slide Story
            Recap, 3D Reader Passport, and offline Panel Studios.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#download"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#fcfdff] px-5 text-sm font-medium text-black whitespace-nowrap transition-transform hover:bg-[#f1f7fe] active:-translate-y-[1px]"
            >
              <DownloadSimple size={17} weight="bold" aria-hidden="true" />
              <span>Download APK</span>
            </a>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/[0.14] bg-[#101012] px-4 text-sm font-medium text-[#fcfdff] whitespace-nowrap transition-colors hover:border-white/25 hover:bg-[#16161a]"
            >
              <GithubLogo size={17} weight="regular" aria-hidden="true" />
              <span>View Source</span>
              <ArrowUpRight size={14} className="text-[#a1a4a5]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-fit max-w-full rounded-2xl border border-white/[0.14] bg-[#0a0a0c] p-2.5">
            <div className="mx-auto aspect-[680/1388] h-[min(66dvh,590px)] max-w-full overflow-hidden rounded-xl border border-white/[0.06] bg-black">
              <img
                src="/media/showcase/01_library_spotlight.png"
                alt="Mochiku Library Spotlight interface featuring taste-matched picks, Continue Reading bar, and Haze capsule navigation"
                width={680}
                height={1388}
                fetchPriority="high"
                className="block h-full w-full object-contain"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-4 px-1.5 pb-0.5 text-[11px] text-[#888e90]">
              <span className="font-mono whitespace-nowrap">01 / SPOTLIGHT</span>
              <span className="truncate">Placeholder covers</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
