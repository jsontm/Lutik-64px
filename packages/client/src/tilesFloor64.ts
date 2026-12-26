/**
 * Bespoke Native 64x64 Painterly Ground Floor & Transition Tiles for Lutik (Test Server 3)
 * Replaces repetitive 32x32 bricks/ovals with 8 organic non-repeating variants per terrain type:
 *   - Valenhold Ashlar Limestone Plaza (broad varied slabs, soft warm mortar, subtle mineral grain & moss)
 *   - Sunlit Heartland Meadow Turf (organic painterly shading, fine multi-blade grass tufts & tiny blooms)
 *   - Winding Packed-Earth Trails (warm layered ochre earth, smooth river pebbles & stepping stones)
 *   - Animated Crystal Water (4-frame sapphire-turquoise currents & crisp sunlit ripples)
 *   - Dressed Limestone Curbstones (grassOverStone) & Organic Curved Turf Overhangs (64x64)
 */

import { fillPixelEllipse, hash2d, makeCanvas, px } from './pixelArt';
import type { EdgeOverlaySet } from './tiles';

function drawRoundedSlab(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  col: string
): void {
  const ix = Math.round(x);
  const iy = Math.round(y);
  const iw = Math.round(w);
  const ih = Math.round(h);
  if (iw < 4 || ih < 4) return;
  px(ctx, ix + 1, iy, col, iw - 2, ih);
  px(ctx, ix, iy + 1, col, iw, ih - 2);
}

/** Delicate 64px multi-blade curved meadow grass tuft with grounded root shade & sunlit tips. */
function drawFineGrassTuft64(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  bright: boolean
): void {
  const root = '#34591f';
  const mid = bright ? '#5f9637' : '#50822d';
  const tip = bright ? '#8ac44f' : '#71a83e';
  // Soft root grounding shadow
  px(ctx, x - 2, y + 4, root, 7, 1);
  px(ctx, x - 1, y + 3, '#3f6b25', 5, 1);
  // Left leaning blade
  px(ctx, x - 1, y + 2, mid, 1, 2);
  px(ctx, x - 2, y + 1, mid, 1, 1);
  px(ctx, x - 3, y, tip, 1, 1);
  // Center tall blade
  px(ctx, x + 1, y + 1, mid, 1, 3);
  px(ctx, x + 1, y - 1, tip, 1, 2);
  // Right curved blade
  px(ctx, x + 3, y + 2, mid, 1, 2);
  px(ctx, x + 4, y + 1, tip, 1, 1);
}

/** Tiny organic 64px meadow clover / wildflower embedded gently into rare grass tiles. */
function drawTinyMeadowBloom64(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  petal: string,
  center: string
): void {
  px(ctx, x - 2, y + 3, '#30541c', 6, 2);
  px(ctx, x - 1, y + 2, '#437325', 4, 1);
  px(ctx, x - 1, y, petal, 4, 2);
  px(ctx, x, y - 1, petal, 2, 4);
  px(ctx, x, y, center, 2, 2);
}

/**
 * 8 non-repeating native 64x64 painterly meadow turf variants — calm, lush, and natural (ZERO floating ovals!).
 */
