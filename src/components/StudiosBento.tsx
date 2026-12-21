import { LockKey, Scissors, SquaresFour } from '@phosphor-icons/react';

export function StudiosBento() {
  return (
    <section id="studios" className="relative border-t border-white/[0.06] bg-black py-20 lg:py-24">
      <div className="glow-orange pointer-events-none absolute inset-x-0 top-0 h-[380px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-[#fcfdff] sm:text-[46px]">
            Built-in creative studios and one-handed ergonomics
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-white/75">
            Frame manga panels, assemble 3x3 library grids offline, resume completed series non-destructively, and redact sensitive titles before sharing.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* Cell 1: 3x3 Grid Studio */}
          <article className="flex flex-col justify-between gap-6 rounded-xl border border-white/[0.14] bg-[#0a0a0c] p-6 md:col-span-4 lg:flex-row lg:items-center">
            <div className="flex-1">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.14] bg-[#101012] text-[#fcfdff]">
                <SquaresFour size={18} aria-hidden="true" />
              </div>
              <h3 className="font-display mt-4 text-xl font-medium tracking-[-0.02em] text-[#fcfdff]">
                Manga 3x3 Grid Studio
              </h3>
              <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-white/75">
                Pick favorites straight from your library inside Statistics and render high-resolution 3x3 collages directly to PNG without external editors.
              </p>
              <span className="mt-4 inline-block font-mono text-xs text-[#888e90]">
                MangaGridDialog.kt · Offline Canvas Export
              </span>
            </div>
            <div className="w-full max-w-[230px] shrink-0 self-center rounded-xl border border-white/[0.12] bg-[#06060a] p-1.5">
              <img
                src="/media/showcase/06_manga_3x3_studio.png"
                alt="Mochiku 3x3 Manga Grid Studio interface"
                width={680}
                height={1388}
                className="block aspect-[680/1388] w-full rounded-lg object-contain"
              />
            </div>
          </article>

          {/* Cell 2: Panel Print Studio */}
          <article className="flex flex-col justify-between gap-5 rounded-xl border border-white/[0.14] bg-[#0a0a0c] p-6 md:col-span-2">
            <div>
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.14] bg-[#101012] text-[#fcfdff]">
                <Scissors size={18} aria-hidden="true" />
              </div>
              <h3 className="font-display mt-4 text-xl font-medium tracking-[-0.02em] text-[#fcfdff]">
                Panel Print Studio
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Open from any reader page to crop, focal-zoom, and export crisp strips from tall webtoon or page spreads.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[200px] rounded-xl border border-white/[0.12] bg-[#06060a] p-1.5">
              <img
                src="/media/showcase/07_panel_print_studio.png"
                alt="Mochiku reader Panel Print crop studio"
                width={680}
                height={1388}
                className="block aspect-[680/1388] w-full rounded-lg object-contain"
              />
            </div>
          </article>

          {/* Cell 3: Frosted Haze Capsule Dock & Profile Hub */}
          <article className="flex flex-col justify-between gap-5 rounded-xl border border-white/[0.14] bg-[#0a0a0c] p-6 md:col-span-2">
            <div>
              <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#fcfdff]">
                Haze Dock & Profile Hub
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Gesture slide-to-switch navigation over scrolling covers with rounded `#101012` grouped settings cards.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[200px] rounded-xl border border-white/[0.12] bg-[#06060a] p-1.5">
              <img
                src="/media/showcase/02_more_profile_hub.png"
                alt="Mochiku More Profile Hub and Haze frosted bottom dock"
                width={680}
                height={1388}
                className="block aspect-[680/1388] w-full rounded-lg object-contain"
              />
            </div>
          </article>

          {/* Cell 4: Resend signature code-well showcasing Continue-Reading logic */}
          <article className="flex flex-col justify-between rounded-xl border border-white/[0.14] bg-[#06060a] p-6 md:col-span-2">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff2047]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffc53d]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#11ff99]" />
                </div>
                <span className="font-mono text-[11px] text-[#888e90]">HistoryPreferences</span>
              </div>
              <h3 className="font-display mt-5 text-xl font-medium tracking-[-0.02em] text-[#fcfdff]">
                Re-Read Continue Capsule
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Jump directly back to mid-chapter re-reads or auto-advance finished titles without wiping read checkmarks.
              </p>
            </div>

            <pre className="mt-5 overflow-x-auto rounded-lg border border-white/[0.06] bg-black p-3.5 font-mono text-xs leading-relaxed text-white/80">
              <code>{`resume(session) ->
  chapter: Ch. N+1 · Pg 1
  preserveReadMarks: true
  capsule: ContinueReadingBar`}</code>
            </pre>
          </article>

          {/* Cell 5: 9:16 Share Cards & One-Tap Redact */}
          <article className="flex flex-col justify-between rounded-xl border border-white/[0.14] bg-[#101012] p-6 md:col-span-2">
            <div>
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.14] bg-black text-[#fcfdff]">
                <LockKey size={18} aria-hidden="true" />
              </div>
              <h3 className="font-display mt-4 text-xl font-medium tracking-[-0.02em] text-[#fcfdff]">
                9:16 Share Cards & Redaction
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Render theme-adaptive Receipt, Passport, Barcode, and Story cards cleanly via{' '}
                <code className="rounded border border-white/[0.08] bg-[#06060a] px-1.5 py-0.5 text-xs text-white/90">
                  MochikuExportHelper
                </code>
                .
              </p>
            </div>

            <div className="mt-6 rounded-lg border border-white/[0.08] bg-black p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/85">Hide my name and titles</span>
                <span className="rounded-full border border-[#11ff99]/30 bg-[#11ff99]/10 px-2 py-0.5 font-mono text-[11px] text-[#11ff99]">
                  ON
                </span>
              </div>
              <div className="mt-3 space-y-2">
                <div className="h-2.5 w-3/4 rounded bg-white/10" aria-hidden="true" />
                <div className="h-2.5 w-1/2 rounded bg-white/10" aria-hidden="true" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
