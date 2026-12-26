import type { TileType } from '@lutik/shared';
import { applyPixelOutline, fillPixelEllipse, hash2d, makeCanvas, px } from './pixelArt';

/** Shared warm espresso-charcoal ink matching Heroes, NPCs, Cottages, and Fences. */
const WORLD_OUTLINE = '#1c140f';

/** Native 64x64 tile pixel resolution for Lutik 64px Server 3. */
export const TILE_ATLAS_SIZE = 64;

export interface EdgeOverlaySet {
  n: HTMLCanvasElement;
  s: HTMLCanvasElement;
  e: HTMLCanvasElement;
  w: HTMLCanvasElement;
  nw: HTMLCanvasElement;
  ne: HTMLCanvasElement;
  sw: HTMLCanvasElement;
  se: HTMLCanvasElement;
}

export interface TileAtlas {
  variants: Map<TileType, HTMLCanvasElement[]>;
  cliffWest: HTMLCanvasElement[];
  cliffEast: HTMLCanvasElement[];
  waterFrames: HTMLCanvasElement[];
  fountainFrames: HTMLCanvasElement[];
  treeCanopies: HTMLCanvasElement[]; // 88x112 towering sculpted 64px-scale trees drawn over grass!
  grassOverDirt: EdgeOverlaySet;
  grassOverStone: EdgeOverlaySet;
  dirtOverStone: EdgeOverlaySet;
  bankOverWater: EdgeOverlaySet;
}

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

/** Delicate 64px meadow grass wisp grounded smoothly on calm storybook turf. */
function drawGrassTuft64(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  bright = false,
  compact = false
): void {
  const rootCol = '#355c1e';
  const midCol = bright ? '#67a13b' : '#588c31';
  const tipCol = bright ? '#89c44f' : '#71ad40';
  if (compact) {
    px(ctx, x, y + 3, rootCol, 4, 1);
    px(ctx, x, y + 1, midCol, 2, 2);
    px(ctx, x - 1, y, tipCol, 1, 2);
    px(ctx, x + 2, y + 1, midCol, 2, 2);
    px(ctx, x + 3, y - 1, tipCol, 1, 2);
    return;
  }
  px(ctx, x, y + 3, rootCol, 6, 1);
  px(ctx, x - 1, y + 1, '#416e24', 2, 2);
  px(ctx, x + 1, y + 1, midCol, 2, 2);
  px(ctx, x + 2, y - 1, tipCol, 2, 3);
  px(ctx, x + 4, y + 1, midCol, 2, 2);
  px(ctx, x, y - 1, tipCol, 1, 2);
  px(ctx, x + 5, y, bright ? '#7cb545' : '#669e38', 1, 2);
}

function drawMeadowBlossom64(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  petal: string,
  hi: string
): void {
  px(ctx, x, y + 3, '#2d4f19', 6, 2);
  px(ctx, x + 1, y + 1, '#427024', 4, 2);
  px(ctx, x, y + 1, petal, 3, 2);
  px(ctx, x + 2, y - 1, petal, 3, 3);
  px(ctx, x + 3, y, hi, 1, 1);
  px(ctx, x + 5, y + 1, petal, 2, 2);
}

function buildGrassVariants(): HTMLCanvasElement[] {
  const variants: HTMLCanvasElement[] = [];
  for (let v = 0; v < 8; v++) {
    variants.push(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 0, 0, '#4f802f', 64, 64);
        // Calm, painterly broad meadow swells kept softly inside tile bounds
        for (let i = 0; i < 4; i++) {
          const cx = 14 + (hash2d(v, i, 17) % 36);
          const cy = 14 + (hash2d(v, i, 29) % 36);
          const rx = 10 + (hash2d(v, i, 37) % 9);
          const ry = 6 + (hash2d(v, i, 43) % 5);
          fillPixelEllipse(ctx, cx, cy, rx, ry, i % 2 === 0 ? '#578b34' : '#47742a');
        }
        // Subtle 1px organic blade flecks (calm, zero static noise)
        for (let i = 0; i < 10; i++) {
          const gx = 4 + (hash2d(i, v, 131) % 56);
          const gy = 4 + (hash2d(i, v, 173) % 56);
          px(ctx, gx, gy, i % 2 === 0 ? '#5e9438' : '#416c25', 2, 1);
        }
        // Sparse hand-placed curved grass wisps (varied per tile)
        const tufts = 2 + (v % 3);
        for (let t = 0; t < tufts; t++) {
          const tx = 9 + (hash2d(v, t, 211) % 44);
          const ty = 10 + (hash2d(v, t, 223) % 44);
          drawGrassTuft64(ctx, tx, ty, (v + t) % 2 === 0, (v + t) % 3 === 0);
        }
        // Rare tiny buttercup / daisy clover on 2 of 8 variants
        if (v === 2 || v === 6) {
          const fx = 16 + (hash2d(v, 9, 251) % 30);
          const fy = 18 + (hash2d(v, 9, 263) % 28);
          drawMeadowBlossom64(
            ctx,
            fx,
            fy,
            v === 2 ? '#f7dc6f' : '#f8d0e4',
            v === 2 ? '#fffbeb' : '#ffffff'
          );
        }
      })
    );
  }
  return variants;
}

