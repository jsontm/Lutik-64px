import type { BuildingKind } from './scenery';
import { fillPixelEllipse, hash2d, makeCanvas, px } from './pixelArt';

const O = '#1b130e';

/** Crisp 4x6 architectural pixel font for high-resolution 64px/tile storefront fascia plaques. */
const GLYPHS_64: Record<string, string[]> = {
  A: ['0110', '1001', '1001', '1111', '1001', '1001'],
  B: ['1110', '1001', '1110', '1001', '1001', '1110'],
  C: ['0111', '1000', '1000', '1000', '1000', '0111'],
  D: ['1110', '1001', '1001', '1001', '1001', '1110'],
  E: ['1111', '1000', '1110', '1000', '1000', '1111'],
  F: ['1111', '1000', '1110', '1000', '1000', '1000'],
  G: ['0111', '1000', '1000', '1011', '1001', '0111'],
  H: ['1001', '1001', '1111', '1001', '1001', '1001'],
  I: ['1110', '0100', '0100', '0100', '0100', '1110'],
  K: ['1001', '1010', '1100', '1010', '1001', '1001'],
  L: ['1000', '1000', '1000', '1000', '1000', '1111'],
  M: ['1001', '1111', '1111', '1001', '1001', '1001'],
  N: ['1001', '1101', '1111', '1011', '1001', '1001'],
  O: ['0110', '1001', '1001', '1001', '1001', '0110'],
  P: ['1110', '1001', '1001', '1110', '1000', '1000'],
  R: ['1110', '1001', '1001', '1110', '1010', '1001'],
  S: ['0111', '1000', '0110', '0001', '0001', '1110'],
  T: ['1111', '0110', '0110', '0110', '0110', '0110'],
  U: ['1001', '1001', '1001', '1001', '1001', '0110'],
  W: ['1001', '1001', '1001', '1111', '1111', '1001'],
  X: ['1001', '1001', '0110', '0110', '1001', '1001']
};

function drawBaseShadow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number
): void {
  // Grounded southeast directional cast shadow + deep foundation contact occlusion
  ctx.save();
  ctx.globalAlpha = 0.24;
  fillPixelEllipse(ctx, cx + 10, cy + 3, rx + 8, ry + 3, '#111810');
  ctx.globalAlpha = 0.36;
  fillPixelEllipse(ctx, cx, cy, rx + 2, ry + 1, '#120d0a');
  ctx.restore();

  // Subtle grounded limestone foundation terrace curb directly beneath masonry walls
  const lx = Math.round(cx - rx + 4);
  const rw = Math.round((rx - 4) * 2);
  const by = Math.round(cy - 4);
  px(ctx, lx - 1, by - 1, O, rw + 2, 8);
  px(ctx, lx, by, '#9e9688', rw, 6);
  px(ctx, lx, by, '#c7bfb0', rw, 2);
  px(ctx, lx, by + 5, '#696156', rw, 1);

  // Sculpted corner moss tufts & foundation greenery anchoring left/right walls to the earth
  const drawCornerShrub = (sx: number, sy: number) => {
    fillPixelEllipse(ctx, sx, sy, 10, 6, '#1f3d19');
    fillPixelEllipse(ctx, sx, sy - 1, 8, 5, '#356627');
    fillPixelEllipse(ctx, sx - 2, sy - 2, 5, 3, '#57943a');
    px(ctx, sx - 3, sy - 3, '#82bf52', 3, 2);
    px(ctx, sx + 2, sy - 2, '#fef08a', 2, 2);
  };
  drawCornerShrub(lx + 8, by + 2);
  drawCornerShrub(lx + rw - 8, by + 2);
}

function drawPlaque(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  topY: number,
  label: string,
  pal: { bg: string; trim: string; text: string; rivet?: string }
): void {
  const letters = label.toUpperCase().split('');
  const scale = 2;
  const textW = letters.length * (4 * scale + 2) - 2;
  const pw = textW + 18;
  const ph = 6 * scale + 10;
  const x0 = Math.round(centerX - pw / 2);
  const y0 = Math.round(topY);

  // Drop shadow under fascia board
  ctx.save();
  ctx.globalAlpha = 0.32;
  px(ctx, x0 + 2, y0 + 2, '#0c0806', pw, ph);
  ctx.restore();

  px(ctx, x0 - 1, y0 - 1, O, pw + 2, ph + 2);
  px(ctx, x0, y0, pal.trim, pw, ph);
  px(ctx, x0 + 2, y0 + 2, pal.bg, pw - 4, ph - 4);
  px(ctx, x0 + 2, y0 + 1, '#fff7cc', pw - 4, 1);

  const rivet = pal.rivet ?? pal.trim;
  px(ctx, x0 + 3, y0 + 3, rivet, 2, 2);
  px(ctx, x0 + pw - 5, y0 + 3, rivet, 2, 2);
  px(ctx, x0 + 3, y0 + ph - 5, rivet, 2, 2);
  px(ctx, x0 + pw - 5, y0 + ph - 5, rivet, 2, 2);

  let gx = x0 + 9;
  const gy = y0 + 5;
  for (const ch of letters) {
    const glyph = GLYPHS_64[ch];
    if (glyph) {
      for (let r = 0; r < glyph.length; r++) {
        for (let c = 0; c < glyph[r].length; c++) {
          if (glyph[r][c] === '1') {
            px(ctx, gx + c * scale, gy + r * scale + 1, '#0f0a07', scale, scale);
            px(ctx, gx + c * scale, gy + r * scale, pal.text, scale, scale);
          }
        }
      }
    }
    gx += 4 * scale + 2;
  }
}

function drawStoneCourseWall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  pal: { base: string; lit: string; dark: string; mortar: string; quoin?: string },
  seed = 1
): void {
  px(ctx, x - 1, y - 1, O, w + 2, h + 2);
  px(ctx, x, y, pal.mortar, w, h);

  const rowH = 11;
  for (let ry = 0; ry < h; ry += rowH) {
    const bh = Math.min(rowH - 1, h - ry);
    if (bh <= 1) continue;
    const rowIdx = Math.floor(ry / rowH);
    let rx = rowIdx % 2 === 0 ? 1 : -8;
    let colIdx = 0;
    while (rx < w - 1) {
      const bw = 18 + (hash2d(rowIdx, colIdx, seed) % 10);
      const sx = Math.max(1, rx);
      const ex = Math.min(w - 1, rx + bw - 1);
      const sw = ex - sx;
      if (sw >= 3) {
        const pick = hash2d(rowIdx + 7, colIdx + 3, seed + 19) % 5;
        const fill = pick === 0 ? pal.lit : pick === 1 ? pal.dark : pal.base;
        px(ctx, x + sx, y + ry, fill, sw, bh);
        px(ctx, x + sx, y + ry, pal.lit, sw, 1);
        px(ctx, x + sx, y + ry + bh - 1, pal.dark, sw, 1);
        if (sw >= 10 && bh >= 6 && pick === 3) {
          px(ctx, x + sx + 4, y + ry + 3, pal.dark, 3, 1);
        }
      }
      rx += bw;
      colIdx++;
    }
  }

  // Dressed corner quoins
  if (pal.quoin) {
    for (let qy = 2; qy < h - 4; qy += 12) {
      const qw = (Math.floor(qy / 12) % 2 === 0 ? 11 : 7);
      px(ctx, x + 1, y + qy, pal.quoin, qw, 10);
      px(ctx, x + 1, y + qy, pal.lit, qw, 1);
      px(ctx, x + w - 1 - qw, y + qy, pal.quoin, qw, 10);
      px(ctx, x + w - 1 - qw, y + qy, pal.lit, qw, 1);
    }
  }

  // Ground plinth & upper eave shadow
  px(ctx, x, y, 'rgba(20, 14, 10, 0.28)', w, 5);
  px(ctx, x, y + h - 8, pal.dark, w, 8);
  px(ctx, x, y + h - 8, pal.lit, w, 1);
}

