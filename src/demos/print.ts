// One coordinate system for the preview, drag targets and 3× PNG output.
export const ratios = { '1:1 Square': 360, '4:5 Feed': 450, '9:16 Story': 640 };
export type Ratio = keyof typeof ratios;
export type Rect = [number, number, number, number];
export type Crop = { zoom: number; x: number; y: number; fillFrame: boolean };

type Context = CanvasRenderingContext2D;
const mono = '"Geist Mono", monospace';
const sans = 'Inter, sans-serif';
const serif = 'Newsreader, Georgia, serif';

export function gridRects(height: number, layout: number): Rect[] {
  if (layout === 2) {
    // Hero #1 + 8: featured #1 banner at top + 2x4 grid below
    const heroH = Math.round((height - 86) * 0.27);
    const tileW = (334 - 3 * 5) / 4;
    const gridTop = 44 + heroH + 6;
    const tileH = (height - gridTop - 32 - 5) / 2;
    const heroRect: Rect = [14, 44, Math.round(heroH * 0.68), heroH];
    const rest = Array.from({ length: 8 }, (_, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      return [14 + col * (tileW + 5), gridTop + row * (tileH + 5), tileW, tileH] as Rect;
    });
    return [heroRect, ...rest];
  }
  const cols = 3;
  const w = (334 - (cols - 1) * 5) / cols;
  const legendSpace = layout === 1 ? 74 : 0;
  const h = (height - 86 - legendSpace) / 3;
  return Array.from({ length: 9 }, (_, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    return [13 + col * (w + 5), 42 + row * (h + 5), w, h] as Rect;
  });
}

export function panelRect(height: number, layout: number, hasQuote: boolean): Rect {
  const bottomSpace = hasQuote ? 104 : 74;
  if (layout === 1) return [14, 52, 332, height - 52 - bottomSpace];
  if (layout === 2) return [16, 46, 328, height - 46 - bottomSpace];
  return [18, 18, 324, height - 18 - bottomSpace];
}

export function overflow(img: HTMLImageElement, rect: Rect, zoom: number, fillFrame = false) {
  const [, , w, h] = rect;
  const imgAspect = img.width / Math.max(1, img.height);
  const frameAspect = w / Math.max(1, h);
  const coverScale = Math.max(w / img.width, h / img.height);
  const containScale = Math.min(w / img.width, h / img.height);
  const baseScale = fillFrame || Math.abs(imgAspect - frameAspect) < 0.35 ? coverScale : containScale;
  const scale = baseScale * zoom;
  const drawW = img.width * scale;
  const drawH = img.height * scale;
  return {
    drawW,
    drawH,
    x: Math.max(0, (drawW - w) / 2),
    y: Math.max(0, (drawH - h) / 2),
  };
}

function picture(ctx: Context, img: HTMLImageElement, rect: Rect, radius: number, crop?: Crop) {
  const [x, y, w, h] = rect;
  const edge = overflow(img, rect, crop?.zoom ?? 1, crop ? crop.fillFrame : true);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.clip();
  const baseDx = x + (w - edge.drawW) / 2;
  const baseDy = y + (h - edge.drawH) / 2;
  const panDx = crop ? crop.x * edge.x : 0;
  const panDy = crop ? crop.y * edge.y : 0;
  ctx.drawImage(img, baseDx + panDx, baseDy + panDy, edge.drawW, edge.drawH);
  ctx.restore();
}

function label(ctx: Context, value: string, x: number, y: number, size: number, max: number,
  right = false, type = mono, weight = 'normal') {
  ctx.textAlign = right ? 'right' : 'left';
  ctx.font = `${weight} ${size}px ${type}`;
  ctx.fillText(value, x, y, max);
}

function extractPalette(ctx: Context, img: HTMLImageElement): [string, string] {
  ctx.drawImage(img, 0, 0, 12, 12);
  const data = ctx.getImageData(0, 0, 36, 36).data;
  const channels = [0, 0, 0];
  for (let i = 0; i < data.length; i += 4) {
    for (let j = 0; j < 3; j++) channels[j] += data[i + j];
  }
  const r = Math.round(channels[0] / 1296 * 0.42);
  const g = Math.round(channels[1] / 1296 * 0.42);
  const b = Math.round(channels[2] / 1296 * 0.42);
  return [`rgba(${r},${g},${b},0.72)`, `rgba(${Math.max(12, b)},${Math.max(16, r)},${Math.min(72, g + 24)},0.65)`];
}

