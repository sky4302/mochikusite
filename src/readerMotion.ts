// The artwork is a square, flattened ink drawing. All coordinates are in its
// original pixel space. Prepare the moving pieces once, never read back a frame.
const SIZE = 1254;
const TAU = Math.PI * 2;
const clamp = (x: number) => Math.max(0, Math.min(1, x));

function surface(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext('2d', { willReadFrequently: true })!;
}

function cutout(source: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const ctx = surface(w, h);
  ctx.drawImage(source, x, y, w, h, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h);
  const rgba = pixels.data;
  for (let i = 0; i < rgba.length; i += 4) {
    // Lift the paper from gold and black flecks, retaining the printed grain.
    rgba[i + 3] = 255 * clamp((245 - rgba[i + 2]) / 75);
  }
  ctx.putImageData(pixels, 0, 0);
  return ctx.canvas;
}

function prepareArtwork(source: HTMLImageElement, base: CanvasRenderingContext2D) {
  const sprites = [
    cutout(source, 245, 790, 43, 44),
    cutout(source, 1131, 1075, 47, 43),
    cutout(source, 884, 121, 90, 84),
    cutout(source, 21, 512, 31, 28),
  ];
  base.drawImage(source, 0, 0, SIZE, SIZE);
  // The stationary copy needs clear paper where the original leaves were.
  base.fillStyle = '#fefefe';
  for (const [x, y, w, h] of [
    [66, 405, 44, 37], [20, 510, 34, 32], [89, 559, 74, 72],
    [32, 648, 43, 35], [193, 760, 30, 22], [245, 789, 43, 44],
    [272, 889, 29, 26], [804, 204, 44, 39], [884, 121, 90, 84],
    [984, 215, 31, 27], [1064, 47, 32, 26], [861, 292, 38, 33],
    [1099, 1049, 26, 26], [1131, 1075, 47, 43],
  ]) base.fillRect(x, y, w, h);

  // Continue the neighbouring ink or fabric texture under the three foreground leaves.
  for (const [x, y, dx, dy] of [[765, 433, -36, -8], [958, 707, 36, 18], [855, 975, -30, -19]]) {
    base.save();
    base.beginPath();
    base.ellipse(x, y, 27, 14, -0.78, 0, TAU);
    base.clip();
    base.drawImage(source, -dx, -dy);
    base.restore();
  }
  return sprites;
}

// Each separation follows a gap between ink strokes. Knots are spaced 75px
// apart from x=805. The back locks hang lower and carry more inertia.
const partings = [
  [327, 306, 258, 204, 144, 105, 91],
  [393, 389, 341, 277, 265, 249, 242],
  [459, 453, 453, 409, 381, 340, 308],
  [569, 574, 551, 502, 482, 476, 466],
  [662, 657, 626, 577, 558, 571, 576],
  [751, 751, 752, 724, 729, 768, 766],
  [887, 882, 891, 879, 851, 847, 841],
];
const startX = 805;
const width = SIZE - startX;

function prepareLocks(base: CanvasRenderingContext2D) {
  const pixels = base.getImageData(startX, 0, width, SIZE);
  const rgba = pixels.data;
  const locks = [310, 360, 430, 504, 602, 713, 805, 927].map((pivotY, i) => {
    const top = i ? Math.min(...partings[i - 1]) - 1 : 0;
    const bottom = i < partings.length ? Math.max(...partings[i]) + 1 : SIZE;
    const ctx = surface(width, bottom - top);
    return { ctx, top, pivotY, pixels: ctx.createImageData(width, bottom - top) };
  });

  for (let x = 0; x < width; x++) {
    const knot = Math.floor(x / 75);
    const t = (x % 75) / 75;
    const splits = partings.map(row => row[knot] * (1 - t) + row[knot + 1] * t);
    let layer = 0;
    for (let y = 0; y < SIZE; y++) {
      if (y >= splits[layer]) layer++;
      // The shoulder, collar and the roots never move.
      const anchor = Math.min(1005, startX + Math.max(0, y - 690) * 0.64);
      const weight = clamp((startX + x - anchor) / 58);
      if (weight === 0) continue;
      const src = (y * width + x) * 4;
      const lock = locks[layer];
      const dst = ((y - lock.top) * width + x) * 4;
      const color = lock.pixels.data;
      const alpha = clamp((249 - rgba[src + 1]) / 237);
      color[dst] = 11;
      color[dst + 1] = 11;
      color[dst + 2] = 15;
      // Overlap solid ink at the roots. Fading both layers at the same
      // location would reveal the white paper through a dark lock.
      color[dst + 3] = 255 * alpha * clamp(2 * weight);
      const erase = clamp(2 * weight - 1);
      for (let c = 0; c < 3; c++) rgba[src + c] += erase * (254 - rgba[src + c]);
    }
  }
  base.putImageData(pixels, startX, 0);
  return locks.map(({ ctx, pixels, top, pivotY }) => {
    ctx.putImageData(pixels, 0, 0);
    return {
      drawing: ctx.canvas, top, pivotY,
      pivotX: Math.max(startX, startX + (pivotY - 690) * 0.64),
      angle: 0, velocity: 0,
    };
  });
}