function drawHalfTimberWall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  pal: {
    plaster: string;
    plasterLit: string;
    plasterDark: string;
    timber: string;
    timberLit: string;
    timberDark: string;
    stoneBase: string;
    stoneLit: string;
    stoneDark: string;
  },
  seed = 11
): void {
  px(ctx, x - 1, y - 1, O, w + 2, h + 2);
  px(ctx, x, y, pal.plaster, w, h);

  // Subtle hand-troweled plaster tonal patches
  for (let py = 4; py < h - 22; py += 9) {
    for (let px0 = 4; px0 < w - 8; px0 += 14) {
      const n = hash2d(px0, py, seed) % 5;
      if (n === 0) px(ctx, x + px0, y + py, pal.plasterLit, 8, 4);
      else if (n === 1) px(ctx, x + px0, y + py, pal.plasterDark, 7, 3);
    }
  }

  // Lower stone foundation plinth (tall sturdy masonry base!)
  const baseH = Math.min(26, Math.round(h * 0.24));
  drawStoneCourseWall(
    ctx,
    x,
    y + h - baseH,
    w,
    baseH,
    {
      base: pal.stoneBase,
      lit: pal.stoneLit,
      dark: pal.stoneDark,
      mortar: '#4a433b'
    },
    seed + 31
  );

  // Heavy oak horizontal tie-beams & mid-story jetty beam
  const midY = y + Math.round((h - baseH) * 0.46);
  const drawBeamH = (by: number, bh = 6) => {
    px(ctx, x, by, O, w, bh);
    px(ctx, x + 1, by + 1, pal.timber, w - 2, bh - 2);
    px(ctx, x + 1, by + 1, pal.timberLit, w - 2, 1);
    px(ctx, x + 1, by + bh - 2, pal.timberDark, w - 2, 1);
  };
  const drawBeamV = (bx: number, by: number, bh: number, bw = 6) => {
    px(ctx, bx, by, O, bw, bh);
    px(ctx, bx + 1, by + 1, pal.timber, bw - 2, bh - 2);
    px(ctx, bx + 1, by + 1, pal.timberLit, 1, bh - 2);
    px(ctx, bx + bw - 2, by + 1, pal.timberDark, 1, bh - 2);
  };

  drawBeamH(y, 6);
  drawBeamH(midY, 6);
  drawBeamH(y + h - baseH - 4, 5);
  drawBeamV(x, y, h - baseH, 6);
  drawBeamV(x + w - 6, y, h - baseH, 6);
  drawBeamV(x + Math.round(w * 0.32), y, h - baseH, 5);
  drawBeamV(x + Math.round(w * 0.68) - 4, y, h - baseH, 5);

  // Diagonal Tudor corner timber braces on upper story
  const braceH = midY - (y + 6);
  for (let i = 0; i < Math.min(20, braceH - 2); i++) {
    px(ctx, x + 6 + i, y + 6 + i, pal.timberDark, 3, 2);
    px(ctx, x + 6 + i, y + 6 + i, pal.timberLit, 1, 1);
    px(ctx, x + w - 9 - i, y + 6 + i, pal.timberDark, 3, 2);
    px(ctx, x + w - 9 - i, y + 6 + i, pal.timberLit, 1, 1);
  }

  // Deep eave & jetty shadow
  ctx.save();
  ctx.globalAlpha = 0.28;
  px(ctx, x, y + 6, '#140c08', w, 6);
  px(ctx, x, midY + 6, '#140c08', w, 4);
  ctx.restore();
}

function drawShingledRoof(
  ctx: CanvasRenderingContext2D,
  x: number,
  topY: number,
  w: number,
  h: number,
  pal: {
    base: string;
    lit: string;
    dark: string;
    deep: string;
    trim: string;
    trimLit: string;
    moss?: string;
  },
  style: 'pitched' | 'gambrel' | 'gable' = 'pitched',
  seed = 7
): void {
  const cx = x + w / 2;
  for (let r = 0; r < h; r++) {
    const f = r / Math.max(1, h - 1);
    let halfW: number;
    if (style === 'gable') {
      halfW = Math.round(8 + f * (w * 0.5 - 8));
    } else if (style === 'gambrel') {
      halfW =
        f < 0.38
          ? Math.round(w * 0.24 + (f / 0.38) * (w * 0.16))
          : Math.round(w * 0.4 + ((f - 0.38) / 0.62) * (w * 0.1));
    } else {
      halfW = Math.round(w * 0.32 + f * (w * 0.18));
    }
    const lx = Math.round(cx - halfW);
    const rw = halfW * 2;
    const ry = topY + r;

    // Crisp dark outer silhouette
    px(ctx, lx - 2, ry, O, rw + 4, 1);
    px(ctx, lx, ry, pal.base, rw, 1);

    // Individual scalloped overlapping roof tiles!
    const tileRow = Math.floor(r / 8);
    const rowLocal = r % 8;
    const stagger = (tileRow % 2) * 6;
    for (let sx = lx + 2; sx < lx + rw - 2; sx += 12) {
      const tx = sx + (stagger % 12) - 4;
      const tw = 11;
      const drawStart = Math.max(lx + 1, tx);
      const drawEnd = Math.min(lx + rw - 1, tx + tw);
      const dw = drawEnd - drawStart;
      if (dw <= 1) continue;
      const pick = hash2d(tileRow, Math.floor(tx / 12), seed) % 6;
      const tileCol =
        pick === 0 ? pal.lit : pick === 1 ? pal.dark : pick === 5 && pal.moss ? pal.moss : pal.base;

      if (rowLocal === 0) {
        px(ctx, drawStart + 1, ry, pal.lit, Math.max(1, dw - 2), 1);
      } else if (rowLocal === 7) {
        px(ctx, drawStart, ry, pal.deep, dw, 1);
      } else if (rowLocal === 6) {
        px(ctx, drawStart, ry, pal.dark, dw, 1);
      } else {
        px(ctx, drawStart, ry, tileCol, dw, 1);
        px(ctx, drawStart, ry, pal.dark, 1, 1);
      }
    }

    // Left sunlit roof slope + right shaded slope depth
    ctx.save();
    ctx.globalAlpha = 0.12;
    px(ctx, lx + 2, ry, '#fff8dc', Math.round(rw * 0.36), 1);
    ctx.globalAlpha = 0.16;
    px(ctx, lx + Math.round(rw * 0.66), ry, '#0f0a08', Math.round(rw * 0.34) - 2, 1);
    ctx.restore();
  }

  // Carved ridge cap & eaves fascia board!
  const topHalfW =
    style === 'gable' ? 10 : style === 'gambrel' ? Math.round(w * 0.24) : Math.round(w * 0.32);
  px(ctx, Math.round(cx - topHalfW) - 2, topY - 2, O, topHalfW * 2 + 4, 6);
  px(ctx, Math.round(cx - topHalfW) - 1, topY - 1, pal.trim, topHalfW * 2 + 2, 4);
  px(ctx, Math.round(cx - topHalfW), topY - 1, pal.trimLit, topHalfW * 2, 1);

  // Sturdy overhanging eaves fascia + scalloped rafters
  px(ctx, x - 2, topY + h - 4, O, w + 4, 8);
  px(ctx, x - 1, topY + h - 3, pal.trim, w + 2, 6);
  px(ctx, x - 1, topY + h - 3, pal.trimLit, w + 2, 1);
  px(ctx, x - 1, topY + h + 2, pal.deep, w + 2, 1);
  for (let rx = x + 6; rx < x + w - 6; rx += 14) {
    px(ctx, rx, topY + h + 3, O, 5, 4);
    px(ctx, rx + 1, topY + h + 3, pal.trim, 3, 2);
  }
}