export function buildGrass64Variants(): HTMLCanvasElement[] {
  const variants: HTMLCanvasElement[] = [];
  for (let v = 0; v < 8; v++) {
    variants.push(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 0, 0, '#4f8031', 64, 64);

        // Ultra-soft organic dapple washes (subtle 2-step tonal shift, seamlessly wrapped!)
        const patches: Array<[number, number, number, number, string]> = [
          [(v * 17 + 12) % 64, (v * 13 + 10) % 64, 14, 9, '#558935'],
          [(v * 23 + 42) % 64, (v * 19 + 36) % 64, 13, 8, '#4a782d'],
          [(v * 11 + 28) % 64, (v * 29 + 50) % 64, 11, 7, '#538634']
        ];
        for (const [cx0, cy0, rx, ry, col] of patches) {
          for (const ox of [-64, 0, 64]) {
            for (const oy of [-64, 0, 64]) {
              fillPixelEllipse(ctx, cx0 + ox, cy0 + oy, rx, ry, col);
            }
          }
        }

        // Fine organic micro-texture clover & sun-flecks (quiet, calm, zero noisy static)
        for (let i = 0; i < 24; i++) {
          const sx = hash2d(v, i, 211) % 62;
          const sy = hash2d(v, i, 223) % 62;
          const pick = hash2d(v, i, 229) % 4;
          if (pick === 0) {
            px(ctx, sx, sy, '#5b9139', 2, 1);
            px(ctx, sx + 1, sy - 1, '#6ba342', 1, 1);
          } else if (pick === 1) {
            px(ctx, sx, sy, '#436e28', 2, 1);
          } else if (pick === 2) {
            px(ctx, sx, sy, '#48752c', 3, 1);
          }
        }

        // 3–4 delicate hand-placed curved multi-blade grass tufts
        const tuftCount = 3 + (v % 2);
        for (let t = 0; t < tuftCount; t++) {
          const tx = 8 + (hash2d(v * 7 + t, 3, 307) % 48);
          const ty = 8 + (hash2d(v * 7 + t, 9, 311) % 48);
          drawFineGrassTuft64(ctx, tx, ty, (v + t) % 2 === 0);
        }

        // Subtle meadow clover / wildflower accent on 3 of the 8 variants
        if (v === 1) {
          drawTinyMeadowBloom64(ctx, 20, 44, '#fffbe6', '#facc15');
          drawTinyMeadowBloom64(ctx, 48, 18, '#fff7cc', '#f59e0b');
        } else if (v === 4) {
          drawTinyMeadowBloom64(ctx, 44, 46, '#fde68a', '#d97706');
        } else if (v === 6) {
          drawTinyMeadowBloom64(ctx, 18, 22, '#e0f2fe', '#fef08a');
        }
      })
    );
  }
  return variants;
}

/**
 * 8 non-repeating native 64x64 warm packed-earth trails with subtle pebbles & stepping stones.
 */
export function buildDirt64Variants(): HTMLCanvasElement[] {
  const variants: HTMLCanvasElement[] = [];
  for (let v = 0; v < 8; v++) {
    variants.push(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 0, 0, '#916742', 64, 64);

        // Soft compacted earth washes (wrapped seamlessly across tile boundaries)
        const washes: Array<[number, number, number, number, string]> = [
          [(v * 19 + 14) % 64, (v * 11 + 18) % 64, 15, 9, '#9c7149'],
          [(v * 23 + 44) % 64, (v * 17 + 44) % 64, 14, 8, '#855d3a'],
          [(v * 13 + 30) % 64, (v * 29 + 12) % 64, 10, 6, '#a47950']
        ];
        for (const [cx0, cy0, rx, ry, col] of washes) {
          for (const ox of [-64, 0, 64]) {
            for (const oy of [-64, 0, 64]) {
              fillPixelEllipse(ctx, cx0 + ox, cy0 + oy, rx, ry, col);
            }
          }
        }

        // Fine warm soil & grit micro-grain
        for (let i = 0; i < 28; i++) {
          const gx = hash2d(v, i, 401) % 62;
          const gy = hash2d(v, i, 409) % 62;
          const col = i % 2 === 0 ? '#a87d54' : '#785233';
          px(ctx, gx, gy, col, 2, 1);
        }

        // Smooth rounded river pebbles with sunlit top & grounded contact shade
        const pebbleCount = 4 + (v % 3);
        for (let p = 0; p < pebbleCount; p++) {
          const px0 = 6 + (hash2d(v * 5 + p, 1, 419) % 50);
          const py0 = 6 + (hash2d(v * 5 + p, 2, 421) % 50);
          const pw = 4 + (hash2d(v, p, 431) % 4);
          const ph = 3 + (p % 2);
          px(ctx, px0, py0 + ph - 1, '#5e3f25', pw, 2);
          drawRoundedSlab(ctx, px0, py0, pw, ph, p % 2 === 0 ? '#b58d64' : '#9e8e7b');
          px(ctx, px0 + 1, py0, p % 2 === 0 ? '#d4b087' : '#c2b6a5', Math.max(1, pw - 2), 1);
        }

        // Embedded weathered trail stepping stone on 2 variants
        if (v === 2 || v === 5) {
          const sx = v === 2 ? 22 : 34;
          const sy = v === 2 ? 26 : 18;
          px(ctx, sx, sy + 9, '#5e3f25', 14, 2);
          drawRoundedSlab(ctx, sx, sy, 14, 10, '#a69d8f');
          px(ctx, sx + 2, sy + 1, '#cbc3b4', 10, 2);
          px(ctx, sx + 1, sy + 8, '#7c7468', 12, 1);
        }
      })
    );
  }
  return variants;
}

