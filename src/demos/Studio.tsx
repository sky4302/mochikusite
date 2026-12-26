import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Icon } from './Icon.tsx';
import { covers, download, panel, reads } from './model.ts';
import { gridRects, overflow, paintGrid, paintPrint, panelRect, ratios, type Crop, type Ratio, type Rect } from './print.ts';

const initialCrop: Crop = { zoom: 1, x: 0, y: 0, fillFrame: false };
const initialOrder = covers.map((_, i) => i);
const initialTitle = 'MY TOP 9 MANGA';
const initialQuote = 'Even a quiet bridge remembers every step.';
const square: Ratio = '1:1 Square';
const feed: Ratio = '4:5 Feed';
const story: Ratio = '9:16 Story';
const clamp = (n: number) => Math.max(-1, Math.min(1, n));

function Choices<T extends string | number>({ label, options, value, change, tabs = false }: {
  label: string; options: readonly string[]; value: T; change: (item: T) => void; tabs?: boolean;
}) {
  return <div className={tabs ? 'editor-tabs' : 'editor-options'} role="group" aria-label={label}>
    {options.map((option, i) => {
      const current = (typeof value === 'string' ? option : i) as T;
      return <button key={option} type="button" aria-pressed={value === current} onClick={() => change(current)}>{option}</button>;
    })}
  </div>;
}

async function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

function bounds([x, y, w, h]: Rect, height: number): CSSProperties {
  return { left: x / 3.6 + '%', top: y * 100 / height + '%', width: w / 3.6 + '%', height: h * 100 / height + '%' };
}