function breeze(time: number) {
  return 0.62 * Math.sin(time * 1.61) + 0.32 * Math.sin(time * 2.22 + 1.3)
    + 0.23 * Math.sin(time * 0.63 - 0.2);
}

type Lock = ReturnType<typeof prepareLocks>[number];

function paintHair(ctx: CanvasRenderingContext2D, locks: Lock[], time: number, dt: number) {
  const wind = breeze(time);
  for (let i = locks.length - 1; i >= 0; i--) {
    const lock = locks[i];
    // A damped hinge keeps the light outer tips responsive. Delay each row
    // slightly so the breeze passes through the hair from top to bottom.
    const lag = time - i * 0.108;
    const flutter = Math.sin(3.2 * lag + i * 1.7);
    const target = (0.068 - 0.003 * i) * (breeze(lag) + 0.15 * flutter);
    const stiffness = 64 - i * 4;
    lock.velocity += ((target - lock.angle) * stiffness - 1.55 * Math.sqrt(stiffness) * lock.velocity) * dt;
    lock.angle += lock.velocity * dt;
    ctx.save();
    ctx.translate(lock.pivotX, lock.pivotY);
    ctx.rotate(lock.angle);
    // Leave enough artwork past the right edge for the tips to lift.
    ctx.scale(1.075, 1);
    ctx.drawImage(lock.drawing, startX - lock.pivotX, lock.top - lock.pivotY);
    ctx.restore();
  }

  // Fine flyaways trail behind the heavier ink shapes. Only the ends lift.
  ctx.strokeStyle = 'rgba(17, 16, 21, .76)';
  for (const [i, strand] of flyaways.entries()) {
    const [x, y, ax, ay, bx, by, endY] = strand;
    const tip = 36 * breeze(time - 0.48 - i * 0.13) + 8 * Math.sin(time * 3.6 + i);
    ctx.lineWidth = 0.85 + (i % 3) * 0.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(ax, ay + 4 * wind, bx, by + 28 * breeze(time - i * 0.14), 1300, endY + tip);
    ctx.stroke();
  }
}

const flyaways = [
  [660, 260, 935, 451, 1088, 45, 89],
  [712, 316, 996, 515, 1044, 50, 197],
  [747, 425, 1064, 495, 996, 177, 322],
  [731, 495, 1020, 650, 1113, 301, 350],
  [811, 566, 1030, 576, 1095, 379, 557],
  [795, 633, 945, 794, 1169, 509, 606],
  [818, 670, 1063, 861, 1100, 555, 736],
  [863, 764, 1016, 957, 1181, 662, 839],
  [921, 897, 1108, 1031, 1137, 905, 945],
  [946, 937, 1045, 1096, 1223, 971, 1044],
];

// Start/end, duration, phase, size, sprite. The paths skirt the eyes and phone.
const flights = [
  [-60, 610, 296, 238, 6.4, 0.38, 31, 0],
  [-32, 848, 353, 575, 8.1, 0.63, 38, 1],
  [-60, 486, 435, 49, 8.6, 0.29, 26, 3],
  [-42, 725, 228, 408, 9.5, 0.58, 56, 2],
  [49, 325, 805, -46, 7.4, 0.51, 27, 0],
  [349, 90, 1340, 193, 9.8, 0.65, 54, 2],
  [505, 229, 1295, 12, 6.1, 0.38, 32, 1],
  [679, 328, 1370, 75, 5.4, 0.68, 38, 0],
  [470, 471, 1319, 389, 6.1, 0.32, 35, 1],
  [789, 631, 1312, 418, 4.9, 0.74, 27, 0],
  [540, 831, 1335, 660, 7.5, 0.55, 43, 0],
  [277, 1090, 1290, 856, 8.3, 0.74, 33, 1],
  [936, 1215, 1315, 874, 6.7, 0.42, 40, 1],
  [118, 950, 351, 766, 5.6, 0.48, 24, 3],
];