function buildDirtVariants(): HTMLCanvasElement[] {
  const variants: HTMLCanvasElement[] = [];
  for (let v = 0; v < 6; v++) {
    variants.push(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 0, 0, '#966d46', 64, 64);
        for (let i = 0; i < 5; i++) {
          const cx = 12 + (hash2d(v, i, 307) % 40);
          const cy = 12 + (hash2d(v, i, 311) % 40);
          const rx = 10 + (hash2d(v, i, 317) % 10);
          const ry = 5 + (hash2d(v, i, 331) % 6);
          fillPixelEllipse(ctx, cx, cy, rx, ry, i % 2 === 0 ? '#a67b51' : '#855f3b');
        }
        // Smooth rounded worn trail pebbles
        const pebbles = 3 + (v % 3);
        for (let p = 0; p < pebbles; p++) {
          const px0 = 8 + (hash2d(v, p, 349) % 46);
          const py0 = 8 + (hash2d(v, p, 353) % 46);
          const pw = 4 + (p % 3);
          roundedPill(ctx, px0, py0, pw, 3, 1, '#704d2e');
          px(ctx, px0 + 1, py0, '#c49b70', Math.max(1, pw - 2), 1);
        }
      })
    );
  }
  return variants;
}

function buildStoneVariants(): HTMLCanvasElement[] {
  // Warm sunlit Valenhold medieval ashlar flagstones (broad sculpted limestone slabs, soft mortar so heroes & shops pop!)
  const variants: HTMLCanvasElement[] = [];
  const fills = ['#bcb3a3', '#b4ab9b', '#c2b9a9', '#aca394', '#b8afa0'];
  const his   = ['#d7d0c2', '#cfc8b9', '#ded7ca', '#c7c0b2', '#d3ccbe'];
  const shs   = ['#9a9182', '#92897a', '#a19889', '#8a8273', '#968d7f'];

  for (let v = 0; v < 6; v++) {
    variants.push(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 0, 0, '#7c7467', 64, 64); // soft warm limestone mortar
        const rowH = 32;
        for (let r = 0; r < 2; r++) {
          const y = r * rowH + 1;
          const h = rowH - 2;
          const slabWidths =
            r === 0
              ? [30 + (v % 3) * 2, 34 - (v % 3) * 2]
              : [20 + ((v + 1) % 3) * 3, 24, 20 - ((v + 1) % 3) * 3];
          let x = r === 1 ? -10 + (v % 2) * 4 : 1;
          for (let idx = 0; idx < slabWidths.length + 1; idx++) {
            const sw = slabWidths[idx % slabWidths.length];
            const w = sw - 2;
            const pick = hash2d(v, r * 13 + idx, 409) % fills.length;
            const paintStone = (sx: number) => {
              roundedPill(ctx, sx, y, w, h, 3, fills[pick]);
              // Soft sunlit top-left bevel & bottom-right stone shade
              px(ctx, sx + 3, y + 1, his[pick], Math.max(2, w - 6), 2);
              px(ctx, sx + 1, y + 3, his[pick], 1, Math.max(2, h - 6));
              px(ctx, sx + 2, y + h - 2, shs[pick], Math.max(2, w - 4), 2);
              px(ctx, sx + w - 2, y + 3, shs[pick], 1, Math.max(2, h - 5));
              // Subtle weathered limestone micro-grain
              if ((v + r + idx) % 2 === 0 && w >= 18) {
                px(ctx, sx + 6 + ((v * 3 + idx * 5) % 8), y + 9 + (r * 4), shs[pick], 3, 1);
                px(ctx, sx + w - 10, y + h - 9, his[pick], 2, 1);
              }
            };
            paintStone(x);
            if (x < 0) paintStone(x + 64);
            if (x + w > 64) paintStone(x - 64);
            x += sw;
            if (x >= 65) break;
          }
        }
        // Subtle moss sprig nestled in a flagstone seam on 2 variants
        if (v === 1 || v === 4) {
          const mx = 16 + (v * 9) % 30;
          const my = 31;
          px(ctx, mx, my, '#53823d', 6, 2);
          px(ctx, mx + 1, my, '#74a854', 3, 1);
        }
      })
    );
  }
  return variants;
}

