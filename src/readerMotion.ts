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

// Protect the reader's white clothing and face. Outside this outline, the
// white of the paper may be sky between strands or a highlight inside a lock.
const silhouette = `M289 525 L301 670 L376 699 L390 721 Q407 728 412 738 Q433 791 467 761 L496 740 L499 747 L506 771
  L520 788 L564 813 L552 822 L525 834 L477 837 Q414 842 395 848 L373 890 Q311 914 276 983
  L267 1059 L257 1083 L202 1124 L202 1082 L209 1044 Q248 1039 238 1029 L233 1025 L224 1023
  L229 1006 Q267 984 233 979 L221 979 L212 962 Q229 936 200 936 L187 936 L93 778 Q86 766 69 771
  L28 790 Q13 796 21 810 L74 904 L47 924 Q40 931 45 943 L54 981 L55 1001 Q48 1041 74 1051
  Q72 1061 95 1083 L127 1131 Q71 1169 81 1196 L62 1254 L977 1254 L1001 1160 Q962 1071 931 1006
  Q924 953 873 911 L870 889 L846 878 L851 798 Q849 783 788 784 L766 783 L733 721 L663 521 L607 381 Z`;

function liftPaper(ctx: CanvasRenderingContext2D) {
  const pixels = ctx.getImageData(0, 0, SIZE, SIZE);
  const data = pixels.data;
  const mask = surface(SIZE, SIZE);
  // The soft center protects the forehead and face. The gold ink itself
  // defines the sun's rim, so no circular edge can run through the hair.
  const fade = mask.createRadialGradient(474, 400, 230, 474, 400, 332);
  fade.addColorStop(0, '#fff');
  fade.addColorStop(1, 'transparent');
  mask.fillStyle = fade;
  mask.fillRect(0, 0, SIZE, SIZE);
  mask.fillStyle = '#fff';
  mask.fill(new Path2D(silhouette));
  const foreground = mask.getImageData(0, 0, SIZE, SIZE).data;

  // A summed-area table makes the local ink coverage a constant-time lookup.
  // Only prepare it on load, never in the animation loop.
  const stride = SIZE + 1;
  const radius = 16;
  const ink = new Uint32Array(stride * stride);
  for (let y = 0; y < SIZE; y++) {
    let row = 0;
    for (let x = 0; x < SIZE; x++) {
      const p = (y * SIZE + x) * 4;
      const i = y * stride + x + 1;
      if (data[p + 1] < 90) row++;
      ink[i + stride] = ink[i] + row;
    }
  }

  for (let y = 0; y < SIZE; y++) {
    const top = Math.max(0, y - radius) * stride;
    const bottom = Math.min(SIZE, y + radius + 1) * stride;
    for (let x = 0; x < SIZE; x++) {
      const p = (y * SIZE + x) * 4;
      if (foreground[p + 3] === 255) continue;
      const left = Math.max(0, x - radius);
      const right = Math.min(SIZE, x + radius + 1);
      const dark = ink[bottom + right] - ink[bottom + left] - ink[top + right] + ink[top + left];
      const density = dark / ((right - left) * ((bottom - top) / stride));
      const shine = clamp((density - 0.5) / 0.24);
      const gold = clamp((data[p] - data[p + 2] - 5) / 28);
      const keep = Math.max(shine, gold, foreground[p + 3] / 255);
      const alpha = keep + (1 - keep) * clamp((249 - data[p + 1]) / 237);
      data[p + 3] = alpha * 255;
      // Remove the white matte from partially transparent strokes.
      if (alpha > 0 && alpha < 1) {
        for (let c = p; c < p + 3; c++) data[c] = 254 - (254 - data[c]) / alpha;
      }
    }
  }
  ctx.putImageData(pixels, 0, 0);
}

// Keep the ink continuous across crossing strands. The tips bend together
// along a chain of flexible sections, while fine flyaways move independently.
const startX = 805;
const width = SIZE - startX;