function paintLeaves(ctx: CanvasRenderingContext2D, sprites: HTMLCanvasElement[], time: number) {
  // Integrating the shared breeze changes speed smoothly without reversing the flow.
  const travel = time - 0.18 * Math.cos(time * 1.61) - 0.06 * Math.cos(time * 2.22 + 1.3);
  flights.forEach(([sx, sy, ex, ey, duration, phase, size, sprite], i) => {
    const u = (phase + travel / duration) % 1;
    const wave = u * TAU + i * 2.39;
    const turn = time * (1.6 + (i % 3) * 0.39) + i;
    const x = sx + (ex - sx) * u + Math.sin(wave * 2) * 13;
    const y = sy + (ey - sy) * u + 42 * Math.sin(wave) + 13 * Math.sin(2 * wave + 0.3);
    const width = size * (1 + 0.12 * Math.sin(wave));
    const height = width * (sprite === 2 ? 0.92 : 0.28 + 0.7 * Math.abs(Math.cos(turn)));
    ctx.save();
    ctx.globalAlpha = clamp(Math.min(u, 1 - u) * 6) * (sprite === 2 ? 0.76 : 0.96);
    ctx.translate(x, y);
    ctx.rotate(sprite === 2 ? wave : 0.8 * Math.sin(turn) + 0.45 * Math.cos(wave));
    ctx.drawImage(sprites[sprite], -width / 2, -height / 2, width, height);
    ctx.restore();
  });
}

export function startReaderMotion(
  portrait: HTMLDivElement,
  source: HTMLImageElement,
  baseCanvas: HTMLCanvasElement,
  highlightCanvas: HTMLCanvasElement,
  motionCanvas: HTMLCanvasElement,
) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const base = baseCanvas.getContext('2d', { willReadFrequently: true });
  const highlights = highlightCanvas.getContext('2d');
  const moving = motionCanvas.getContext('2d');
  if (!base || !highlights || !moving) return;

  let locks: Lock[] | undefined;
  let sprites: HTMLCanvasElement[] = [];
  let visible = false;
  let frame = 0;
  let elapsed = 0;
  let last = 0;

  function draw(now: number) {
    if (!locks || !moving) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    elapsed += dt;
    last = now;
    moving.clearRect(0, 0, SIZE, SIZE);
    paintHair(moving, locks, elapsed, dt);
    paintLeaves(moving, sprites, elapsed);
    frame = requestAnimationFrame(draw);
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (reduced.matches) {
      delete portrait.dataset.animated;
      return;
    }
    if (!visible || document.hidden || !source.naturalWidth || !base || !highlights) return;
    if (!locks) {
      baseCanvas.width = baseCanvas.height = SIZE;
      highlightCanvas.width = highlightCanvas.height = SIZE;
      sprites = prepareArtwork(source, base);
      highlights.drawImage(baseCanvas, 0, 0);
      locks = prepareLocks(base);
    }
    portrait.dataset.animated = '';
    if (!portrait.classList.contains('paused')) frame = requestAnimationFrame(draw);
  }

  const resize = new ResizeObserver(() => {
    const size = Math.min(SIZE, Math.ceil(motionCanvas.clientWidth * devicePixelRatio));
    if (motionCanvas.width === size && motionCanvas.height === size) return;
    motionCanvas.width = motionCanvas.height = size;
    moving.setTransform(size / SIZE, 0, 0, size / SIZE, 0, 0);
    if (locks) {
      paintHair(moving, locks, elapsed, 0);
      paintLeaves(moving, sprites, elapsed);
    }
  });
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const controls = new MutationObserver(sync);
  controls.observe(portrait, { attributes: true, attributeFilter: ['class'] });
  resize.observe(motionCanvas);
  visibility.observe(portrait);
  source.addEventListener('load', sync);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  return () => {
    cancelAnimationFrame(frame);
    controls.disconnect();
    resize.disconnect();
    visibility.disconnect();
    source.removeEventListener('load', sync);
    document.removeEventListener('visibilitychange', sync);
    reduced.removeEventListener('change', sync);
    delete portrait.dataset.animated;
  };
}
