import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Barcode, Compass, Receipt, Sparkle, TerminalWindow } from '@phosphor-icons/react';
import { SHOWCASE_TABS, type ShowcaseTab } from '../data/showcaseItems.ts';

function TabIcon({ id }: { id: ShowcaseTab['id'] }) {
  switch (id) {
    case 'spotlight':
      return <Compass size={17} weight="regular" aria-hidden="true" />;
    case 'passport':
      return <Barcode size={17} weight="regular" aria-hidden="true" />;
    case 'recap':
      return <Sparkle size={17} weight="regular" aria-hidden="true" />;
    case 'receipt':
      return <Receipt size={17} weight="regular" aria-hidden="true" />;
    case 'leaderboard':
      return <TerminalWindow size={17} weight="regular" aria-hidden="true" />;
  }
}

export function ShowcaseSection() {
  const [activeId, setActiveId] = useState<ShowcaseTab['id']>('spotlight');
  const activeTab = SHOWCASE_TABS.find((tab) => tab.id === activeId) ?? SHOWCASE_TABS[0];

  useEffect(() => {
    for (const tab of SHOWCASE_TABS) {
      const preload = new Image();
      preload.src = tab.image;
    }
  }, []);

  const stageRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-6, 6]), { stiffness: 180, damping: 24 });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), { stiffness: 180, damping: 24 });

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    pointerX.set(relX - 0.5);
    pointerY.set(relY - 0.5);
    el.style.setProperty('--spot-x', `${Math.round(relX * 100)}%`);
    el.style.setProperty('--spot-y', `${Math.round(relY * 100)}%`);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') {
      return;
    }
    e.preventDefault();
    const direction = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + direction + SHOWCASE_TABS.length) % SHOWCASE_TABS.length;
    setActiveId(SHOWCASE_TABS[nextIndex].id);
  };

  return (
    <section id="showcase" className="relative border-t border-white/[0.06] bg-black pt-20 pb-24 lg:pt-24 lg:pb-28">
      <div className="glow-blue pointer-events-none absolute inset-x-0 top-0 h-[420px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.06em] text-[#a1a4a5]">
            01 · Core experiences
          </p>
          <h2 className="font-display mt-3 text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-[#fcfdff] sm:text-[46px]">
            Built for quiet discovery and local telemetry
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-white/75">
            Every Mochiku experience computes directly from your on-device reading history with zero accounts or cloud tracking.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-2 lg:col-span-5" role="tablist" aria-label="Mochiku features">
            {SHOWCASE_TABS.map((tab, index) => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="showcase-tabpanel"
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`group flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-200 active:scale-[0.99] ${
                    selected
                      ? 'hairline-elevated'
                      : 'border-white/[0.06] bg-[#0a0a0c] hover:border-white/[0.14]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                      selected
                        ? 'border-[#3b9eff]/45 bg-[#3b9eff]/12 text-[#fcfdff]'
                        : 'border-white/[0.08] bg-black text-[#a1a4a5] group-hover:text-[#fcfdff]'
                    }`}
                  >
                    <TabIcon id={tab.id} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[#fcfdff]">{tab.label}</span>
                      <span className="font-mono text-xs tabular-nums text-[#888e90]">{tab.code}</span>
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-[#a1a4a5]">
                      {tab.title}
                    </span>
                  </span>
                </button>
              );
            })}

            <div className="mt-2 rounded-xl border border-white/[0.14] bg-[#06060a] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <p className="text-sm leading-relaxed text-white/80">{activeTab.summary}</p>
              <dl className="mt-4 divide-y divide-white/[0.06] border-t border-white/[0.06]">
                {activeTab.highlights.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                    <dt className="text-[#888e90]">{row.label}</dt>
                    <dd className="font-mono text-right tabular-nums text-[#fcfdff]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div
            id="showcase-tabpanel"
            role="tabpanel"
            aria-labelledby={`tab-${activeTab.id}`}
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
            className="lg:col-span-7"
          >
            <div
              ref={stageRef}
              className="spotlight-surface flex min-h-[580px] items-center justify-center rounded-2xl border border-white/[0.14] bg-[#06060a] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-10"
            >
              <motion.div
                style={{ rotateX, rotateY, transformPerspective: 1000 }}
                className="w-full max-w-[285px]"
              >
                <div className="hairline-card rounded-2xl p-2">
                  <div className="aspect-[680/1388] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-black">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.img
                        key={activeTab.id}
                        src={activeTab.image}
                        alt={activeTab.alt}
                        width={680}
                        height={1388}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        className="block h-full w-full object-contain"
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