/**
 * 8 non-repeating native 64x64 Valenhold European Ashlar Limestone Flagstones!
 * Broad sculpted interlocking slabs, warm sunlit bevels, soft recessed mortar & delicate seam moss.
 */
export function buildStone64Variants(): HTMLCanvasElement[] {
  const variants: HTMLCanvasElement[] = [];
  const fills = ['#b9b1a3', '#b1a99b', '#c0b8aa', '#aba395', '#b5ad9f'];
  const his = ['#d9d2c4', '#d1cab9', '#e0d9cb', '#c9c1b3', '#d5cebf'];
  const shs = ['#968e80', '#8e8678', '#9e9587', '#867e71', '#928a7c'];

  // Hand-designed varied interlocking ashlar flagstone layouts (every tile tiles cleanly across 64x64!)
  const layouts: Array<Array<[number, number, number, number]>> = [
    [
      [1, 1, 36, 30],
      [39, 1, 24, 30],
      [1, 33, 22, 30],
      [25, 33, 38, 30]
    ],
    [
      [1, 1, 28, 30],
      [31, 1, 32, 30],
      [1, 33, 40, 30],
      [43, 33, 20, 30]
    ],
    [
      [1, 1, 32, 22],
      [35, 1, 28, 34],
      [1, 25, 32, 38],
      [35, 37, 28, 26]
    ],
    [
      [1, 1, 22, 30],
      [25, 1, 38, 30],
      [1, 33, 34, 30],
      [37, 33, 26, 30]
    ],
    [
      [1, 1, 38, 34],
      [41, 1, 22, 22],
      [41, 25, 22, 38],
      [1, 37, 38, 26]
    ],
    [
      [1, 1, 30, 30],
      [33, 1, 30, 30],
      [1, 33, 18, 30],
      [21, 33, 24, 30],
      [47, 33, 16, 30]
    ],
    [
      [1, 1, 20, 30],
      [23, 1, 22, 30],
      [47, 1, 16, 30],
      [1, 33, 32, 30],
      [35, 33, 28, 30]
    ],
    [
      [1, 1, 34, 30],
      [37, 1, 26, 30],
      [1, 33, 26, 30],
      [29, 33, 34, 30]
    ]
  ];

  for (let v = 0; v < 8; v++) {
    variants.push(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 0, 0, '#857d71', 64, 64); // calm warm limestone mortar
        const slabs = layouts[v];
        slabs.forEach(([sx, sy, sw, sh], idx) => {
          const pick = hash2d(v * 7 + idx, sw, 521) % fills.length;
          drawRoundedSlab(ctx, sx, sy, sw, sh, fills[pick]);
          // Crisp sunlit top & left dressed-stone bevel
          px(ctx, sx + 2, sy + 1, his[pick], Math.max(2, sw - 4), 2);
          px(ctx, sx + 1, sy + 2, his[pick], 1, Math.max(2, sh - 4));
          // Grounded bottom & right limestone shadow edge
          px(ctx, sx + 2, sy + sh - 2, shs[pick], Math.max(2, sw - 4), 2);
          px(ctx, sx + sw - 2, sy + 2, shs[pick], 1, Math.max(2, sh - 4));
          // Subtle natural weathered stone grain flecks (never busy!)
          const g1x = sx + 5 + (hash2d(v, idx * 3 + 1, 541) % Math.max(4, sw - 11));
          const g1y = sy + 6 + (hash2d(v, idx * 3 + 2, 547) % Math.max(4, sh - 12));
          px(ctx, g1x, g1y, shs[pick], 3, 1);
          px(ctx, g1x + 1, g1y - 1, his[pick], 2, 1);
          if (sw >= 28 && sh >= 26 && (v + idx) % 3 === 0) {
            // Hairline natural weathering crack near slab corner
            px(ctx, sx + sw - 9, sy + 8, shs[pick], 4, 1);
            px(ctx, sx + sw - 6, sy + 9, shs[pick], 2, 2);
          }
        });

        // Subtle moss sprig nestled in a stone mortar joint on 2 of 8 variants
        if (v === 2 || v === 6) {
          const mx = v === 2 ? 33 : 21;
          const my = 31;
          px(ctx, mx, my, '#4e7d39', 6, 2);
          px(ctx, mx + 1, my, '#74a852', 3, 1);
        }
        // Subtle carved diamond paver accent in the middle of 1 rare courtyard variant
        if (v === 7) {
          px(ctx, 29, 30, '#857d71', 6, 4);
          px(ctx, 30, 31, '#d9d2c4', 4, 2);
        }
      })
    );
  }
  return variants;
}

