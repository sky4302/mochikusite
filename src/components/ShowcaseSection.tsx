import { useLayoutEffect, useRef, useState } from 'react';
import { Barcode, Books, CaretLeft, CaretRight, ChartBar, MagnifyingGlassPlus, Moon, Receipt, Scissors, SquaresFour, Sun } from '@phosphor-icons/react';
import { GALLERY, screens, TOUR } from '../data/showcaseItems.ts';
import { Phone } from '../demos/Phone.tsx';
import { modes, type Mode } from '../demos/model.ts';
import { PreviewDialog } from './PreviewDialog.tsx';
import { StudiosBento } from './StudiosBento.tsx';

const demos = {
  library: { icon: Books, image: screens.library, name: 'Library Spotlight', tip: 'Swipe through your picks, favorite a series or tap a cover to read.' },
  passport: { icon: Barcode, image: screens.profile, name: '3D Reader Passport', tip: 'Tap the card to flip, scratch the foil, and verify to unlock your recap.' },
  story: { icon: ChartBar, image: screens.tempo, name: 'Story Recap', tip: 'Tap the right side to advance through nine slides. Tap the left to go back.' },
  receipt: { icon: Receipt, image: screens.receipt, name: 'Thermal Receipt', tip: 'Scroll down your receipt to see your most-read authors, titles and totals.' },
  grid: { icon: SquaresFour, image: screens.grid, name: '3×3 Grid Studio', tip: 'Drag a cover onto another or tap two covers to swap them. Save your top nine as a PNG.' },
  print: { icon: Scissors, image: screens.print, name: 'Panel Print Studio', tip: 'Choose a frame, zoom in under Crop and drag the panel to position your print.' },
};

export function ShowcaseSection() {
  const [mode, setMode] = useState<Mode>('library');
  const [light, setLight] = useState(false);
  const [gallery, setGallery] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const selected = demos[mode];
  const step = (by: number) => setMode(modes[(modes.indexOf(mode) + by + modes.length) % modes.length]);

  // Keep Android dp values consistent at every phone size.
  useLayoutEffect(() => {
    const node = frame.current!;
    const resize = () => node.style.setProperty('--density', String(node.getBoundingClientRect().width / 390));
    const observer = new ResizeObserver(resize);
    resize();
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <>
    <section className="wrap demo-section" id="showcase" aria-label="Interactive Mochiku demos">
      <div className="demo-guide">
        <h2>Try Mochiku</h2>
        <div className="demo-list" role="group" aria-label="Select a demo">
          {modes.map((id) => {
            const { icon: Symbol, name, tip } = demos[id];
            return <button key={id} aria-pressed={id === mode} onClick={() => setMode(id)}>
              <Symbol size={23} aria-hidden="true" />
              <span>{name}{id === mode && <small>{tip}</small>}</span>
              <CaretRight size={16} aria-hidden="true" />
            </button>;
          })}
        </div>
        <div className="demo-picker">
          <button aria-label="Previous demo" onClick={() => step(-1)}><CaretLeft size={18} /></button>
          <select value={mode} onChange={e => setMode(e.target.value as Mode)} aria-label="Select a demo">
            {modes.map(id => <option key={id} value={id}>{demos[id].name}</option>)}
          </select>
          <button aria-label="Next demo" onClick={() => step(1)}><CaretRight size={18} /></button>
        </div>
        <p className="demo-tip">{selected.tip}</p>
        <div className="demo-tools">
          <button className="text-action" onClick={() => setLight(!light)}>
            {light ? <Moon size={18} /> : <Sun size={18} />} {light ? 'Dark' : 'Light'} phone
          </button>
          <button className="text-action" onClick={() => setGallery(true)}>
            <MagnifyingGlassPlus size={18} /> Screenshots
          </button>
        </div>
      </div>
      <div className="demo-stage">
        <div ref={frame} className="phone-frame">
          <div className="device" data-light={light} role="group" aria-label={selected.name + ' demo'}>
            <Phone mode={mode} navigate={setMode} />
          </div>
        </div>
      </div>
      {gallery && <PreviewDialog items={[...GALLERY, ...TOUR]} start={GALLERY.indexOf(selected.image)} onClose={() => setGallery(false)} />}
    </section>
    <StudiosBento onOpen={index => {
      setMode(index === 0 ? 'grid' : 'print');
      document.getElementById('showcase')?.scrollIntoView();
    }} />
  </>;
}
