import { ArrowLeft } from '@phosphor-icons/react';

export function NotFoundView() {
  return (
    <main id="main-content" className="relative flex min-h-[calc(100dvh-4rem)] items-center justify-center bg-black px-4 py-20">
      <div className="mochiku-dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hairline-card relative max-w-md rounded-2xl p-8 text-left">
        <span className="font-mono text-xs tabular-nums text-[#888e90]">404 / Route not found</span>
        <h1 className="font-display mt-3 text-3xl font-medium tracking-[-0.03em] text-[#fcfdff]">
          This page could not be found.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/75">
          Check the address or return to the Mochiku overview and APK download page.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-[#fcfdff] px-4 text-sm font-medium text-black transition-all duration-200 hover:bg-[#f1f7fe] active:scale-[0.98]"
        >
          <ArrowLeft size={16} weight="bold" aria-hidden="true" />
          <span>Back to Mochiku</span>
        </a>
      </div>
    </main>
  );
}