function buildWaterFrames(): HTMLCanvasElement[] {
  const frames: HTMLCanvasElement[] = [];
  for (let f = 0; f < 4; f++) {
    frames.push(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 0, 0, '#267da8', 64, 64);
        // Deep flowing sapphire-turquoise current bands
        for (let y = 0; y < 64; y += 16) {
          const shift = (f * 7 + y) % 64;
          fillPixelEllipse(ctx, (shift + 16) % 64, y + 6, 16, 4, '#1e6b94');
          fillPixelEllipse(ctx, (shift + 48) % 64, y + 12, 14, 3, '#3393bd');
        }
        // Crisp animated sunlit water ripples
        const crests: Array<[number, number]> = [
          [10, 12],
          [38, 24],
          [16, 42],
          [46, 54]
        ];
        crests.forEach(([cx0, cy0], i) => {
          const wx = (cx0 + f * 6 + i * 3) % 52;
          const wy = cy0 + ((f + i) % 2);
          px(ctx, wx, wy, '#7dd3fc', 10, 2);
          px(ctx, wx + 2, wy, '#e0f2fe', 5, 1);
        });
      })
    );
  }
  return frames;
}

function buildBridgeVariants(): HTMLCanvasElement[] {
  return [0, 1].map((v) =>
    makeCanvas(64, 64, (ctx) => {
      px(ctx, 0, 0, '#2b1a0e', 64, 64);
      for (let x = 0; x < 64; x += 10) {
        const shade = (x / 10 + v) % 2 === 0 ? '#8c5a32' : '#7f502b';
        px(ctx, x + 1, 2, shade, 8, 60);
        px(ctx, x + 2, 2, '#ad7446', 6, 3);
        px(ctx, x + 1, 58, '#5c381c', 8, 4);
        // Iron bolt heads
        px(ctx, x + 4, 8, '#334155', 2, 2);
        px(ctx, x + 4, 54, '#334155', 2, 2);
      }
      // Top & bottom oak curb beams
      px(ctx, 0, 0, '#422512', 64, 5);
      px(ctx, 0, 1, '#ba814f', 64, 2);
      px(ctx, 0, 59, '#422512', 64, 5);
      px(ctx, 0, 60, '#99643a', 64, 2);
    })
  );
}

function buildFountainFrames(): HTMLCanvasElement[] {
  const frames: HTMLCanvasElement[] = [];
  for (let f = 0; f < 4; f++) {
    frames.push(
      makeCanvas(64, 64, (ctx) => {
        // Sculpted octagonal limestone basin (64x64 native!)
        fillPixelEllipse(ctx, 32, 46, 28, 15, 'rgba(18, 22, 28, 0.34)');
        fillPixelEllipse(ctx, 32, 42, 27, 15, WORLD_OUTLINE);
        fillPixelEllipse(ctx, 32, 40, 25, 13, '#968f82');
        fillPixelEllipse(ctx, 32, 37, 24, 12, '#c8c1b2');
        // Shimmering spring water
        fillPixelEllipse(ctx, 32, 37, 20, 9, '#1c7ea8');
        fillPixelEllipse(ctx, 32, 36, 17, 7, '#38bdf8');
        const ripR = 6 + (f % 4) * 3;
        fillPixelEllipse(ctx, 32, 36, ripR, Math.max(2, Math.round(ripR * 0.42)), '#bae6fd');
        // Carved tiered pedestal
        roundedPill(ctx, 26, 17, 12, 21, 3, WORLD_OUTLINE);
        roundedPill(ctx, 27, 18, 10, 19, 2, '#bdb6a8');
        px(ctx, 28, 19, '#e6e0d2', 4, 16);
        fillPixelEllipse(ctx, 32, 19, 11, 5, WORLD_OUTLINE);
        fillPixelEllipse(ctx, 32, 18, 9, 4, '#d4cdc0');
        fillPixelEllipse(ctx, 32, 17, 6, 2, '#38bdf8');
        // Animated sparkling water jets!
        const sp = f % 2 === 0 ? 0 : 1;
        px(ctx, 30, 8 + sp, '#e0f2fe', 4, 9);
        px(ctx, 31, 6 + sp, '#ffffff', 2, 6);
        px(ctx, 23, 19 + sp, '#bae6fd', 2, 15);
        px(ctx, 39, 19 + (1 - sp), '#bae6fd', 2, 15);
      })
    );
  }
  return frames;
}

