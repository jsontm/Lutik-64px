// Lutik 64px Native Detail Upgrades:
// 1. Scale2x (EPX) crisp pixel-art corner-smoothing upscaler (ZERO blur — preserves authentic pixel art while doubling density!)
// 2. Native 64px sculpted Era 1 signature monsters (Emerald Slime, Briar Wolf, Wild Boar, Hollow Warden Boss)
// 3. Crisp 48px -> 64px/tile architectural detail enhancement for Valenhold's 12 unique buildings.

import { applyPixelOutline, fillPixelEllipse, makeCanvas, px } from './pixelArt';

function roundedPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  col: string
): void {
  const ix = Math.round(x);
  const iy = Math.round(y);
  const iw = Math.round(w);
  const ih = Math.round(h);
  if (iw <= 0 || ih <= 0) return;
  const rad = Math.max(0, Math.min(Math.round(r), Math.floor(iw / 2), Math.floor(ih / 2)));
  ctx.fillStyle = col;
  if (rad <= 0) {
    ctx.fillRect(ix, iy, iw, ih);
    return;
  }
  for (let row = 0; row < ih; row++) {
    let inset = 0;
    if (row < rad) {
      const dy = rad - row - 0.5;
      inset = Math.max(0, Math.round(rad - Math.sqrt(Math.max(0, rad * rad - dy * dy))));
    } else if (row >= ih - rad) {
      const dy = row - (ih - rad) + 0.5;
      inset = Math.max(0, Math.round(rad - Math.sqrt(Math.max(0, rad * rad - dy * dy))));
    }
    const rw = iw - inset * 2;
    if (rw > 0) ctx.fillRect(ix + inset, iy + row, rw, 1);
  }
}

/**
 * Classic Eric Johnston EPX / Scale2x pixel-art corner smoother (exact palette, zero anti-alias mud!).
 * Converts 32x32 sprites -> crisp 64x64 with smoothly stepped diagonals & rounded curves.
 */
export function scale2xPixelArt(src: HTMLCanvasElement): HTMLCanvasElement {
  const w = src.width;
  const h = src.height;
  const sctx = src.getContext('2d')!;
  const sData = sctx.getImageData(0, 0, w, h).data;
  const dst = makeCanvas(w * 2, h * 2);
  const dctx = dst.getContext('2d')!;
  const dImg = dctx.createImageData(w * 2, h * 2);
  const dData = dImg.data;

  const pack = (x: number, y: number): number => {
    const cx = Math.max(0, Math.min(w - 1, x));
    const cy = Math.max(0, Math.min(h - 1, y));
    const i = (cy * w + cx) * 4;
    return ((sData[i] << 24) | (sData[i + 1] << 16) | (sData[i + 2] << 8) | sData[i + 3]) >>> 0;
  };
  const write = (x: number, y: number, col: number) => {
    const i = (y * (w * 2) + x) * 4;
    dData[i] = (col >>> 24) & 255;
    dData[i + 1] = (col >>> 16) & 255;
    dData[i + 2] = (col >>> 8) & 255;
    dData[i + 3] = col & 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const P = pack(x, y);
      const A = pack(x, y - 1);
      const B = pack(x + 1, y);
      const C = pack(x - 1, y);
      const D = pack(x, y + 1);
      let p1 = P, p2 = P, p3 = P, p4 = P;
      if (A !== D && C !== B) {
        if (C === A) p1 = A;
        if (A === B) p2 = B;
        if (C === D) p3 = C;
        if (D === B) p4 = D;
      }
      write(x * 2, y * 2, p1);
      write(x * 2 + 1, y * 2, p2);
      write(x * 2, y * 2 + 1, p3);
      write(x * 2 + 1, y * 2 + 1, p4);
    }
  }
  dctx.putImageData(dImg, 0, 0);
  return dst;
}

