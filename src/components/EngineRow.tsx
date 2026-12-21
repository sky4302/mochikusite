import { CORE_CAPABILITIES } from '../data/showcaseItems.ts';

export function EngineRow() {
  return (
    <section id="engine" className="border-t border-white/[0.06] bg-black py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#a1a4a5]">
            Architecture
          </p>
          <h2 className="font-display mt-3 text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-[#fcfdff] sm:text-[42px]">
            100% of Komikku and Mihon under the surface
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-white/[0.06] rounded-xl border border-white/[0.14] bg-[#0a0a0c] md:grid-cols-3 md:divide-x md:divide-y-0">
          {CORE_CAPABILITIES.map((item) => (
            <div key={item.label} className="p-6 sm:p-8">
              <p className="font-mono text-xs text-[#888e90]">{item.label}</p>
              <h3 className="font-display mt-2.5 text-lg font-medium tracking-[-0.02em] text-[#fcfdff]">
                {item.value}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/75">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