function buildDungeonWallVariants(): HTMLCanvasElement[] {
  return [0, 1, 2].map((v) =>
    makeCanvas(64, 64, (ctx) => {
      px(ctx, 0, 0, '#2a2623', 64, 64);
      // Heavy bevel-dressed fortress stonework
      for (let r = 0; r < 4; r++) {
        const y = r * 16 + 1;
        const off = (r % 2) * 14;
        for (let bx = -14 + off; bx < 68; bx += 28) {
          const col = (r + bx + v) % 3 === 0 ? '#5c5752' : '#4f4a45';
          roundedPill(ctx, bx, y, 26, 14, 2, col);
          px(ctx, bx + 2, y + 1, '#7a746e', 21, 2);
          px(ctx, bx + 2, y + 12, '#36322f', 22, 2);
        }
      }
      // Subtle top parapet highlight
      px(ctx, 0, 0, '#8c857d', 64, 4);
      px(ctx, 0, 4, '#36322f', 64, 2);
    })
  );
}

function buildCliffVariants(): HTMLCanvasElement[] {
  return [0, 1, 2].map((v) =>
    makeCanvas(64, 64, (ctx) => {
      px(ctx, 0, 0, '#544e47', 64, 64);
      // Layered limestone strata slabs
      const slabs: Array<[number, number, number, number, string, string]> = [
        [2, 14, 30, 22, '#7d756b', '#9c9489'],
        [33, 16, 29, 24, '#70695f', '#8f877c'],
        [3, 38, 28, 24, '#665f56', '#827a70'],
        [33, 41, 29, 21, '#5e5850', '#7a7268']
      ];
      for (const [sx, sy, sw, sh, mid, hi] of slabs) {
        roundedPill(ctx, sx, sy, sw, sh, 4, mid);
        px(ctx, sx + 3, sy + 2, hi, sw - 7, 3);
        px(ctx, sx + 2, sy + sh - 3, '#3d3833', sw - 4, 3);
      }
      // Lush emerald moss cap overhanging top lip
      px(ctx, 0, 0, '#4c7d2e', 64, 13);
      px(ctx, 0, 0, '#62993d', 64, 5);
      for (let x = 0; x < 64; x += 8) {
        const hang = 5 + (hash2d(v, x, 503) % 8);
        roundedPill(ctx, x, 9, 9, hang, 3, '#3f6b25');
        px(ctx, x + 2, 10, '#5e943a', 4, 2);
      }
    })
  );
}

function buildVerticalCliffVariants(side: 'west' | 'east'): HTMLCanvasElement[] {
  return [0, 1].map((v) =>
    makeCanvas(64, 64, (ctx) => {
      px(ctx, 0, 0, '#5a534b', 64, 64);
      for (let y = 2; y < 60; y += 18) {
        roundedPill(ctx, 4, y, 56, 16, 4, (y + v) % 2 === 0 ? '#756e64' : '#696259');
        px(ctx, 8, y + 2, '#91897d', 44, 2);
        px(ctx, 6, y + 13, '#423d37', 50, 2);
      }
      // Mossy grass edge ONLY on outer mountain lip
      const gx = side === 'west' ? 0 : 48;
      px(ctx, gx, 0, '#4c7d2e', 16, 64);
      px(ctx, side === 'west' ? 0 : 54, 0, '#62993d', 10, 64);
    })
  );
}

