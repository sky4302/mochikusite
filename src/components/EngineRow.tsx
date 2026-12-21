import { CORE_CAPABILITIES } from '../data/showcaseItems.ts';

const TECH_SPECS = [
  { label: 'Core engine', value: 'Komikku + TachiyomiSY + Mihon' },
  { label: 'Min Android', value: 'API 26 (Android 8.0+)' },
  { label: 'Packaging', value: 'R8 + Baseline Profiles' },
  { label: 'Telemetry', value: 'None · 100% SQLDelight local' },
];

export function EngineRow() {
  return (
    <section id="engine" className="border-t border-white/[0.06] bg-black pt-20 pb-24 lg:pt-24 lg:pb-28">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs tracking-[0.06em] text-[#a1a4a5]">
            02 · Architecture
          </p>
          <h2 className="font-display mt-3 text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-[#fcfdff] sm:text-[42px]">
            100% of Komikku and Mihon under the surface
          </h2>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-white/75">
            Cleanly scoped Jetpack Compose overlays over a hardened upstream Android core.
          </p>

          <dl className="mt-8 divide-y divide-white/[0.06] rounded-xl border border-white/[0.14] bg-[#06060a] px-4">
            {TECH_SPECS.map((spec) => (
              <div key={spec.label} className="flex items-center justify-between gap-4 py-3 text-xs">
                <dt className="text-[#888e90]">{spec.label}</dt>
                <dd className="font-mono text-right tabular-nums text-[#fcfdff]">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col divide-y divide-white/[0.06] rounded-xl border border-white/[0.14] bg-[#0a0a0c] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] lg:col-span-7">
          {CORE_CAPABILITIES.map((item, idx) => (
            <div key={item.label} className="flex flex-col gap-2 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-7">
              <span className="font-mono text-xs tabular-nums text-[#888e90] sm:mt-1 sm:w-8 sm:shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="flex-1">
                <p className="font-mono text-xs text-[#a1a4a5]">{item.label}</p>
                <h3 className="font-display mt-1.5 text-lg font-medium tracking-[-0.02em] text-[#fcfdff]">
                  {item.value}
                </h3>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-white/75">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