/**
 * 4 crisp animated native 64x64 sapphire-turquoise crystal water frames!
 */
export function buildWater64Frames(): HTMLCanvasElement[] {
  const frames: HTMLCanvasElement[] = [];
  for (let f = 0; f < 4; f++) {
    frames.push(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 0, 0, '#277da8', 64, 64);
        // Deep flowing turquoise & cobalt current swells (seamlessly wrapped!)
        for (let row = 0; row < 4; row++) {
          const cy = row * 16 + 7;
          const shift = (f * 6 + row * 19) % 64;
          for (const ox of [-64, 0, 64]) {
            fillPixelEllipse(ctx, shift + ox, cy, 16, 4, '#206b94');
            fillPixelEllipse(ctx, ((shift + 32) % 64) + ox, cy + 5, 14, 3, '#3493bd');
          }
        }
        // Crisp sunlit animated wave crests & caustic sparkles
        const crests: Array<[number, number, number]> = [
          [8, 11, 11],
          [38, 22, 9],
          [18, 39, 12],
          [46, 53, 10],
          [4, 57, 8]
        ];
        crests.forEach(([cx0, cy0, len], i) => {
          const wx = (cx0 + f * 5 + i * 3) % 52;
          const wy = cy0 + ((f + i) % 2);
          px(ctx, wx, wy, '#7dd3fc', len, 2);
          px(ctx, wx + 2, wy, '#e0f2fe', Math.max(3, len - 5), 1);
          if ((f + i) % 2 === 0) {
            px(ctx, wx + len - 2, wy - 1, '#ffffff', 1, 1);
          }
        });
      })
    );
  }
  return frames;
}

/**
 * Native 64x64 dressed limestone curbstones with lush grass tufts spilling gently over the stone edge!
 * Makes Valenhold Haven's green plaza lawns and flowerbeds look like real medieval city stonework.
 */
export function buildCurbedGrassOverStone64(): EdgeOverlaySet {
  const curbMid = '#c7bfb0';
  const curbLit = '#e6dfd1';
  const curbDark = '#7c7467';
  const shadow = 'rgba(26, 20, 15, 0.32)';
  const turfMid = '#4f8031';
  const turfHi = '#72ab42';
  const turfSh = '#355c20';

  const makeSide = (dir: 'n' | 's' | 'e' | 'w'): HTMLCanvasElement =>
    makeCanvas(64, 64, (ctx) => {
      for (let i = 0; i < 64; i++) {
        const tuft = (hash2d(i >> 2, dir.charCodeAt(0), 809) % 3) + 1;
        const joint = i % 16 === 0;
        const paint = (along: number, depth: number, col: string) => {
          if (dir === 'n') px(ctx, along, depth, col, 1, 1);
          else if (dir === 's') px(ctx, along, 63 - depth, col, 1, 1);
          else if (dir === 'w') px(ctx, depth, along, col, 1, 1);
          else px(ctx, 63 - depth, along, col, 1, 1);
        };
        // Dressed stone curb strip (6px thick) + soft plaza drop-shadow
        for (let d = 0; d < 6; d++) {
          const col = joint
            ? curbDark
            : d === 0 || d === 1
              ? curbLit
              : d === 5
                ? curbDark
                : curbMid;
          paint(i, d, col);
        }
        paint(i, 6, shadow);
        paint(i, 7, shadow);
        // Gentle grass blades spilling organically over the inner curb lip
        for (let d = 0; d < tuft; d++) {
          paint(i, d, d === tuft - 1 ? turfSh : (i + d) % 3 === 0 ? turfHi : turfMid);
        }
      }
    });

  const makeCorner = (cx: number, cy: number): HTMLCanvasElement =>
    makeCanvas(64, 64, (ctx) => {
      for (let y = 0; y < 10; y++) {
        for (let x = 0; x < 10; x++) {
          const dist = Math.hypot(x, y);
          if (dist > 8.2) continue;
          const gx = cx === 0 ? x : 63 - x;
          const gy = cy === 0 ? y : 63 - y;
          const col = dist > 6.6 ? shadow : dist > 5.2 ? curbDark : dist < 2.6 ? turfMid : curbMid;
          px(ctx, gx, gy, col, 1, 1);
        }
      }
    });

  return {
    n: makeSide('n'),
    s: makeSide('s'),
    e: makeSide('e'),
    w: makeSide('w'),
    nw: makeCorner(0, 0),
    ne: makeCorner(1, 0),
    sw: makeCorner(0, 1),
    se: makeCorner(1, 1)
  };
}