function buildCryptVariants(): HTMLCanvasElement[] {
  return [0, 1, 2, 3].map((v) =>
    makeCanvas(64, 64, (ctx) => {
      px(ctx, 0, 0, '#272a30', 64, 64);
      roundedPill(ctx, 2, 2, 28, 28, 3, '#454a54');
      px(ctx, 5, 4, '#5e6573', 20, 2);
      roundedPill(ctx, 34, 2, 28, 28, 3, '#3e434d');
      px(ctx, 37, 4, '#565d6b', 20, 2);
      roundedPill(ctx, 2, 34, 28, 28, 3, '#3e434d');
      px(ctx, 5, 36, '#565d6b', 20, 2);
      roundedPill(ctx, 34, 34, 28, 28, 3, '#484e59');
      px(ctx, 37, 36, '#626a78', 20, 2);
      if (v === 1 || v === 3) {
        px(ctx, 18, 28, '#2b4f3a', 8, 4);
        px(ctx, 20, 28, '#467a56', 4, 2);
      }
    })
  );
}

function buildSanctumVariants(): HTMLCanvasElement[] {
  return [0, 1, 2].map((v) =>
    makeCanvas(64, 64, (ctx) => {
      px(ctx, 0, 0, '#2e2538', 64, 64);
      roundedPill(ctx, 2, 2, 60, 60, 4, '#4e425e');
      roundedPill(ctx, 6, 6, 52, 52, 3, '#5c4e6e');
      px(ctx, 8, 8, '#77678c', 46, 2);
      // Gilded sanctum filigree border inlay
      px(ctx, 10, 10, '#a88332', 44, 1);
      px(ctx, 10, 53, '#a88332', 44, 1);
      if (v === 1) {
        px(ctx, 28, 28, '#d4a63f', 8, 8);
        px(ctx, 30, 30, '#fef08a', 4, 4);
      }
    })
  );
}

function buildLavaVariants(): HTMLCanvasElement[] {
  return [0, 1, 2].map((v) =>
    makeCanvas(64, 64, (ctx) => {
      px(ctx, 0, 0, '#241c1d', 64, 64);
      roundedPill(ctx, 2, 2, 28, 28, 4, '#362c2e');
      roundedPill(ctx, 34, 4, 28, 26, 4, '#32282a');
      roundedPill(ctx, 4, 34, 26, 28, 4, '#32282a');
      roundedPill(ctx, 34, 34, 28, 28, 4, '#382d30');
      // Glowing molten magma fissure veins
      px(ctx, 28, 0, '#dc2626', 6, 64);
      px(ctx, 29, 0, '#f97316', 4, 64);
      px(ctx, 30, 6 + v * 8, '#fde047', 2, 22);
      px(ctx, 0, 29, '#dc2626', 64, 5);
      px(ctx, 0, 30, '#f97316', 64, 3);
      px(ctx, 14 + v * 6, 30, '#fef08a', 18, 2);
    })
  );
}

function buildSandVariants(): HTMLCanvasElement[] {
  return [0, 1, 2, 3].map((v) =>
    makeCanvas(64, 64, (ctx) => {
      px(ctx, 0, 0, '#e3c996', 64, 64);
      for (let i = 0; i < 4; i++) {
        const cx = 12 + (hash2d(v, i, 601) % 40);
        const cy = 12 + (hash2d(v, i, 607) % 40);
        fillPixelEllipse(ctx, cx, cy, 14, 5, i % 2 === 0 ? '#edd7a8' : '#d4b783');
      }
      px(ctx, 10 + v * 6, 22 + v * 5, '#cca972', 18, 2);
      px(ctx, 12 + v * 6, 20 + v * 5, '#f5e4be', 14, 1);
      if (v === 2) {
        px(ctx, 42, 44, '#f9a8d4', 4, 3);
        px(ctx, 43, 44, '#fff1f2', 2, 1);
      }
    })
  );
}

function buildSnowVariants(): HTMLCanvasElement[] {
  return [0, 1, 2, 3].map((v) =>
    makeCanvas(64, 64, (ctx) => {
      px(ctx, 0, 0, '#e6f0f8', 64, 64);
      for (let i = 0; i < 4; i++) {
        const cx = 14 + (hash2d(v, i, 701) % 36);
        const cy = 14 + (hash2d(v, i, 709) % 36);
        fillPixelEllipse(ctx, cx, cy, 14, 6, i % 2 === 0 ? '#ffffff' : '#d2e2f0');
      }
      px(ctx, 16 + v * 8, 24 + v * 4, '#ffffff', 3, 2);
      px(ctx, 42 - v * 5, 44, '#bae6fd', 2, 2);
    })
  );
}