function prepareHair(base: CanvasRenderingContext2D) {
  const pixels = base.getImageData(startX, 0, width, SIZE);
  const hair = surface(width, SIZE);
  const layer = hair.createImageData(width, SIZE);
  layer.data.set(pixels.data);
  for (let y = 0; y < SIZE; y++) {
    const root = Math.min(200, Math.max(0, y - 690) * 0.64);
    for (let x = 0; x < width; x++) {
      const alpha = (y * width + x) * 4 + 3;
      // Keep the collar and the roots still, overlapping the moving ink.
      const blend = (x - root) / 36;
      layer.data[alpha] *= clamp(blend);
      pixels.data[alpha] *= 1 - clamp(blend - 1);
    }
  }
  base.putImageData(pixels, startX, 0);
  hair.putImageData(layer, 0, 0);
  const bends = Array.from({ length: 8 }, () => ({ slope: 0, speed: 0 }));
  return { drawing: hair.canvas, bends };
}

function breeze(time: number) {
  return 0.62 * Math.sin(time * 1.61) + 0.32 * Math.sin(time * 2.22 + 1.3)
    + 0.23 * Math.sin(time * 0.63 - 0.2);
}

type Hair = ReturnType<typeof prepareHair>;

function paintHair(ctx: CanvasRenderingContext2D, hair: Hair, time: number, dt: number) {
  const wind = breeze(time);
  const density = ctx.canvas.width / SIZE;
  let left = Math.ceil(startX * density) / density;
  let lift = 0;
  for (const [i, bend] of hair.bends.entries()) {
    const t = (i + 1) / hair.bends.length;
    const lag = time - t * 0.74;
    const target = t * (0.115 * breeze(lag) + 0.014 * Math.sin(lag * 3.2));
    const stiffness = 68 - t * 30;
    bend.speed += ((target - bend.slope) * stiffness - 1.55 * Math.sqrt(stiffness) * bend.speed) * dt;
    bend.slope += bend.speed * dt;

    // Meet at the same device pixel and the same displacement at each joint.
    const right = Math.round((startX + width * t) * density) / density;
    const span = right - left;
    ctx.save();
    ctx.translate(left, lift);
    ctx.transform(1, bend.slope, 0, 1, 0, 0);
    ctx.drawImage(hair.drawing, left - startX, 0, span, SIZE, 0, 0, span, SIZE);
    ctx.restore();
    lift += span * bend.slope;
    left = right;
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
  motionCanvas: HTMLCanvasElement,
) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const base = baseCanvas.getContext('2d', { willReadFrequently: true });
  const moving = motionCanvas.getContext('2d');
  if (!base || !moving) return;

  let hair: Hair | undefined;
  let sprites: HTMLCanvasElement[] = [];
  let visible = false;
  let frame = 0;
  let elapsed = 0;
  let last = 0;

  function paintFrame(dt: number) {
    if (!hair || !moving) return;
    moving.clearRect(0, 0, SIZE, SIZE);
    paintHair(moving, hair, elapsed, dt);
    paintLeaves(moving, sprites, elapsed);
  }

  function draw(now: number) {
    if (!hair || !moving) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    elapsed += dt;
    last = now;
    paintFrame(dt);
    frame = requestAnimationFrame(draw);
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (document.hidden || !source.naturalWidth || !base || !moving) return;
    if (!visible && portrait.dataset.ready) return;
    if (reduced.matches) {
      if (portrait.dataset.ready !== 'still') {
        moving.clearRect(0, 0, SIZE, SIZE);
        baseCanvas.width = baseCanvas.height = SIZE;
        base.drawImage(source, 0, 0, SIZE, SIZE);
        liftPaper(base);
        hair = undefined;
        sprites = [];
        delete portrait.dataset.animated;
        portrait.dataset.ready = 'still';
      }
      return;
    }
    if (!hair) {
      baseCanvas.width = baseCanvas.height = SIZE;
      sprites = prepareArtwork(source, base);
      liftPaper(base);
      hair = prepareHair(base);
      paintFrame(0);
      portrait.dataset.ready = 'moving';
      portrait.dataset.animated = '';
    }
    if (visible && !portrait.classList.contains('paused')) frame = requestAnimationFrame(draw);
  }

  const resize = new ResizeObserver(() => {
    const size = Math.min(SIZE, Math.ceil(motionCanvas.clientWidth * devicePixelRatio));
    if (!size) return;
    if (motionCanvas.width === size && motionCanvas.height === size) return;
    motionCanvas.width = motionCanvas.height = size;
    moving.setTransform(size / SIZE, 0, 0, size / SIZE, 0, 0);
    paintFrame(0);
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
    delete portrait.dataset.ready;
  };
}
