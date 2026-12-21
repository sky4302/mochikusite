import { useState, type MouseEvent } from 'react';
import { LockKey, LockKeyOpen, Scissors, SquaresFour } from '@phosphor-icons/react';

function applySpotlightCoords(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--spot-x', `${Math.round(((e.clientX - rect.left) / rect.width) * 100)}%`);
  e.currentTarget.style.setProperty('--spot-y', `${Math.round(((e.clientY - rect.top) / rect.height) * 100)}%`);
}

export function StudiosBento() {
  const [redacted, setRedacted] = useState(true);

  return (
    <section id="studios" className="relative border-t border-white/[0.06] bg-black pt-20 pb-24 lg:pt-24 lg:pb-28">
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

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Cell 1: 3x3 Grid Studio (wide feature) */}
          <article
            onMouseMove={applySpotlightCoords}
            className="hairline-card spotlight-surface flex flex-col justify-between gap-6 rounded-xl p-6 pb-7 lg:col-span-7 lg:flex-row lg:items-center"
          >
            <div className="flex-1">
              <div className="hairline-elevated inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#fcfdff]">
                <SquaresFour size={18} weight="regular" aria-hidden="true" />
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
          <article
            onMouseMove={applySpotlightCoords}
            className="hairline-card spotlight-surface flex flex-col justify-between gap-5 rounded-xl p-6 pb-7 lg:col-span-5 lg:flex-row lg:items-center"
          >
            <div className="flex-1">
              <div className="hairline-elevated inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#fcfdff]">
                <Scissors size={18} weight="regular" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-4 text-xl font-medium tracking-[-0.02em] text-[#fcfdff]">
                Panel Print Studio
              </h3>
              <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-white/75">
                Open from any reader page to crop, focal-zoom, and export crisp strips from tall webtoons or spreads.
              </p>
            </div>
            <div className="w-full max-w-[180px] shrink-0 self-center rounded-xl border border-white/[0.12] bg-[#06060a] p-1.5">
              <img
                src="/media/showcase/07_panel_print_studio.png"
                alt="Mochiku reader Panel Print crop studio"
                width={680}
                height={1388}
                className="block aspect-[680/1388] w-full rounded-lg object-contain"
              />
            </div>
          </article>
        </div>

        {/* Row 2: Intentionally asymmetrical widths (1.28fr / 1.08fr / 0.96fr) */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.28fr_1.08fr_0.96fr]">
          {/* Cell 3: Frosted Haze Capsule Dock & Profile Hub */}
          <article
            onMouseMove={applySpotlightCoords}
            className="hairline-card spotlight-surface flex flex-col justify-between gap-5 rounded-xl p-6 pb-7 sm:flex-row sm:items-center"
          >
            <div className="flex-1">
              <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#fcfdff]">
                Haze Dock & Profile Hub
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Continuous horizontal slide-to-switch gestures over scrolling covers with rounded grouped settings cards.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[155px] shrink-0 rounded-xl border border-white/[0.12] bg-[#06060a] p-1.5">
              <img
                src="/media/showcase/02_more_profile_hub.png"
                alt="Mochiku More Profile Hub and Haze frosted bottom dock"
                width={680}
                height={1388}
                className="block aspect-[680/1388] w-full rounded-lg object-contain"
              />
            </div>
          </article>

          {/* Cell 4: Code well for Continue-Reading Re-Read behavior */}
          <article className="flex flex-col justify-between rounded-xl border border-white/[0.14] bg-[#06060a] p-6 pb-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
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
                Jump straight back to mid-chapter re-reads or auto-advance finished titles without wiping read checkmarks.
              </p>
            </div>

            <pre className="mt-5 overflow-x-auto rounded-lg border border-white/[0.06] bg-black p-3.5 font-mono text-xs leading-relaxed text-white/80">
              <code>{`resume(session) ->
  chapter: Ch. N+1 · Pg 1
  preserveReadMarks: true
  capsule: ContinueReadingBar`}</code>
            </pre>
          </article>

          {/* Cell 5: Interactive 9:16 Share Redaction Preview */}
          <article
            onMouseMove={applySpotlightCoords}
            className="hairline-elevated spotlight-surface flex flex-col justify-between rounded-xl p-6 pb-7"
          >
            <div>
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.14] bg-black text-[#fcfdff]">
                {redacted ? (
                  <LockKey size={18} weight="regular" aria-hidden="true" />
                ) : (
                  <LockKeyOpen size={18} weight="regular" aria-hidden="true" />
                )}
              </div>
              <h3 className="font-display mt-4 text-xl font-medium tracking-[-0.02em] text-[#fcfdff]">
                9:16 Share Redaction
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Render theme-adaptive Receipt, Passport, and Story PNGs offline with one-tap identity masking via{' '}
                <code className="rounded border border-white/[0.08] bg-[#06060a] px-1.5 py-0.5 text-xs text-white/90">
                  MochikuExportHelper
                </code>
                .
              </p>
            </div>

            <div className="mt-5 rounded-lg border border-white/[0.08] bg-black p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-white/85">Hide name & titles</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={redacted}
                  onClick={() => setRedacted((prev) => !prev)}
                  className={`inline-flex h-7 items-center rounded-md border px-2 font-mono text-[11px] transition-all duration-200 active:scale-[0.97] ${
                    redacted
                      ? 'border-[#11ff99]/35 bg-[#11ff99]/10 text-[#11ff99]'
                      : 'border-white/[0.14] bg-[#101012] text-[#a1a4a5] hover:text-[#fcfdff]'
                  }`}
                >
                  {redacted ? 'MASKED' : 'VISIBLE'}
                </button>
              </div>
              <div className="mt-3 space-y-1.5 font-mono text-xs tabular-nums">
                <div className="flex items-center justify-between text-[#888e90]">
                  <span>Reader</span>
                  <span className={redacted ? 'rounded bg-white/15 px-1.5 text-transparent select-none' : 'text-[#fcfdff]'}>
                    Haruto K. · USR#4819
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#888e90]">
                  <span>Top pick</span>
                  <span className={redacted ? 'rounded bg-white/15 px-1.5 text-transparent select-none' : 'text-white/85'}>
                    Starfall Horizon
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