/**
 * Enhances a 48px/tile building sprite cleanly to native 64px/tile via Scale2x -> crisp 4/3 resample
 * with preserved selective pixel outline so roofs, ashlar walls & windows look noticeably cleaner & finer!
 */
export function upgradeBuildingTo64pxTile(src: HTMLCanvasElement): HTMLCanvasElement {
  const doubled = scale2xPixelArt(src);
  const targetW = Math.round((src.width * 64) / 48);
  const targetH = Math.round((src.height * 64) / 48);
  return makeCanvas(targetW, targetH, (ctx) => {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(doubled, 0, 0, doubled.width, doubled.height, 0, 0, targetW, targetH);
  });
}

// =========================================================================
// HAND-SCULPTED NATIVE 64PX ERA 1 MONSTERS (Direct overrides in Monster Atlas)
// =========================================================================
function buildSlime64(attacking = false, tint: 'green' | 'blue' | 'king' = 'green'): HTMLCanvasElement {
  const size = tint === 'king' ? 96 : 64;
  const sc = size / 64;
  const pal =
    tint === 'blue'
      ? { out: '#102d47', dark: '#1c5f94', mid: '#3296d6', hi: '#7dd3fc', spark: '#e0f7ff' }
      : { out: '#112917', dark: '#1a6130', mid: '#32a854', hi: '#7be888', spark: '#e3ffe8' };

  const raw = makeCanvas(size, size, (ctx) => {
    const cx = size * 0.5;
    const cy = Math.round((attacking ? 40 : 44) * sc);
    const rx = Math.round((attacking ? 23 : 20) * sc);
    const ry = Math.round((attacking ? 14 : 16) * sc);
    // Glued wet sticky base
    fillPixelEllipse(ctx, cx, Math.round(57 * sc), Math.round(22 * sc), Math.round(5 * sc), pal.dark);
    fillPixelEllipse(ctx, cx, cy, rx, ry, pal.dark);
    fillPixelEllipse(ctx, cx, cy - 2 * sc, rx - 2 * sc, ry - 3 * sc, pal.mid);
    fillPixelEllipse(ctx, cx - 3 * sc, cy - 6 * sc, Math.round(rx * 0.55), Math.round(ry * 0.45), pal.hi);
    // Glossy specular shine arc
    roundedPill(ctx, cx - 12 * sc, cy - ry + 3 * sc, 8 * sc, 4 * sc, 2, pal.spark);
    px(ctx, cx - 14 * sc, cy - ry + 8 * sc, pal.spark, 3 * sc, 3 * sc);
    // Suspended internal bubbles
    px(ctx, cx + 9 * sc, cy + 4 * sc, pal.hi, 3 * sc, 3 * sc);
    // Mischievous glossy eyes
    px(ctx, cx - 8 * sc, cy - 1 * sc, '#0c1f11', 4 * sc, 5 * sc);
    px(ctx, cx - 7 * sc, cy, '#ffffff', 2 * sc, 2 * sc);
    px(ctx, cx + 4 * sc, cy - 1 * sc, '#0c1f11', 4 * sc, 5 * sc);
    px(ctx, cx + 5 * sc, cy, '#ffffff', 2 * sc, 2 * sc);
    if (tint === 'king') {
      // Royal golden crown perched atop the Slime King!
      roundedPill(ctx, cx - 16, 12, 32, 12, 2, '#eab308');
      px(ctx, cx - 14, 7, '#fef08a', 6, 8);
      px(ctx, cx - 3, 5, '#fef08a', 6, 10);
      px(ctx, cx + 8, 7, '#fef08a', 6, 8);
      px(ctx, cx - 2, 15, '#ef4444', 4, 4);
    }
  });
  return applyPixelOutline(raw, pal.out);
}