function drawChimney(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  px(ctx, x - 1, y - 1, O, w + 2, h + 2);
  px(ctx, x, y, '#695f56', w, h);
  for (let ry = 4; ry < h - 2; ry += 7) {
    px(ctx, x + 1, y + ry, '#453e38', w - 2, 1);
    px(ctx, x + 1, y + ry + 1, '#8c8176', Math.round(w * 0.5), 2);
  }
  // Corbeled chimney crown & dark flue
  px(ctx, x - 3, y - 4, O, w + 6, 7);
  px(ctx, x - 2, y - 3, '#8a7f74', w + 4, 5);
  px(ctx, x - 2, y - 3, '#b5aa9e', w + 4, 1);
  px(ctx, x + 2, y - 4, '#1b1410', w - 4, 2);
}

function drawWindow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  opts: {
    frame?: string;
    glow?: string;
    glowHot?: string;
    shutter?: string;
    flowerBox?: string;
    arched?: boolean;
  } = {}
): void {
  const frame = opts.frame ?? '#4f331e';
  const glow = opts.glow ?? '#f59e0b';
  const glowHot = opts.glowHot ?? '#fef08a';

  if (opts.shutter) {
    px(ctx, x - 7, y + 1, O, 7, h - 2);
    px(ctx, x - 6, y + 2, opts.shutter, 5, h - 4);
    px(ctx, x + w, y + 1, O, 7, h - 2);
    px(ctx, x + w + 1, y + 2, opts.shutter, 5, h - 4);
  }

  px(ctx, x - 1, y - 1, O, w + 2, h + 2);
  px(ctx, x, y, frame, w, h);
  px(ctx, x + 2, y + 2, glow, w - 4, h - 4);
  // Warm interior candlelight gradient
  px(ctx, x + 3, y + 3, glowHot, w - 6, Math.round((h - 6) * 0.55));
  px(ctx, x + 4, y + 4, '#ffffff', Math.max(2, Math.round((w - 8) * 0.4)), 2);

  if (opts.arched) {
    px(ctx, x, y, O, 2, 2);
    px(ctx, x + w - 2, y, O, 2, 2);
  }

  // Crisp leaded mullions
  const midX = x + Math.floor(w / 2);
  const midY = y + Math.floor(h / 2);
  px(ctx, midX, y + 1, frame, 2, h - 2);
  px(ctx, x + 1, midY, frame, w - 2, 2);

  // Carved stone sill
  px(ctx, x - 3, y + h, O, w + 6, 5);
  px(ctx, x - 2, y + h + 1, '#b8afa2', w + 4, 3);
  px(ctx, x - 2, y + h + 1, '#ded7ca', w + 4, 1);

  if (opts.flowerBox) {
    px(ctx, x - 2, y + h + 1, '#6b3e20', w + 4, 5);
    px(ctx, x - 1, y + h - 2, '#3d7a32', w + 2, 4);
    for (let fx = x; fx < x + w - 2; fx += 5) {
      px(ctx, fx, y + h - 3, opts.flowerBox, 3, 3);
      px(ctx, fx + 1, y + h - 3, '#fff7d6', 1, 1);
    }
  }
}

function drawGrandDoor(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  bottomY: number,
  w: number,
  h: number,
  pal: { frame: string; wood: string; lit: string; dark: string; metal: string; double?: boolean }
): void {
  const x = Math.round(centerX - w / 2);
  const y = Math.round(bottomY - h);

  // Carved arched stone/timber portal frame
  px(ctx, x - 4, y - 3, O, w + 8, h + 4);
  px(ctx, x - 3, y - 2, pal.frame, w + 6, h + 2);
  px(ctx, x - 3, y - 2, '#d6ccb8', w + 6, 2);

  // Heavy studded oak planks
  px(ctx, x, y + 1, O, w, h - 1);
  px(ctx, x + 1, y + 2, pal.wood, w - 2, h - 3);
  for (let px0 = x + 6; px0 < x + w - 3; px0 += 6) {
    px(ctx, px0, y + 2, pal.dark, 1, h - 3);
    px(ctx, px0 + 1, y + 2, pal.lit, 1, h - 4);
  }
  if (pal.double) {
    px(ctx, centerX - 1, y + 2, O, 2, h - 3);
  }

  // Iron strap hinges & glowing brass ring handles
  px(ctx, x + 2, y + Math.round(h * 0.28), pal.metal, 10, 3);
  px(ctx, x + 2, y + Math.round(h * 0.72), pal.metal, 10, 3);
  if (pal.double) {
    px(ctx, x + w - 12, y + Math.round(h * 0.28), pal.metal, 10, 3);
    px(ctx, x + w - 12, y + Math.round(h * 0.72), pal.metal, 10, 3);
    px(ctx, centerX - 5, y + Math.round(h * 0.52), '#fde047', 3, 4);
    px(ctx, centerX + 2, y + Math.round(h * 0.52), '#fde047', 3, 4);
  } else {
    px(ctx, x + w - 8, y + Math.round(h * 0.52), '#fde047', 4, 4);
    px(ctx, x + w - 7, y + Math.round(h * 0.52), '#ffffff', 1, 1);
  }

  // Warm stone threshold step
  px(ctx, x - 6, bottomY - 3, O, w + 12, 6);
  px(ctx, x - 5, bottomY - 2, '#b8afa2', w + 10, 4);
  px(ctx, x - 5, bottomY - 2, '#e3ddd0', w + 10, 1);

  // Glowing iron wall lantern sconce beside doorway
  const lx = x + w + 5;
  const ly = y + 12;
  px(ctx, lx - 1, ly - 1, O, 8, 12);
  px(ctx, lx, ly, '#3d332c', 6, 2);
  px(ctx, lx, ly + 2, '#f59e0b', 6, 6);
  px(ctx, lx + 1, ly + 3, '#fef08a', 4, 4);
  px(ctx, lx + 2, ly + 4, '#ffffff', 2, 2);
  px(ctx, lx, ly + 8, '#3d332c', 6, 2);
}