export function Studio({ kind, close }: { kind: 'grid' | 'print'; close: () => void }) {
  const grid = kind === 'grid';
  const [tab, setTab] = useState(0);
  const [layout, setLayout] = useState(0);
  const [finish, setFinish] = useState(0);
  const [ratio, setRatio] = useState<Ratio>(grid ? square : feed);
  const [order, setOrder] = useState(initialOrder);
  const [gridTitle, setGridTitle] = useState(initialTitle);
  const [showRanks, setShowRanks] = useState(true);
  const [roundedCorners, setRoundedCorners] = useState(false);
  const [hideUsername, setHideUsername] = useState(false);
  const [reorderMode, setReorderMode] = useState(false);
  const [quote, setQuote] = useState(initialQuote);
  const [hideChapter, setHideChapter] = useState(false);
  const [chapter, setChapter] = useState(1);
  const [crop, setCrop] = useState<Crop>(initialCrop);
  const [selected, setSelected] = useState<number | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [notice, setNotice] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);
  const gesture = useRef({ x: 0, y: 0, crop: initialCrop, moved: false });

  const height = ratios[ratio];
  const ready = images.length > 0;
  const rect = panelRect(height, layout, quote.trim().length > 0);

  useEffect(() => {
    let current = true;
    const sources = grid ? covers.map(book => book.src) : [panel];
    Promise.all([Promise.all(sources.map(loadImage)), document.fonts.ready]).then(([loaded]) => {
      if (current) setImages(loaded);
    }, () => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [grid, attempt]);

  useLayoutEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx || !ready) return;
    ctx.setTransform(3, 0, 0, 3, 0, 0);
    if (grid) {
      const tiles = order.map(i => ({
        title: covers[i].title,
        author: reads[i]?.author ?? 'M. Ren',
        image: images[i],
      }));
      paintGrid(ctx, height, ratio, layout, finish, tiles, gridTitle || initialTitle, 'READER', {
        showRanks,
        roundedCorners,
        hideUsername,
      });
    } else {
      paintPrint(ctx, height, layout, finish, images[0], crop, {
        quote,
        hideChapter,
        chapter,
      });
    }
  }, [grid, height, ratio, layout, finish, images, order, crop, gridTitle, showRanks, roundedCorners, hideUsername, quote, hideChapter, chapter, ready]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  function reset() {
    setLayout(0);
    setFinish(0);
    setRatio(grid ? square : feed);
    setTab(0);
    setSelected(null);
    setReorderMode(false);
    setOrder(initialOrder);
    setGridTitle(initialTitle);
    setShowRanks(true);
    setRoundedCorners(false);
    setHideUsername(false);
    setQuote(initialQuote);
    setHideChapter(false);
    setChapter(1);
    setCrop(initialCrop);
  }

  function swap(a: number, b: number) {
    const next = order.slice();
    [next[a], next[b]] = [next[b], next[a]];
    setOrder(next);
    setSelected(null);
  }

  function start(e: PointerEvent<HTMLButtonElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    gesture.current = { x: e.clientX, y: e.clientY, crop, moved: false };
  }

  function slotAt(e: PointerEvent) {
    const element = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-slot]');
    return element ? Number(element.dataset.slot) : null;
  }

  function pan(e: PointerEvent<HTMLButtonElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - gesture.current.x;
    const dy = e.clientY - gesture.current.y;
    const initial = gesture.current.crop;
    const scale = e.currentTarget.getBoundingClientRect().width / rect[2];
    const edge = overflow(images[0], rect, initial.zoom, initial.fillFrame);
    setCrop({
      ...initial,
      x: edge.x > 0.001 ? clamp(initial.x + dx / scale / edge.x) : 0,
      y: edge.y > 0.001 ? clamp(initial.y + dy / scale / edge.y) : 0,
    });
  }

  async function output(share: boolean) {
    const filename = grid ? 'Mochiku-3x3.png' : 'Mochiku-Panel-Print.png';
    const blob = await new Promise<Blob | null>(resolve => canvas.current!.toBlob(resolve, 'image/png'));
    if (!blob) { setNotice('Could not create PNG'); return; }
    if (share) {
      try {
        const files = [new File([blob], filename, { type: 'image/png' })];
        if (navigator.share && navigator.canShare?.({ files })) {
          await navigator.share({ files, title: grid ? gridTitle : 'Lantern Shrine' });
          return;
        }
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
      }
    }
    download(blob, filename);
    setNotice(share ? 'Sharing unavailable · PNG downloaded' : 'PNG downloaded');
  }

  return <div className="editor">
    <div className="app-head">
      <button type="button" aria-label="Close studio" onClick={close}><Icon name="close" size={22} /></button>
      <span>{grid ? 'Manga 3×3' : 'Panel Print'}</span>
      {grid && (
        <button type="button" aria-label="Swap cover positions" aria-pressed={reorderMode}
          onClick={() => {
            const next = !reorderMode;
            setReorderMode(next);
            setSelected(null);
            if (next) setNotice('Tap two covers to swap positions');
          }}>
          <Icon name="swap" size={19} />
        </button>
      )}
      <button type="button" aria-label="Reset studio" onClick={reset}><Icon name="refresh" size={19} /></button>
      <button type="button" className="solid" disabled={!ready} onClick={() => output(false)}>Save</button>
    </div>

    <div className="editor-stage">
      {!ready && (failed ? <button type="button" onClick={() => { setAttempt(attempt + 1); setFailed(false); }}>Retry artwork</button> : 'Loading artwork…')}
      <div className="print-card" hidden={!ready} style={{ width: Math.min(342, (grid ? 404 : 374) * 360 / height) }}>
        <canvas ref={canvas} width={1080} height={height * 3} role="img"
          aria-label={grid ? gridTitle : `Lantern Shrine · ${quote || 'Panel Print'}`} />
        {grid && gridRects(height, layout).map((tile, i) =>
          <button key={i} type="button" style={bounds(tile, height)} data-slot={i} data-target={target === i}
            aria-label={'Slot ' + (i + 1) + ' · ' + covers[order[i]].title} aria-pressed={selected === i}
            onPointerDown={start} onPointerMove={e => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
              if (Math.hypot(e.clientX - gesture.current.x, e.clientY - gesture.current.y) > 6) {
                gesture.current.moved = true;
                setSelected(i);
                setTarget(slotAt(e));
              }
            }}
            onPointerUp={e => {
              if (gesture.current.moved) {
                const dest = slotAt(e);
                if (dest !== null) swap(i, dest);
                else setSelected(null);
              }
              setTarget(null);
            }}
            onPointerCancel={() => { setTarget(null); setSelected(null); }}
            onClick={e => {
              if (e.detail && gesture.current.moved) return;
              if (selected === null) setSelected(i);
              else swap(selected, i);
            }} />)}
        {!grid && ready && <button type="button" className="pan-area" style={bounds(rect, height)}
          aria-label="Pan print" onPointerDown={start} onPointerMove={pan}
          onKeyDown={e => {
            if (!e.key.startsWith('Arrow')) return;
            e.preventDefault();
            setCrop({
              ...crop,
              x: clamp(crop.x + (e.key === 'ArrowRight' ? 0.1 : e.key === 'ArrowLeft' ? -0.1 : 0)),
              y: clamp(crop.y + (e.key === 'ArrowDown' ? 0.1 : e.key === 'ArrowUp' ? -0.1 : 0)),
            });
          }} />}
      </div>
      {notice && <span role="status" className="app-notice">{notice}</span>}
    </div>

    <div className="editor-controls">
      <Choices label="Studio controls" tabs options={grid ? ['Layout', 'Style', 'Title'] : ['Frame', 'Crop', 'Caption']}
        value={tab} change={setTab} />
      {tab === 0 && <Choices label={grid ? 'Layout' : 'Frame'}
        options={grid ? ['Classic 3×3', 'Archivist Index', 'Hero #1 + 8'] : ['Gallery Matte', 'Zine Editorial', 'Contact Sheet']}
        value={layout} change={setLayout} />}
      {tab === (grid ? 1 : 0) && <Choices label="Finish" value={finish} change={setFinish}
        options={grid ? ['Ink Dark', 'Paper Cream', 'Cover Palette'] : ['Pure Ink', 'Warm Paper', 'Auto Tint']} />}
      {tab === 0 && <Choices<Ratio> label="Aspect" options={grid ? [square, feed, story] : [feed, square, story]}
        value={ratio} change={setRatio} />}

      {grid && tab === 1 && <p className="crop-hint">Tap any two covers above to swap positions</p>}

      {grid && tab === 2 && <>
        <input className="studio-input" maxLength={28} placeholder="Poster heading…" aria-label="Poster heading"
          value={gridTitle} onChange={e => setGridTitle(e.target.value)} />
        <div className="editor-options">
          <button type="button" aria-pressed={showRanks} onClick={() => setShowRanks(v => !v)}>Ranks 1–9</button>
          <button type="button" aria-pressed={roundedCorners} onClick={() => setRoundedCorners(v => !v)}>Rounded</button>
          <button type="button" aria-pressed={hideUsername} onClick={() => setHideUsername(v => !v)}>Hide username</button>
        </div>
      </>}

      {!grid && tab === 1 && <div className="crop-controls">
        <div className="editor-options">
          <button type="button" aria-pressed={!crop.fillFrame && crop.zoom === 1}
            onClick={() => setCrop({ ...initialCrop, fillFrame: false })}>Fit page</button>
          <button type="button" aria-pressed={crop.fillFrame}
            onClick={() => setCrop(c => ({ ...c, fillFrame: true, zoom: Math.max(c.zoom, 1.35) }))}>Fill crop</button>
          <button type="button" onClick={() => setCrop(initialCrop)}>Reset crop</button>
        </div>
        <div className="zoom-bar">
          <span>Zoom {crop.zoom.toFixed(2)}×</span>
          <input type="range" min={1} max={2.5} step={0.05} value={crop.zoom} aria-label="Zoom"
            onChange={e => setCrop({ ...crop, zoom: Number(e.target.value) })} />
          <button type="button" className="step-pill" disabled={chapter <= 1}
            onClick={() => setChapter(c => Math.max(1, c - 1))}>Earlier</button>
          <button type="button" className="step-pill" disabled={chapter >= 12}
            onClick={() => setChapter(c => Math.min(12, c + 1))}>Later</button>
        </div>
        <p className="crop-hint">Drag or pinch inside the artwork to frame a panel.</p>
      </div>}

      {!grid && tab === 2 && <div className="caption-controls">
        <input className="studio-input" maxLength={80} placeholder="Optional quote or note…" aria-label="Optional quote or note"
          value={quote} onChange={e => setQuote(e.target.value)} />
        <div className="editor-options">
          <button type="button" aria-pressed={hideChapter} onClick={() => setHideChapter(v => !v)}>Hide chapter #</button>
        </div>
      </div>}

      <div className="editor-actions">
        <button type="button" disabled={!ready} onClick={() => output(false)}><Icon name="save" size={16} /> Save PNG</button>
        <button type="button" className="solid" disabled={!ready} onClick={() => output(true)}>
          <Icon name="share" size={16} /> {grid ? 'Share 3×3' : 'Share Print'}
        </button>
      </div>
    </div>
  </div>;
}