function buildWolf64(attacking = false): HTMLCanvasElement {
  const raw = makeCanvas(64, 64, (ctx) => {
    const by = attacking ? 35 : 37;
    // Bushy tail
    roundedPill(ctx, 5, by - 2, 14, 7, 3, '#64748b');
    px(ctx, 6, by, '#e2e8f0', 6, 3);
    // Back legs
    roundedPill(ctx, 16, by + 9, 6, 14, 2, '#475569');
    roundedPill(ctx, 36, by + 9, 6, 14, 2, '#475569');
    // Sleek muscular lupine body + silver shoulder ruff
    roundedPill(ctx, 13, by - 4, 33, 16, 7, '#64748b');
    roundedPill(ctx, 18, by + 6, 22, 6, 3, '#cbd5e1');
    fillPixelEllipse(ctx, 41, by + 2, 9, 9, '#94a3b8');
    fillPixelEllipse(ctx, 40, by, 5, 4, '#e2e8f0');
    // Front legs
    roundedPill(ctx, 14, by + 10, 6, 14, 2, '#64748b');
    roundedPill(ctx, 38, by + 10, 6, 14, 2, '#64748b');
    px(ctx, 15, by + 22, '#e2e8f0', 4, 2);
    px(ctx, 39, by + 22, '#e2e8f0', 4, 2);
    // Sculpted head + ears + glowing amber eye + muzzle
    const hx = 42 + (attacking ? 2 : 0);
    const hy = by - 11;
    roundedPill(ctx, hx, hy - 6, 5, 8, 2, '#475569');
    roundedPill(ctx, hx + 6, hy - 7, 5, 9, 2, '#64748b');
    roundedPill(ctx, hx - 2, hy, 15, 13, 5, '#64748b');
    roundedPill(ctx, hx + 9, hy + 4, 10, 7, 3, '#94a3b8');
    px(ctx, hx + 17, hy + 5, '#0f172a', 3, 2);
    px(ctx, hx + 7, hy + 3, '#f59e0b', 3, 3);
    px(ctx, hx + 8, hy + 3, '#fef08a', 1, 1);
  });
  return applyPixelOutline(raw, '#1c140f');
}

function buildBoar64(attacking = false): HTMLCanvasElement {
  const raw = makeCanvas(64, 64, (ctx) => {
    const by = attacking ? 37 : 38;
    px(ctx, 6, by + 1, '#3b1e0e', 5, 3);
    roundedPill(ctx, 16, by + 11, 7, 12, 2, '#452312');
    roundedPill(ctx, 36, by + 11, 7, 12, 2, '#452312');
    roundedPill(ctx, 10, by - 6, 39, 22, 9, '#733e22');
    fillPixelEllipse(ctx, 30, by - 5, 13, 5, '#3b7d3b');
    fillPixelEllipse(ctx, 28, by - 6, 8, 3, '#72bf65');
    roundedPill(ctx, 14, by + 12, 7, 11, 2, '#63341c');
    roundedPill(ctx, 39, by + 12, 7, 11, 2, '#63341c');
    const hx = 43 + (attacking ? 2 : 0);
    roundedPill(ctx, hx - 2, by - 2, 15, 14, 5, '#63341c');
    roundedPill(ctx, hx + 10, by + 4, 7, 7, 2, '#d98a7c');
    px(ctx, hx + 9, by + 7, '#ffffff', 3, 3);
    px(ctx, hx + 11, by + 2, '#ffffff', 2, 5);
    px(ctx, hx + 5, by + 1, '#ef4444', 3, 3);
  });
  return applyPixelOutline(raw, '#1c140f');
}