function drawAwning(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  colA: string,
  colB: string
): void {
  ctx.save();
  ctx.globalAlpha = 0.28;
  px(ctx, x + 1, y + h, '#140c08', w, 5);
  ctx.restore();

  px(ctx, x - 1, y - 1, O, w + 2, h + 2);
  const stripeW = 8;
  for (let sx = 0; sx < w; sx += stripeW) {
    const sw = Math.min(stripeW, w - sx);
    const col = Math.floor(sx / stripeW) % 2 === 0 ? colA : colB;
    px(ctx, x + sx, y, col, sw, h);
    px(ctx, x + sx, y, 'rgba(255,255,255,0.22)', sw, 2);
    px(ctx, x + sx, y + h - 3, 'rgba(0,0,0,0.22)', sw, 3);
    // Scalloped hem curve
    px(ctx, x + sx + 1, y + h, O, Math.max(1, sw - 2), 2);
    px(ctx, x + sx + 1, y + h - 1, col, Math.max(1, sw - 2), 2);
  }
}

function drawBanner(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  main: string,
  trim: string
): void {
  px(ctx, x - 2, y - 2, O, w + 4, 4);
  px(ctx, x - 1, y - 1, trim, w + 2, 2);
  px(ctx, x - 1, y + 2, O, w + 2, h);
  px(ctx, x, y + 2, main, w, h - 2);
  px(ctx, x + 2, y + 4, trim, w - 4, 2);
  px(ctx, x + Math.floor(w / 2) - 1, y + 8, trim, 2, h - 14);
  px(ctx, x + 2, y + 12, trim, w - 4, 2);
}

/**
 * Builds all 12 unique Lutik architectural landmarks natively at crisp 64px/tile + 16px eave overhang!
 * Solid collision footprints stay identical; visual scale rises 22–35% taller with overhanging eaves
 * so every shop, bank, forge, salon, tower, and fortress towers naturally over walking heroes.
 */