/**
 * Native 64x64 organic curved scalloped transition overlays (grass over dirt, dirt over stone, riverbank over water).
 */
export function buildOrganicEdges64(
  outerColor: string,
  midColor: string,
  brightColor: string,
  lipShadow: string,
  maxDepth = 9,
  accentColor?: string
): EdgeOverlaySet {
  const waveDepth = (i: number, salt: number): number => {
    const wave =
      Math.sin((i / 64) * Math.PI * 4 + salt) * 2.1 +
      Math.cos((i / 64) * Math.PI * 8 + salt * 1.7) * 1.1;
    const micro = (hash2d(i >> 1, salt, 911) % 3) - 1;
    return Math.max(3, Math.min(maxDepth + 3, Math.round(maxDepth * 0.68 + wave + micro * 0.6)));
  };

  const makeSide = (dir: 'n' | 's' | 'e' | 'w', salt: number): HTMLCanvasElement =>
    makeCanvas(64, 64, (ctx) => {
      for (let i = 0; i < 64; i++) {
        const depth = waveDepth(i, salt);
        const paint = (along: number, d: number, col: string) => {
          if (dir === 'n') px(ctx, along, d, col, 1, 1);
          else if (dir === 's') px(ctx, along, 63 - d, col, 1, 1);
          else if (dir === 'w') px(ctx, d, along, col, 1, 1);
          else px(ctx, 63 - d, along, col, 1, 1);
        };
        for (let d = 0; d < depth; d++) {
          let col = outerColor;
          if (d === depth - 1) col = midColor;
          else if (d <= 2 && (i + d) % 4 === 0) col = brightColor;
          else if (accentColor && d === depth - 2 && i % 3 === 0) col = accentColor;
          paint(i, d, col);
        }
        paint(i, depth, lipShadow);
        if (i % 2 === 0 && depth + 1 < 64) {
          ctx.save();
          ctx.globalAlpha = 0.45;
          paint(i, depth + 1, lipShadow);
          ctx.restore();
        }
      }
    });

  const makeCorner = (cx: number, cy: number): HTMLCanvasElement =>
    makeCanvas(64, 64, (ctx) => {
      const rMax = maxDepth + 1;
      for (let y = 0; y <= rMax + 2; y++) {
        for (let x = 0; x <= rMax + 2; x++) {
          const dist = Math.hypot(x, y);
          if (dist > rMax + 1.2) continue;
          const gx = cx === 0 ? x : 63 - x;
          const gy = cy === 0 ? y : 63 - y;
          const col =
            dist > rMax - 0.2
              ? lipShadow
              : dist > rMax - 1.6
                ? midColor
                : (x + y) % 4 === 0
                  ? brightColor
                  : outerColor;
          px(ctx, gx, gy, col, 1, 1);
        }
      }
    });

  return {
    n: makeSide('n', 1),
    s: makeSide('s', 2),
    e: makeSide('e', 3),
    w: makeSide('w', 4),
    nw: makeCorner(0, 0),
    ne: makeCorner(1, 0),
    sw: makeCorner(0, 1),
    se: makeCorner(1, 1)
  };
}