function buildIceVariants(): HTMLCanvasElement[] {
  return [0, 1, 2].map((v) =>
    makeCanvas(64, 64, (ctx) => {
      px(ctx, 0, 0, '#8cc9e8', 64, 64);
      fillPixelEllipse(ctx, 26, 24, 18, 10, '#a6daf2');
      fillPixelEllipse(ctx, 44, 46, 15, 8, '#7ab9db');
      for (let i = 0; i < 12; i++) {
        px(ctx, 8 + i * 2 + v * 4, 10 + i * 2, '#e0f7ff', 4, 2);
      }
      if (v === 1) {
        px(ctx, 24, 18, '#3b7a9e', 2, 12);
        px(ctx, 26, 28, '#3b7a9e', 10, 2);
        px(ctx, 34, 30, '#e6f9ff', 2, 8);
      }
    })
  );
}

/** Towering native 64px-scale (88x112) multi-lobe storybook trees with lush dappled foliage & root flare! */
function buildTreeCanopies(): HTMLCanvasElement[] {
  const palettes = [
    { out: '#18331a', sh: '#265928', mid: '#3b8238', hi: '#64b04c', spark: '#9be070', barkM: '#734828', barkH: '#9c683d', barkD: '#4a2b15', birch: false },
    { out: '#152e1d', sh: '#214f31', mid: '#337544', hi: '#59a35b', spark: '#8cd479', barkM: '#6e4526', barkH: '#946239', barkD: '#452813', birch: false },
    { out: '#203d19', sh: '#3d7029', mid: '#5fa13a', hi: '#94cc56', spark: '#ccf086', barkM: '#dce3eb', barkH: '#ffffff', barkD: '#94a3b8', birch: true },
    { out: '#18331a', sh: '#2a5c28', mid: '#428a39', hi: '#71ba4e', spark: '#a8e677', barkM: '#784c2b', barkH: '#a16c42', barkD: '#4c2c16', birch: false }
  ];

  return palettes.map((pal) => {
    const raw = makeCanvas(88, 112, (ctx) => {
      const cx = 44;
      // Flared tree roots anchored cleanly on row ~106
      fillPixelEllipse(ctx, cx, 104, 14, 5, pal.barkD);
      fillPixelEllipse(ctx, cx, 103, 11, 4, pal.barkM);
      roundedPill(ctx, cx - 8, 66, 16, 38, 4, pal.barkM);
      px(ctx, cx - 6, 68, pal.barkH, 4, 32);
      px(ctx, cx + 4, 68, pal.barkD, 4, 34);
      if (pal.birch) {
        px(ctx, cx - 5, 76, '#334155', 6, 2);
        px(ctx, cx + 1, 86, '#334155', 6, 2);
        px(ctx, cx - 4, 94, '#334155', 5, 2);
      }

      // Organic multi-lobe storybook foliage crown (ZERO square boxes!)
      const lobes: Array<[number, number, number, number]> = [
        [cx - 21, 56, 20, 17],
        [cx + 21, 57, 20, 16],
        [cx, 62, 25, 16],
        [cx - 15, 38, 21, 18],
        [cx + 15, 39, 20, 17],
        [cx, 26, 22, 18]
      ];
      for (const [lx, ly, rx, ry] of lobes) fillPixelEllipse(ctx, lx, ly + 2, rx, ry, pal.sh);
      for (const [lx, ly, rx, ry] of lobes) fillPixelEllipse(ctx, lx - 1, ly - 2, rx - 2, ry - 3, pal.mid);
      for (const [lx, ly, rx, ry] of lobes.slice(3)) {
        fillPixelEllipse(ctx, lx - 4, ly - 6, Math.max(5, rx - 8), Math.max(4, ry - 8), pal.hi);
        fillPixelEllipse(ctx, lx - 6, ly - 9, Math.max(3, rx - 14), Math.max(3, ry - 12), pal.spark);
      }
    });
    return applyPixelOutline(raw, WORLD_OUTLINE);
  });
}

