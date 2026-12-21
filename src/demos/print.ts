// One coordinate system for the preview, drag targets and 3× PNG output.
export const ratios = { '1:1 Square': 360, '4:5 Feed': 450, '9:16 Story': 640 };
export type Ratio = keyof typeof ratios;
export type Rect = [number, number, number, number];
export type Crop = { zoom: number; x: number; y: number };
type Context = CanvasRenderingContext2D;
const mono = '"Geist Mono", monospace';
const sans = 'Inter, sans-serif';

export function gridRects(height: number, layout: number): Rect[] {
  const cols = layout === 2 ? 4 : 3;
  const w = (334 - (cols - 1) * 4) / cols;
  const h = (height - 88 - (layout === 1 ? 62 : 0)) / 3;
  const rect = (col: number, row: number, span = 1): Rect =>
    [13 + col * (w + 4), 42 + row * (h + 4), (w + 4) * span - 4, (h + 4) * span - 4];
  if (layout === 2) return [
    rect(1, 0, 2), rect(0, 0), rect(3, 0), rect(0, 1), rect(3, 1),
    rect(0, 2), rect(1, 2), rect(2, 2), rect(3, 2),
  ];
  return Array.from({ length: 9 }, (_, i) => rect(i % 3, Math.floor(i / 3)));
}

export function panelRect(height: number, layout: number): Rect {
  if (layout === 1) return [14, 64, 332, height - 118];
  return layout === 2 ? [24, 28, 312, height - 106] : [18, 18, 324, height - 94];
}

export function overflow(img: HTMLImageElement, rect: Rect, zoom: number) {
  const [, , w, h] = rect;
  const scale = Math.max(w / img.width, h / img.height) * zoom;
  return { x: (img.width * scale - w) / 2, y: (img.height * scale - h) / 2 };
}

function picture(ctx: Context, img: HTMLImageElement, rect: Rect, crop?: Crop) {
  const [x, y, w, h] = rect;
  const edge = overflow(img, rect, crop?.zoom ?? 1);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, crop ? 0 : 4);
  ctx.clip();
  ctx.drawImage(img, x - edge.x * (1 - (crop?.x ?? 0)), y - edge.y * (1 - (crop?.y ?? 0)),
    w + edge.x * 2, h + edge.y * 2);
  ctx.restore();
}

function label(ctx: Context, value: string, x: number, y: number, size: number, max: number,
  right = false, type = mono, bold = false) {
  ctx.textAlign = right ? 'right' : 'left';
  ctx.font = (bold ? 'bold ' : '') + size + 'px ' + type;
  ctx.fillText(value, x, y, max);
}

// Derive a subdued paper or ink colour from the actual image.
function tint(ctx: Context, img: HTMLImageElement, light: boolean) {
  ctx.drawImage(img, 0, 0, 12, 12);
  const data = ctx.getImageData(0, 0, 36, 36).data;
  const channels = [0, 0, 0];
  for (let i = 0; i < data.length; i += 4) {
    for (let j = 0; j < 3; j++) channels[j] += data[i + j];
  }
  return 'rgb(' + channels.map(sum => Math.round((light ? 168 : 4) + sum / 1296 * 0.32)).join(',') + ')';
}

export function paintGrid(ctx: Context, height: number, ratio: Ratio, layout: number, finish: number,
  tiles: { title: string; image: HTMLImageElement }[], title: string, handle: string) {
  ctx.fillStyle = finish === 2 ? tint(ctx, tiles[0].image, false) : finish === 1 ? '#F5F2EB' : '#101012';
  ctx.fillRect(0, 0, 360, height);
  ctx.fillStyle = finish === 1 ? '#141414' : '#FFFFFF';
  ctx.globalAlpha = 0.2;
  for (let y = 10; y < height; y += 18) {
    for (let x = 10; x < 360; x += 18) ctx.fillRect(x, y, 1.4, 1.4);
  }
  ctx.globalAlpha = 1;
  label(ctx, title, 13, 29, 15, 224, false, sans, true);
  label(ctx, '@' + handle.replace(/^@/, ''), 347, 27, 9, 96, true);
  gridRects(height, layout).forEach((rect, i) => {
    picture(ctx, tiles[i].image, rect);
    if (layout === 1) {
      label(ctx, (i + 1) + '. ' + tiles[i].title, 13 + (i % 3) * 113, height - 80 + Math.floor(i / 3) * 18, 9, 109, false, sans);
    }
  });
  label(ctx, '餅ク MOCHIKU', 13, height - 13, 10, 130);
  label(ctx, ratio.split(' ')[0], 347, height - 13, 10, 70, true);
}

export function paintPrint(ctx: Context, height: number, layout: number, finish: number,
  image: HTMLImageElement, crop: Crop, caption: string[]) {
  ctx.fillStyle = finish === 2 ? tint(ctx, image, true) : finish === 1 ? '#F5F2EB' : '#101012';
  ctx.fillRect(0, 0, 360, height);
  ctx.fillStyle = finish ? '#141414' : '#E0E0E0';
  const rect = panelRect(height, layout);
  picture(ctx, image, rect, crop);
  if (layout === 2) {
    for (let y = 10; y < height - 10; y += 15) {
      ctx.fillRect(6, y, 9, 7);
      ctx.fillRect(345, y, 9, 7);
    }
    label(ctx, '▸ 01    ·    02    ·    03    ·    04    ·    05    ·    06', 24, 18, 9, 312);
  }
  const left = rect[0];
  const right = 360 - left;
  const row = height - (layout === 1 ? 31 : 44);
  if (layout === 1) {
    label(ctx, caption[0], 14, 49, 36, 332, false, sans, true);
    ctx.fillRect(14, height - 44, 332, 1);
  } else label(ctx, caption[0], left, row, 11, 152, false, sans, true);
  label(ctx, caption[1], left, height - 22, 10, 145, false, sans);
  label(ctx, caption[2], right, row, 10, 155, true);
  label(ctx, '餅ク MOCHIKU', right, height - (layout === 1 ? 13 : 22), 10, 130, true);
}