export interface GridPaintOptions {
  showRanks: boolean;
  roundedCorners: boolean;
  hideUsername: boolean;
}

export function paintGrid(
  ctx: Context,
  height: number,
  ratio: Ratio,
  layout: number,
  finish: number,
  tiles: { title: string; author: string; image: HTMLImageElement }[],
  title: string,
  handle: string,
  opts: GridPaintOptions,
) {
  const palette = finish === 2 ? extractPalette(ctx, tiles[0].image) : null;
  const bg = finish === 1 ? '#F4EFE4' : finish === 2 ? '#101218' : '#111216';
  const ink = finish === 1 ? '#17181B' : '#F3F5F8';
  const muted = finish === 1 ? '#5D6068' : finish === 2 ? '#C0C6D4' : '#A0A6B4';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 360, height);

  if (palette) {
    const g1 = ctx.createRadialGradient(55, 65, 10, 55, 65, 250);
    g1.addColorStop(0, palette[0]);
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, 360, height);

    const g2 = ctx.createRadialGradient(310, height - 60, 10, 310, height - 60, 260);
    g2.addColorStop(0, palette[1]);
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, 360, height);
  } else {
    ctx.fillStyle = ink;
    ctx.globalAlpha = finish === 1 ? 0.1 : 0.14;
    for (let y = 10; y < height; y += 18) {
      for (let x = 10; x < 360; x += 18) ctx.fillRect(x, y, 1.2, 1.2);
    }
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = ink;
  label(ctx, title.toUpperCase(), 13, 28, 13, 224, false, sans, '800');
  if (!opts.hideUsername) {
    ctx.fillStyle = muted;
    label(ctx, '@' + handle.replace(/^@/, '').toUpperCase(), 347, 27, 9, 96, true, mono, '500');
  }

  const radius = opts.roundedCorners ? 7 : 2;
  const rects = gridRects(height, layout);

  if (layout === 2 && tiles[0]) {
    const hr = rects[0];
    ctx.fillStyle = finish === 1 ? 'rgba(23,24,27,0.06)' : 'rgba(243,245,248,0.06)';
    ctx.beginPath();
    ctx.roundRect(14, hr[1], 332, hr[3], radius);
    ctx.fill();
    ctx.strokeStyle = finish === 1 ? 'rgba(23,24,27,0.16)' : 'rgba(243,245,248,0.16)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const textX = 14 + hr[2] + 18;
    ctx.fillStyle = muted;
    label(ctx, '#1 FAVORITE PICK', textX, hr[1] + 24, 8.5, 220, false, mono, '700');
    ctx.fillStyle = ink;
    label(ctx, tiles[0].title, textX, hr[1] + 44, 13, 210, false, sans, '700');
    ctx.fillStyle = muted;
    label(ctx, tiles[0].author, textX, hr[1] + 60, 10, 210, false, sans, '500');
  }

  rects.forEach((rect, i) => {
    const tile = tiles[i];
    if (!tile) return;
    const drawRect: Rect = layout === 2 && i === 0 ? [rect[0] + 7, rect[1] + 7, rect[2] - 14, rect[3] - 14] : rect;
    picture(ctx, tile.image, drawRect, radius);
    if (opts.showRanks && !(layout === 2 && i === 0)) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
      ctx.beginPath();
      ctx.roundRect(drawRect[0] + 4, drawRect[1] + 4, 16, 13, 4);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      label(ctx, String(i + 1), drawRect[0] + 9, drawRect[1] + 13, 8, 16, false, mono, '700');
    }
  });

  if (layout === 1) {
    const startY = height - 92;
    for (let i = 0; i < 9; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      ctx.fillStyle = col === 0 ? ink : muted;
      label(ctx, `0${i + 1} ${tiles[i].title}`, 14 + col * 168, startY + row * 14, 8.5, 160, false, mono, '500');
    }
  }

  ctx.fillStyle = muted;
  label(ctx, '餅ク MOCHIKU', 13, height - 13, 9, 130, false, mono, '700');
  label(ctx, ratio.split(' ')[0], 347, height - 13, 8.5, 70, true, mono, '500');
}

export interface PrintPaintOptions {
  quote: string;
  hideChapter: boolean;
  chapter: number;
}