function buildHollowWardenBoss96(): HTMLCanvasElement {
  const raw = makeCanvas(96, 96, (ctx) => {
    const cx = 48;
    const cy = 50;
    // Root legs
    roundedPill(ctx, cx - 18, cy + 16, 13, 24, 5, '#4f3420');
    roundedPill(ctx, cx + 5, cy + 16, 13, 24, 5, '#4f3420');
    // Tapered gnarled trunk
    for (let r = 0; r < 36; r++) {
      const hw = Math.round(22 - (r / 35) * 7 + Math.sin((r / 35) * Math.PI) * 4);
      px(ctx, cx - hw, cy - 15 + r, r < 7 ? '#7a5233' : '#5e3e26', hw * 2, 1);
    }
    // Lush mossy shoulder canopy
    fillPixelEllipse(ctx, cx - 18, cy - 13, 12, 8, '#286934');
    fillPixelEllipse(ctx, cx - 19, cy - 15, 8, 5, '#4da356');
    fillPixelEllipse(ctx, cx + 18, cy - 13, 12, 8, '#286934');
    fillPixelEllipse(ctx, cx + 17, cy - 15, 8, 5, '#4da356');
    // Glowing amber core
    fillPixelEllipse(ctx, cx, cy + 1, 9, 10, '#ea580c');
    fillPixelEllipse(ctx, cx, cy, 6, 7, '#facc15');
    px(ctx, cx - 2, cy - 2, '#fffbeb', 3, 3);
    // Massive mossy stone root fists
    fillPixelEllipse(ctx, cx - 28, cy + 10, 10, 9, '#5a615d');
    px(ctx, cx - 32, cy + 10, '#4ade80', 8, 3);
    fillPixelEllipse(ctx, cx + 28, cy + 10, 10, 9, '#5a615d');
    px(ctx, cx + 24, cy + 10, '#4ade80', 8, 3);
    // Branching antler crown + glowing blossoms
    for (const dir of [-1, 1]) {
      for (let s = 0; s < 18; s++) {
        const f = s / 17;
        const bx = Math.round(cx + dir * (8 + f * 17));
        const by = Math.round(cy - 26 - f * 17);
        px(ctx, bx, by, f > 0.6 ? '#e7dec8' : '#855c3a', 4, 4);
      }
      fillPixelEllipse(ctx, cx + dir * 25, cy - 43, 5, 4, '#4ade80');
    }
    // Horned bark head + fiery boss eyes
    fillPixelEllipse(ctx, cx, cy - 22, 11, 10, '#6e4a2e');
    px(ctx, cx - 6, cy - 22, '#f59e0b', 5, 3);
    px(ctx, cx + 1, cy - 22, '#f59e0b', 5, 3);
  });
  return applyPixelOutline(raw, '#1a0f07');
}

/**
 * Upgrades the entire real Lutik monster sprite atlas to crisp 64px native resolution:
 * - Signature Era 1 monsters get bespoke native 64px/96px sculpted pixel art
 * - All remaining 40+ monsters across Eras 1–7 get crisp Scale2x corner-smoothed 64px resolution (zero blur!)
 */
export function upgradeMonsterAtlasTo64(monsters: Map<string, HTMLCanvasElement>): Map<string, HTMLCanvasElement> {
  const out = new Map<string, HTMLCanvasElement>();
  for (const [key, canvas] of monsters.entries()) {
    if (key === 'slime' || key === 'slime_green') out.set(key, buildSlime64(false, 'green'));
    else if (key === 'slime_attack') out.set(key, buildSlime64(true, 'green'));
    else if (key === 'slime_blue' || key === 'slime_crystal') out.set(key, buildSlime64(false, 'blue'));
    else if (key === 'slime_king' || key === 'boss_slime_king') out.set(key, buildSlime64(false, 'king'));
    else if (key === 'wolf') out.set(key, buildWolf64(false));
    else if (key === 'wolf_attack') out.set(key, buildWolf64(true));
    else if (key === 'boar') out.set(key, buildBoar64(false));
    else if (key === 'boar_attack') out.set(key, buildBoar64(true));
    else if (key === 'boss_warden' || key === 'briar_warden') out.set(key, buildHollowWardenBoss96());
    else if (canvas.width <= 48) out.set(key, scale2xPixelArt(canvas));
    else out.set(key, canvas);
  }
  return out;
}