export function buildUniqueBuildings(): Map<BuildingKind, HTMLCanvasElement> {
  const map = new Map<BuildingKind, HTMLCanvasElement>();

  // 1. ROYAL BANK OF VALENHOLD (5x2 footprint -> 352x262 grand neoclassical limestone bank!)
  map.set(
    'cottage_bank',
    makeCanvas(352, 262, (ctx) => {
      drawBaseShadow(ctx, 176, 250, 166, 10);
      // Marble steps & heavy podium base
      drawStoneCourseWall(
        ctx,
        20,
        106,
        312,
        142,
        { base: '#d9d2c3', lit: '#f2ece0', dark: '#a69d8c', mortar: '#857d6f', quoin: '#e8e2d5' },
        101
      );
      // Grand stepped slate roof & classical triangular Greek pediment
      drawShingledRoof(
        ctx,
        10,
        24,
        332,
        74,
        {
          base: '#335278',
          lit: '#557db0',
          dark: '#223957',
          deep: '#132238',
          trim: '#d4a635',
          trimLit: '#fef08a'
        },
        'pitched',
        102
      );
      // Classical marble pediment gable over central portico
      for (let r = 0; r < 52; r++) {
        const hw = Math.round(14 + (r / 51) * 114);
        const ry = 46 + r;
        px(ctx, 176 - hw - 2, ry, O, hw * 2 + 4, 1);
        px(ctx, 176 - hw, ry, r < 6 ? '#f5f0e6' : '#ded6c5', hw * 2, 1);
      }
      px(ctx, 56, 96, O, 240, 10);
      px(ctx, 58, 98, '#ebe5d8', 236, 6);
      px(ctx, 58, 98, '#ffffff', 236, 2);
      // Gilded Royal Coin Medallion inside pediment
      fillPixelEllipse(ctx, 176, 76, 13, 13, O);
      fillPixelEllipse(ctx, 176, 76, 11, 11, '#eab308');
      fillPixelEllipse(ctx, 176, 76, 8, 8, '#fef08a');
      px(ctx, 174, 70, '#92400e', 4, 12);

      // 4 Fluted Ionic marble columns
      for (const colX of [38, 102, 236, 300]) {
        px(ctx, colX - 2, 108, O, 18, 136);
        px(ctx, colX, 110, '#ebe5d8', 14, 132);
        px(ctx, colX + 2, 110, '#ffffff', 3, 132);
        px(ctx, colX + 7, 110, '#c2b9a7', 2, 132);
        px(ctx, colX + 11, 110, '#a69c8a', 3, 132);
        // Capital & base plinth
        px(ctx, colX - 5, 106, O, 24, 9);
        px(ctx, colX - 4, 107, '#f5f0e6', 22, 6);
        px(ctx, colX - 5, 236, O, 24, 10);
        px(ctx, colX - 4, 237, '#d4ccbc', 22, 7);
      }

      // Tall arched treasury windows & fluttering royal banners
      drawWindow(ctx, 64, 140, 28, 42, { frame: '#70675b', glow: '#60a5fa', glowHot: '#e0f2fe', arched: true });
      drawWindow(ctx, 260, 140, 28, 42, { frame: '#70675b', glow: '#60a5fa', glowHot: '#e0f2fe', arched: true });
      drawBanner(ctx, 126, 128, 14, 34, '#1d4ed8', '#facc15');
      drawBanner(ctx, 212, 128, 14, 34, '#1d4ed8', '#facc15');

      // Vaulted double treasury doors & BANK plaque
      drawGrandDoor(ctx, 176, 248, 52, 72, {
        frame: '#a39986',
        wood: '#5c381f',
        lit: '#875532',
        dark: '#382010',
        metal: '#eab308',
        double: true
      });
      drawPlaque(ctx, 176, 112, 'BANK', { bg: '#182b4d', trim: '#eab308', text: '#fef08a' });
    })
  );

  // 2. ORIN'S HEARTH & FORGE (3x2 footprint -> 224x252 sturdy granite smithy + blazing open brick furnace wing!)
  map.set(
    'cottage_forge',
    makeCanvas(224, 252, (ctx) => {
      drawBaseShadow(ctx, 112, 242, 104, 9);
      // Heavy soot-stained stone chimney on left (aligned to chimneyFracX = 0.12!)
      drawChimney(ctx, 18, 10, 26, 94);

      // Main dressed granite smithy hall
      drawStoneCourseWall(
        ctx,
        18,
        104,
        142,
        134,
        { base: '#7d756d', lit: '#a39a90', dark: '#544e48', mortar: '#38332f', quoin: '#968d82' },
        201
      );
      // Right-side open brick furnace wing (aligned to renderer.ts molten hearth glow 0.71..0.87, 0.64..0.78!)
      drawStoneCourseWall(
        ctx,
        154,
        132,
        52,
        106,
        { base: '#8c442d', lit: '#b55e41', dark: '#5e2a1a', mortar: '#361a11' },
        202
      );
      // Slanted dark iron lean-to roof over furnace wing
      drawShingledRoof(
        ctx,
        150,
        112,
        62,
        24,
        {
          base: '#3d3936',
          lit: '#635c57',
          dark: '#262321',
          deep: '#141211',
          trim: '#5e4028',
          trimLit: '#8f6544'
        },
        'pitched',
        203
      );
      // Blazing arched forge hearth mouth (x ~ 162..196, y ~ 164..198 -> matches 0.71..0.87, 0.64..0.78!)
      px(ctx, 160, 160, O, 38, 42);
      px(ctx, 162, 162, '#29150e', 34, 38);
      px(ctx, 165, 174, '#ea580c', 28, 22);
      px(ctx, 169, 180, '#facc15', 20, 14);
      px(ctx, 173, 185, '#fffbeb', 12, 7);
      px(ctx, 158, 200, '#544e48', 42, 6);

      // Steep timber-framed charcoal slate smithy roof
      drawShingledRoof(
        ctx,
        8,
        28,
        164,
        82,
        {
          base: '#45484f',
          lit: '#676c75',
          dark: '#2d3036',
          deep: '#181a1f',
          trim: '#6e4729',
          trimLit: '#a67146'
        },
        'gable',
        204
      );
      // Iron-bound timber dormer crest
      px(ctx, 78, 56, O, 24, 24);
      px(ctx, 80, 58, '#4f3520', 20, 20);
      px(ctx, 85, 62, '#d97706', 10, 10);
      px(ctx, 88, 65, '#fef08a', 4, 4);

      // Glowing forge workshop window + heavy iron-studded door
      drawWindow(ctx, 28, 146, 30, 32, { frame: '#3d2817', glow: '#f97316', glowHot: '#fef08a' });
      drawGrandDoor(ctx, 104, 238, 42, 68, {
        frame: '#595149',
        wood: '#5e381e',
        lit: '#875330',
        dark: '#381f0e',
        metal: '#94a3b8'
      });
      drawPlaque(ctx, 88, 114, 'FORGE', { bg: '#291812', trim: '#d97706', text: '#fef08a' });
    })
  );

  // 3. BRAM'S PROVISIONER STORE (3x2 -> 224x254 classic 2-story storybook Tudor merchant shop!)
  map.set(
    'cottage_shop',
    makeCanvas(224, 254, (ctx) => {
      drawBaseShadow(ctx, 112, 244, 104, 9);
      drawChimney(ctx, 32, 16, 22, 68); // aligns with chimneyFracX = 0.19!

      drawHalfTimberWall(
        ctx,
        18,
        104,
        188,
        136,
        {
          plaster: '#f0e4cc',
          plasterLit: '#faf3e3',
          plasterDark: '#d6c6a7',
          timber: '#693f20',
          timberLit: '#966037',
          timberDark: '#3d220e',
          stoneBase: '#998f82',
          stoneLit: '#bdb3a4',
          stoneDark: '#6e665c'
        },
        301
      );
      drawShingledRoof(
        ctx,
        6,
        24,
        212,
        84,
        {
          base: '#a83c2a',
          lit: '#d45842',
          dark: '#752518',
          deep: '#47130b',
          trim: '#693f20',
          trimLit: '#a66d41',
          moss: '#63803c'
        },
        'pitched',
        302
      );
      // Cozy attic dormer gable window
      px(ctx, 90, 44, O, 44, 42);
      px(ctx, 92, 46, '#f0e4cc', 40, 38);
      drawShingledRoof(
        ctx,
        84,
        30,
        56,
        22,
        { base: '#a83c2a', lit: '#d45842', dark: '#752518', deep: '#47130b', trim: '#693f20', trimLit: '#a66d41' },
        'gable',
        303
      );
      drawWindow(ctx, 100, 54, 24, 24, { frame: '#593318', glow: '#f59e0b', glowHot: '#fef08a' });

      // Striped merchant shop awning over glowing bay display window!
      drawWindow(ctx, 28, 164, 48, 36, {
        frame: '#593318',
        glow: '#f59e0b',
        glowHot: '#fef3c7',
        flowerBox: '#ef4444'
      });
      drawAwning(ctx, 24, 148, 56, 16, '#b91c1c', '#fef3c7');
      // Upper-story cozy leaded windows
      drawWindow(ctx, 28, 116, 30, 26, { frame: '#593318', shutter: '#2e6b3e' });
      drawWindow(ctx, 164, 116, 30, 26, { frame: '#593318', shutter: '#2e6b3e' });
      drawWindow(ctx, 160, 164, 34, 34, { frame: '#593318', flowerBox: '#facc15' });

      drawGrandDoor(ctx, 112, 240, 44, 68, {
        frame: '#693f20',
        wood: '#7a4924',
        lit: '#ab6c3c',
        dark: '#472811',
        metal: '#eab308'
      });
      drawPlaque(ctx, 112, 116, 'SHOP', { bg: '#6e1d1b', trim: '#eab308', text: '#fef08a' });
    })
  );

  // 4. ARCHMAGE WIZARD TOWER (3x2 -> 224x304 soaring circular arcane spire!)
  map.set(
    'tower_wizard',
    makeCanvas(224, 304, (ctx) => {
      drawBaseShadow(ctx, 112, 294, 94, 10);
      // Tall cylindrical blue-granite wizard tower shaft
      drawStoneCourseWall(
        ctx,
        32,
        106,
        160,
        186,
        { base: '#5f6b85', lit: '#8595b5', dark: '#3e475c', mortar: '#262d3d', quoin: '#7887a6' },
        401
      );
      // Corbeled upper observatory gallery balcony
      px(ctx, 20, 104, O, 184, 18);
      px(ctx, 22, 106, '#485269', 180, 14);
      px(ctx, 22, 106, '#8da0c4', 180, 2);
      for (let bx = 26; bx < 198; bx += 14) {
        px(ctx, bx, 114, '#252b3b', 6, 6);
      }

      // Steep midnight-indigo conical spire roof + glowing golden star finial!
      for (let r = 0; r < 96; r++) {
        const f = r / 95;
        const hw = Math.round(3 + f * 96);
        const ry = 14 + r;
        px(ctx, 112 - hw - 2, ry, O, hw * 2 + 4, 1);
        px(ctx, 112 - hw, ry, '#28265e', hw * 2, 1);
        if (r % 9 === 0) px(ctx, 112 - hw + 2, ry, '#454399', Math.max(2, hw * 2 - 4), 1);
        if (r % 9 === 8) px(ctx, 112 - hw + 1, ry, '#17163b', Math.max(2, hw * 2 - 2), 1);
        // Sunlit violet-blue sheen on left cone edge
        px(ctx, 112 - hw + 2, ry, '#5654b5', Math.max(2, Math.round(hw * 0.45)), 1);
      }
      // Golden crescent & glowing crystal spire finial
      px(ctx, 110, 2, O, 4, 16);
      px(ctx, 111, 3, '#facc15', 2, 14);
      fillPixelEllipse(ctx, 112, 8, 5, 5, '#38bdf8');
      px(ctx, 110, 6, '#ffffff', 3, 3);
      // Gold banded trim rings on spire
      px(ctx, 64, 60, '#eab308', 96, 4);
      px(ctx, 22, 104, '#eab308', 180, 4);

      // Glowing cyan arcane lancet windows + floating rune circle
      drawWindow(ctx, 50, 162, 24, 44, { frame: '#32394a', glow: '#38bdf8', glowHot: '#e0f2fe', arched: true });
      drawWindow(ctx, 150, 162, 24, 44, { frame: '#32394a', glow: '#38bdf8', glowHot: '#e0f2fe', arched: true });
      drawWindow(ctx, 98, 122, 28, 30, { frame: '#32394a', glow: '#a855f7', glowHot: '#f3e8ff', arched: true });

      drawGrandDoor(ctx, 112, 292, 46, 70, {
        frame: '#6b7896',
        wood: '#332b5e',
        lit: '#564996',
        dark: '#1d1738',
        metal: '#7dd3fc'
      });
      drawPlaque(ctx, 112, 164, 'MAGE', { bg: '#1a1640', trim: '#7dd3fc', text: '#e0f2fe' });
    })
  );

  // 5. VALENHOLD PET SANCTUARY (3x2 -> 224x248 cozy warm cedar barn & shelter kennel porch!)
  map.set(
    'cottage_pet_sanctuary',
    makeCanvas(224, 248, (ctx) => {
      drawBaseShadow(ctx, 112, 238, 104, 9);
      // Warm cedar-plank timber barn facade
      drawHalfTimberWall(
        ctx,
        18,
        102,
        188,
        134,
        {
          plaster: '#b57b45',
          plasterLit: '#cf955d',
          plasterDark: '#8c5a2c',
          timber: '#593318',
          timberLit: '#824d27',
          timberDark: '#361c0b',
          stoneBase: '#8f877b',
          stoneLit: '#b3aa9c',
          stoneDark: '#635c53'
        },
        501
      );
      // Gambrel barn roof with lush mossy cedar shakes
      drawShingledRoof(
        ctx,
        6,
        24,
        212,
        82,
        {
          base: '#7a4522',
          lit: '#a36133',
          dark: '#522c13',
          deep: '#301809',
          trim: '#4a2912',
          trimLit: '#7d4a26',
          moss: '#4f7d32'
        },
        'gambrel',
        502
      );
      // Hayloft arch shutter with golden hay peeking out
      px(ctx, 90, 48, O, 44, 34);
      px(ctx, 92, 50, '#3d2210', 40, 30);
      px(ctx, 96, 62, '#eab308', 32, 16);
      px(ctx, 100, 64, '#fef08a', 22, 8);
      // Carved golden paw crest
      fillPixelEllipse(ctx, 112, 102, 10, 8, '#593318');
      fillPixelEllipse(ctx, 112, 103, 5, 4, '#facc15');
      px(ctx, 105, 97, '#facc15', 3, 3);
      px(ctx, 110, 95, '#facc15', 3, 3);
      px(ctx, 115, 97, '#facc15', 3, 3);

      drawWindow(ctx, 28, 154, 34, 34, { frame: '#4a2912', flowerBox: '#f472b6' });
      drawWindow(ctx, 162, 154, 34, 34, { frame: '#4a2912', flowerBox: '#38bdf8' });
      // Cozy wooden pet trough beside entrance
      px(ctx, 154, 218, O, 38, 16);
      px(ctx, 156, 220, '#784421', 34, 12);
      px(ctx, 160, 222, '#38bdf8', 26, 4);

      drawGrandDoor(ctx, 112, 236, 48, 68, {
        frame: '#4a2912',
        wood: '#6b3b1b',
        lit: '#94562c',
        dark: '#3d200d',
        metal: '#eab308',
        double: true
      });
      drawPlaque(ctx, 112, 118, 'PETS', { bg: '#1b4729', trim: '#eab308', text: '#fef08a' });
    })
  );

  // 6. ADVENTURERS' GUILD HALL (cottage_thatch -> 224x256 warm golden-thatch & heraldic hall!)
  map.set(
    'cottage_thatch',
    makeCanvas(224, 256, (ctx) => {
      drawBaseShadow(ctx, 112, 246, 104, 9);
      drawChimney(ctx, 174, 16, 22, 68); // aligns with chimneyFracX = 0.84!

      drawHalfTimberWall(
        ctx,
        18,
        106,
        188,
        136,
        {
          plaster: '#ede2ca',
          plasterLit: '#faf4e6',
          plasterDark: '#cfc1a3',
          timber: '#633c1e',
          timberLit: '#8f5a30',
          timberDark: '#3b210e',
          stoneBase: '#91877b',
          stoneLit: '#b5aa9c',
          stoneDark: '#665e55'
        },
        601
      );
      drawShingledRoof(
        ctx,
        6,
        24,
        212,
        86,
        {
          base: '#c99738',
          lit: '#ebd071',
          dark: '#966c1f',
          deep: '#5e400e',
          trim: '#5e381c',
          trimLit: '#946138'
        },
        'pitched',
        602
      );
      drawBanner(ctx, 30, 126, 16, 42, '#991b1b', '#facc15');
      drawBanner(ctx, 178, 126, 16, 42, '#991b1b', '#facc15');
      drawWindow(ctx, 54, 152, 28, 32, { frame: '#593318', flowerBox: '#fb923c' });
      drawWindow(ctx, 142, 152, 28, 32, { frame: '#593318', flowerBox: '#fb923c' });

      drawGrandDoor(ctx, 112, 242, 46, 70, {
        frame: '#633c1e',
        wood: '#784723',
        lit: '#a66838',
        dark: '#452610',
        metal: '#eab308',
        double: true
      });
      drawPlaque(ctx, 112, 114, 'GUILD', { bg: '#5c1412', trim: '#eab308', text: '#fef08a' });
    })
  );

  // 7. HEALER'S SANCTUARY CHAPEL (3x2 -> 224x264 sunlit ivory stone chapel with emerald dome!)
  map.set(
    'cottage_sanctuary',
    makeCanvas(224, 264, (ctx) => {
      drawBaseShadow(ctx, 112, 254, 102, 9);
      drawStoneCourseWall(
        ctx,
        20,
        110,
        184,
        140,
        { base: '#e8e2d5', lit: '#faf7f0', dark: '#bfb7a6', mortar: '#999182', quoin: '#f2ede2' },
        701
      );
      drawShingledRoof(
        ctx,
        8,
        28,
        208,
        86,
        {
          base: '#1f7a5c',
          lit: '#3ba882',
          dark: '#14543f',
          deep: '#0a3325',
          trim: '#d4a635',
          trimLit: '#fef08a'
        },
        'gable',
        702
      );
      // Golden sun finial atop sanctuary gable
      px(ctx, 109, 8, O, 6, 22);
      px(ctx, 110, 9, '#facc15', 4, 20);
      px(ctx, 102, 15, O, 20, 6);
      px(ctx, 103, 16, '#facc15', 18, 4);

      // Rose stained-glass oculus window!
      fillPixelEllipse(ctx, 112, 82, 16, 16, O);
      fillPixelEllipse(ctx, 112, 82, 14, 14, '#d4a635');
      fillPixelEllipse(ctx, 112, 82, 11, 11, '#34d399');
      fillPixelEllipse(ctx, 112, 82, 6, 6, '#fef08a');
      px(ctx, 111, 70, '#78350f', 2, 24);
      px(ctx, 100, 81, '#78350f', 24, 2);

      drawWindow(ctx, 32, 154, 28, 46, { frame: '#999182', glow: '#4ade80', glowHot: '#ecfdf5', arched: true });
      drawWindow(ctx, 164, 154, 28, 46, { frame: '#999182', glow: '#4ade80', glowHot: '#ecfdf5', arched: true });

      drawGrandDoor(ctx, 112, 250, 48, 74, {
        frame: '#d4a635',
        wood: '#f0e7d5',
        lit: '#ffffff',
        dark: '#c7bba3',
        metal: '#eab308',
        double: true
      });
      drawPlaque(ctx, 112, 120, 'HEAL', { bg: '#123d28', trim: '#4ade80', text: '#ecfdf5' });
    })
  );

  // 8. MIRA'S ROYAL STYLIST SALON (3x2 -> 224x254 mulberry boutique with scalloped rose awning!)
  map.set(
    'cottage_salon',
    makeCanvas(224, 254, (ctx) => {
      drawBaseShadow(ctx, 112, 244, 104, 9);
      drawHalfTimberWall(
        ctx,
        18,
        104,
        188,
        136,
        {
          plaster: '#f7ebf2',
          plasterLit: '#ffffff',
          plasterDark: '#dec8d6',
          timber: '#5c2856',
          timberLit: '#8a4482',
          timberDark: '#361432',
          stoneBase: '#9c8f99',
          stoneLit: '#bfb2bc',
          stoneDark: '#70656e'
        },
        801
      );
      drawShingledRoof(
        ctx,
        6,
        24,
        212,
        84,
        {
          base: '#7a2f6e',
          lit: '#ab4e9c',
          dark: '#521d49',
          deep: '#2e0d29',
          trim: '#eab308',
          trimLit: '#fef08a'
        },
        'pitched',
        802
      );
      // Twin boutique upper windows with lavender shutters & rose blooms
      drawWindow(ctx, 32, 116, 30, 28, { frame: '#5c2856', glow: '#fbcfe8', glowHot: '#ffffff', flowerBox: '#f43f5e' });
      drawWindow(ctx, 162, 116, 30, 28, { frame: '#5c2856', glow: '#fbcfe8', glowHot: '#ffffff', flowerBox: '#f43f5e' });
      // Scalloped rose-and-cream boutique canopy across storefront
      drawAwning(ctx, 20, 150, 184, 16, '#db2777', '#fff1f7');
      drawWindow(ctx, 28, 174, 38, 34, { frame: '#5c2856', glow: '#fde68a', glowHot: '#ffffff' });
      drawWindow(ctx, 158, 174, 38, 34, { frame: '#5c2856', glow: '#fde68a', glowHot: '#ffffff' });

      drawGrandDoor(ctx, 112, 240, 44, 68, {
        frame: '#eab308',
        wood: '#6b235a',
        lit: '#993a83',
        dark: '#401235',
        metal: '#fef08a'
      });
      drawPlaque(ctx, 112, 114, 'SALON', { bg: '#4a1842', trim: '#f9a8d4', text: '#fff1f7' });
    })
  );

  // 9. GRAND ARCHIVE & CLOCKTOWER (cottage_library -> 224x266 stepped Dutch-gable clocktower!)
  map.set(
    'cottage_library',
    makeCanvas(224, 266, (ctx) => {
      drawBaseShadow(ctx, 112, 256, 104, 9);
      drawStoneCourseWall(
        ctx,
        18,
        110,
        188,
        142,
        { base: '#e3dac8', lit: '#f7f1e3', dark: '#bab09c', mortar: '#8f8675', quoin: '#f0e9db' },
        901
      );
      drawShingledRoof(
        ctx,
        8,
        42,
        208,
        72,
        {
          base: '#2b6a7d',
          lit: '#4794ab',
          dark: '#1b4754',
          deep: '#0f2b33',
          trim: '#d4a635',
          trimLit: '#fef08a'
        },
        'pitched',
        902
      );
      // Ornate stepped stone clocktower gable rising above roofline!
      px(ctx, 82, 34, O, 60, 78);
      px(ctx, 84, 36, '#ebe3d3', 56, 74);
      px(ctx, 92, 22, O, 40, 16);
      px(ctx, 94, 24, '#f5efe2', 36, 14);
      px(ctx, 102, 12, O, 20, 12);
      px(ctx, 104, 14, '#ffffff', 16, 10);
      // Brass town clockface with hands
      fillPixelEllipse(ctx, 112, 62, 17, 17, O);
      fillPixelEllipse(ctx, 112, 62, 15, 15, '#eab308');
      fillPixelEllipse(ctx, 112, 62, 12, 12, '#fffdf5');
      px(ctx, 111, 53, '#1e293b', 2, 10);
      px(ctx, 112, 61, '#1e293b', 7, 2);

      drawWindow(ctx, 30, 154, 32, 46, { frame: '#5c462e', glow: '#fbbf24', glowHot: '#fef9c3', arched: true });
      drawWindow(ctx, 162, 154, 32, 46, { frame: '#5c462e', glow: '#fbbf24', glowHot: '#fef9c3', arched: true });

      drawGrandDoor(ctx, 112, 252, 46, 72, {
        frame: '#8f8675',
        wood: '#5e391f',
        lit: '#8a5632',
        dark: '#38200f',
        metal: '#eab308',
        double: true
      });
      drawPlaque(ctx, 112, 118, 'TOME', { bg: '#1c3b47', trim: '#eab308', text: '#fef08a' });
    })
  );

  // 10. VANGUARD KNIGHT FORTRESS (4x2 footprint -> 288x276 crenellated bastion keep!)
  map.set(
    'fortress_knight',
    makeCanvas(288, 276, (ctx) => {
      drawBaseShadow(ctx, 144, 266, 134, 10);
      // Main ashlar fortress keep body
      drawStoneCourseWall(
        ctx,
        24,
        82,
        240,
        180,
        { base: '#757d8a', lit: '#9ca5b5', dark: '#4f5661', mortar: '#323740', quoin: '#8c96a6' },
        1001
      );
      // Twin flanking watch turrets rising higher than curtain wall!
      for (const tx of [14, 224]) {
        drawStoneCourseWall(
          ctx,
          tx,
          36,
          50,
          226,
          { base: '#6c7482', lit: '#939cad', dark: '#474d57', mortar: '#2c3038' },
          1002
        );
        // Crenellated turret merlons
        for (let mx = tx - 2; mx < tx + 48; mx += 14) {
          px(ctx, mx, 24, O, 11, 14);
          px(ctx, mx + 1, 25, '#939cad', 9, 12);
          px(ctx, mx + 1, 25, '#cbd5e1', 9, 2);
        }
        // Arrow-slit embrasures
        px(ctx, tx + 22, 66, '#141821', 6, 22);
        px(ctx, tx + 18, 74, '#141821', 14, 4);
        px(ctx, tx + 22, 136, '#141821', 6, 22);
      }
      // Central parapet battlements
      for (let mx = 68; mx < 216; mx += 18) {
        px(ctx, mx, 68, O, 13, 16);
        px(ctx, mx + 1, 69, '#939cad', 11, 14);
        px(ctx, mx + 1, 69, '#cbd5e1', 11, 2);
      }
      // Heraldic Vanguard Crimson Standards
      drawBanner(ctx, 80, 124, 18, 48, '#b91c1c', '#facc15');
      drawBanner(ctx, 190, 124, 18, 48, '#b91c1c', '#facc15');

      // Iron-barred portcullis & heavy keep gatehouse
      drawGrandDoor(ctx, 144, 262, 64, 82, {
        frame: '#474d57',
        wood: '#4f3320',
        lit: '#734b30',
        dark: '#2b1b10',
        metal: '#cbd5e1',
        double: true
      });
      // Portcullis iron lattice at top of gate
      for (let gx = 118; gx <= 170; gx += 10) {
        px(ctx, gx, 182, '#1e293b', 3, 24);
      }
      px(ctx, 114, 192, '#1e293b', 60, 3);
      drawPlaque(ctx, 144, 98, 'KEEP', { bg: '#1e293b', trim: '#eab308', text: '#f8fafc' });
    })
  );

  // 11. RANGER ARCHERY TOWER (3x2 -> 224x282 tall forest-green timber watchtower!)
  map.set(
    'tower_archery',
    makeCanvas(224, 282, (ctx) => {
      drawBaseShadow(ctx, 112, 272, 98, 9);
      drawStoneCourseWall(
        ctx,
        30,
        152,
        164,
        118,
        { base: '#877f74', lit: '#aba295', dark: '#5e5850', mortar: '#3d3934', quoin: '#9e9588' },
        1101
      );
      // Upper timber firing gallery overhanging stone base
      drawHalfTimberWall(
        ctx,
        20,
        96,
        184,
        62,
        {
          plaster: '#d6c5a3',
          plasterLit: '#ebdec2',
          plasterDark: '#b3a07d',
          timber: '#5c381c',
          timberLit: '#87542c',
          timberDark: '#361f0d',
          stoneBase: '#877f74',
          stoneLit: '#aba295',
          stoneDark: '#5e5850'
        },
        1102
      );
      drawShingledRoof(
        ctx,
        6,
        18,
        212,
        82,
        {
          base: '#24633a',
          lit: '#3d9158',
          dark: '#164226',
          deep: '#0b2615',
          trim: '#693f20',
          trimLit: '#9e663b'
        },
        'gable',
        1103
      );
      // Hanging archery bullseye target emblem on upper gallery!
      fillPixelEllipse(ctx, 112, 126, 14, 14, O);
      fillPixelEllipse(ctx, 112, 126, 12, 12, '#fef9c3');
      fillPixelEllipse(ctx, 112, 126, 8, 8, '#dc2626');
      fillPixelEllipse(ctx, 112, 126, 4, 4, '#facc15');
      drawBanner(ctx, 36, 168, 16, 40, '#166534', '#facc15');
      drawBanner(ctx, 172, 168, 16, 40, '#166534', '#facc15');

      drawGrandDoor(ctx, 112, 270, 44, 68, {
        frame: '#5c381c',
        wood: '#6e4322',
        lit: '#9c6236',
        dark: '#402511',
        metal: '#eab308'
      });
      drawPlaque(ctx, 112, 158, 'BOWS', { bg: '#163d24', trim: '#eab308', text: '#dcfce7' });
    })
  );

  // 12. COASTAL BOATHOUSE (cottage_boathouse -> 224x248 weathered cedar harbor lodge!)
  map.set(
    'cottage_boathouse',
    makeCanvas(224, 248, (ctx) => {
      drawBaseShadow(ctx, 112, 238, 104, 9);
      drawChimney(ctx, 32, 18, 22, 66); // aligns with chimneyFracX = 0.19!

      drawHalfTimberWall(
        ctx,
        18,
        104,
        188,
        132,
        {
          plaster: '#8c694a',
          plasterLit: '#ad8561',
          plasterDark: '#694c32',
          timber: '#4a311b',
          timberLit: '#704d2e',
          timberDark: '#2b1a0c',
          stoneBase: '#6e7b85',
          stoneLit: '#93a2ad',
          stoneDark: '#4a545c'
        },
        1201
      );
      drawShingledRoof(
        ctx,
        6,
        24,
        212,
        84,
        {
          base: '#315778',
          lit: '#4e7fa8',
          dark: '#1f3b54',
          deep: '#102233',
          trim: '#5e3d22',
          trimLit: '#8c603b',
          moss: '#4f7a44'
        },
        'pitched',
        1202
      );
      drawWindow(ctx, 30, 148, 34, 34, { frame: '#4a311b', glow: '#38bdf8', glowHot: '#e0f2fe' });
      // Classic red-and-white harbor lifebuoy ring hung beside doorway
      fillPixelEllipse(ctx, 174, 172, 14, 14, O);
      fillPixelEllipse(ctx, 174, 172, 11, 11, '#f8fafc');
      px(ctx, 170, 161, '#dc2626', 8, 5);
      px(ctx, 170, 178, '#dc2626', 8, 5);
      px(ctx, 163, 168, '#dc2626', 5, 8);
      px(ctx, 180, 168, '#dc2626', 5, 8);
      fillPixelEllipse(ctx, 174, 172, 5, 5, '#694c32');

      drawGrandDoor(ctx, 108, 236, 46, 68, {
        frame: '#4a311b',
        wood: '#78502c',
        lit: '#a37143',
        dark: '#4d3119',
        metal: '#7dd3fc'
      });
      drawPlaque(ctx, 108, 116, 'BAIT', { bg: '#153a54', trim: '#eab308', text: '#fef08a' });
    })
  );

  return map;
}