export function paintPrint(
  ctx: Context,
  height: number,
  layout: number,
  finish: number,
  image: HTMLImageElement,
  crop: Crop,
  opts: PrintPaintOptions,
) {
  // Real PanelPrintDialog.kt tokens:
  // PURE_INK (#101114 / artWell #181A20), WARM_PAPER (#F4EFE4 / artWell #E9E2D3), AUTO_TINT (#101218 / artWell #181B24)
  const palette = finish === 2 ? extractPalette(ctx, image) : null;
  const bg = finish === 1 ? '#F4EFE4' : finish === 2 ? '#101218' : '#101114';
  const artWell = finish === 1 ? '#E9E2D3' : finish === 2 ? '#181B24' : '#181A20';
  const ink = finish === 1 ? '#17181B' : finish === 2 ? '#F5F7FA' : '#F3F5F8';
  const muted = finish === 1 ? '#5D6068' : finish === 2 ? '#C2C8D6' : '#A0A6B4';
  const borderCol = finish === 1 ? 'rgba(23, 24, 27, 0.22)' : 'rgba(243, 245, 248, 0.22)';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 360, height);

  if (palette) {
    const g1 = ctx.createRadialGradient(70, 80, 10, 70, 80, 260);
    g1.addColorStop(0, palette[0]);
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, 360, height);

    const g2 = ctx.createRadialGradient(300, height - 70, 10, 300, height - 70, 270);
    g2.addColorStop(0, palette[1]);
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, 360, height);
  } else if (layout === 2) {
    ctx.fillStyle = ink;
    ctx.globalAlpha = finish === 1 ? 0.1 : 0.14;
    for (let y = 12; y < height; y += 18) {
      for (let x = 12; x < 360; x += 18) ctx.fillRect(x, y, 1.1, 1.1);
    }
    ctx.globalAlpha = 1;
  }

  const trimmedQuote = opts.quote.trim();
  const rect = panelRect(height, layout, trimmedQuote.length > 0);
  const [rx, ry, rw, rh] = rect;

  if (layout === 1) {
    ctx.fillStyle = ink;
    label(ctx, 'Lantern Shrine', 14, 34, 15, 240, false, sans, '800');
    ctx.fillStyle = muted;
    label(ctx, opts.hideChapter ? 'PRINT' : 'P. 3', 346, 34, 9, 80, true, mono, '600');
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.65;
    ctx.fillRect(14, 42, 332, 1);
    ctx.globalAlpha = 1;
  } else if (layout === 2) {
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.roundRect(16, 16, 328, 22, 4);
    ctx.stroke();
    ctx.fillStyle = muted;
    label(ctx, 'MKU FILM PRINT', 24, 30, 8, 180, false, mono, '600');
    label(ctx, opts.hideChapter ? 'ARCHIVE' : 'P. 3', 336, 30, 8, 80, true, mono, '600');
  }

  // Art well surface + border
  ctx.fillStyle = artWell;
  ctx.beginPath();
  ctx.roundRect(rx, ry, rw, rh, 4);
  ctx.fill();

  picture(ctx, image, rect, 4, crop);

  ctx.strokeStyle = borderCol;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(rx, ry, rw, rh, 4);
  ctx.stroke();

  if (trimmedQuote.length > 0) {
    const qy = ry + rh + 14;
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.75;
    ctx.fillRect(rx, qy, 2, 18);
    ctx.globalAlpha = 0.92;
    label(ctx, `“${trimmedQuote}”`, rx + 10, qy + 13, 11, rw - 12, false, serif, 'italic 500');
    ctx.globalAlpha = 1;
  }

  const footBaseY = height - 20;
  ctx.fillStyle = ink;
  label(ctx, 'LANTERN SHRINE', rx, footBaseY - 12, 11.5, 190, false, sans, '800');
  ctx.fillStyle = muted;
  label(ctx, 'K. Sato', rx, footBaseY + 2, 9.5, 140, false, sans, '500');

  const refText = opts.hideChapter ? 'MOCHIKU ARCHIVE' : `Ch. ${opts.chapter} · P. 3`;
  ctx.fillStyle = ink;
  label(ctx, refText, rx + rw, footBaseY - 12, 8.5, 150, true, mono, '600');
  ctx.fillStyle = muted;
  label(ctx, '餅ク MOCHIKU', rx + rw, footBaseY + 2, 8, 130, true, mono, '700');
}