function buildOrganicEdges64(
  fillCol: string,
  darkCol: string,
  hiCol: string,
  shadowCol: string,
  depth = 10
): EdgeOverlaySet {
  const makeSide = (dir: 'n' | 's' | 'e' | 'w') =>
    makeCanvas(64, 64, (ctx) => {
      for (let i = 0; i < 8; i++) {
        const pos = Math.round(4 + i * 8 + (hash2d(i, depth, 809) % 3) - 1);
        const reach = Math.max(4, depth - 2 + (hash2d(i, depth, 811) % 6));
        const spread = 6 + (hash2d(i, depth, 821) % 4);
        const drawLobe = (cx: number, cy: number, rx: number, ry: number) => {
          fillPixelEllipse(ctx, cx, cy + 2, rx, ry, shadowCol);
          fillPixelEllipse(ctx, cx, cy, rx, ry, darkCol);
          fillPixelEllipse(ctx, cx, cy - 1, Math.max(2, rx - 1), Math.max(2, ry - 1), fillCol);
          if (rx >= 4) fillPixelEllipse(ctx, cx - 1, cy - 2, Math.max(2, rx - 3), Math.max(1, ry - 3), hiCol);
        };
        if (dir === 'n') drawLobe(pos, 1, spread, reach);
        else if (dir === 's') drawLobe(pos, 63, spread, reach);
        else if (dir === 'w') drawLobe(1, pos, reach, spread);
        else drawLobe(63, pos, reach, spread);
      }
    });

  const makeCorner = (cx: number, cy: number) =>
    makeCanvas(64, 64, (ctx) => {
      fillPixelEllipse(ctx, cx, cy + 2, depth + 2, depth + 2, shadowCol);
      fillPixelEllipse(ctx, cx, cy, depth + 1, depth + 1, darkCol);
      fillPixelEllipse(ctx, cx, cy, Math.max(3, depth - 1), Math.max(3, depth - 1), fillCol);
    });

  return {
    n: makeSide('n'),
    s: makeSide('s'),
    e: makeSide('e'),
    w: makeSide('w'),
    nw: makeCorner(2, 2),
    ne: makeCorner(62, 2),
    sw: makeCorner(2, 62),
    se: makeCorner(62, 62)
  };
}

export function buildTileAtlas(): TileAtlas {
  const grass = buildGrassVariants();
  const path = buildDirtVariants();
  const stone = buildStoneVariants();
  const waterFrames = buildWaterFrames();
  const bridge = buildBridgeVariants();
  const fountainFrames = buildFountainFrames();
  const wall = buildDungeonWallVariants();
  const cliff = buildCliffVariants();
  const cliffWest = buildVerticalCliffVariants('west');
  const cliffEast = buildVerticalCliffVariants('east');
  const crypt = buildCryptVariants();
  const sanctum = buildSanctumVariants();
  const lava = buildLavaVariants();
  const sand = buildSandVariants();
  const snow = buildSnowVariants();
  const ice = buildIceVariants();
  const treeCanopies = buildTreeCanopies();

  const variants = new Map<TileType, HTMLCanvasElement[]>([
    ['grass', grass],
    ['path', path],
    ['stone', stone],
    ['water', waterFrames],
    ['bridge', bridge],
    ['tree', grass],
    ['wall', wall],
    ['cliff', cliff],
    ['floor_crypt', crypt],
    ['floor_sanctum', sanctum],
    ['lava_crack', lava],
    ['fountain', fountainFrames],
    ['sand', sand],
    ['snow', snow],
    ['ice', ice]
  ]);

  const grassOverDirt = buildOrganicEdges64('#4f802f', '#3b6321', '#699e3c', 'rgba(60, 40, 22, 0.28)', 9);
  const grassOverStone = buildOrganicEdges64('#4f802f', '#3b6321', '#679c3a', 'rgba(38, 34, 29, 0.28)', 8);
  const dirtOverStone = buildOrganicEdges64('#966d46', '#7a5634', '#ad8157', 'rgba(48, 42, 36, 0.25)', 7);
  const bankOverWater = buildOrganicEdges64('#785231', '#54371e', '#4f802f', 'rgba(18, 52, 76, 0.38)', 9);

  return {
    variants,
    cliffWest,
    cliffEast,
    waterFrames,
    fountainFrames,
    treeCanopies,
    grassOverDirt,
    grassOverStone,
    dirtOverStone,
    bankOverWater
  };
}
