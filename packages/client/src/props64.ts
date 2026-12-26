/**
 * Bespoke Native 64px Town & Wilderness Props for Lutik (Test Server 3)
 * Replaces upscaled 32px town/world props with cohesive, grounded native 64px pixel art:
 *   - Grounded stone-pedestal heraldic banners (no floating shields!)
 *   - 4-frame sculpted octagonal stone-plinth braziers
 *   - Richly stocked medieval market stalls, ornate wrought-iron street lamps, stone flower planters,
 *     park benches, barrel clusters, timber fences, chests, crates, boulders, stumps, waymarkers,
 *     ancient ruins, hunter tents, fallen logs, wildflowers, ferns & forge/barracks storytelling props!
 */

import type { PropKind } from '@lutik/shared';
import { applyPixelOutline, fillPixelEllipse, makeCanvas, px } from './pixelArt';

const O = '#1b130e';

function drawStonePlinth(
  ctx: CanvasRenderingContext2D,
  cx: number,
  bottomY: number,
  w: number,
  h: number
): void {
  const x = Math.round(cx - w / 2);
  const y = Math.round(bottomY - h);
  px(ctx, x - 1, y - 1, O, w + 2, h + 2);
  px(ctx, x, y, '#8f877a', w, h);
  px(ctx, x, y, '#c7bfb0', w, 2);
  px(ctx, x, y + h - 3, '#5e584f', w, 3);
  px(ctx, x + 2, y + 2, '#b0a799', Math.max(2, Math.floor(w * 0.45)), h - 5);
}

/** 4 animated native 64x64 sculpted stone-plinth wrought-iron braziers! */
export function buildBrazier64Frames(): HTMLCanvasElement[] {
  const frames: HTMLCanvasElement[] = [];
  for (let f = 0; f < 4; f++) {
    const raw = makeCanvas(64, 64, (ctx) => {
      // Heavy octagonal limestone pedestal base (grounded at y = 59)
      drawStonePlinth(ctx, 32, 60, 28, 10);
      drawStonePlinth(ctx, 32, 51, 20, 7);
      // Fluted dark iron stem & scrolled legs
      px(ctx, 28, 34, '#363a42', 8, 13);
      px(ctx, 29, 34, '#646c7a', 2, 12);
      px(ctx, 23, 41, '#262930', 5, 4);
      px(ctx, 36, 41, '#262930', 5, 4);
      // Flared wrought-iron fire bowl with brass studs
      px(ctx, 18, 25, '#2b2e36', 28, 10);
      px(ctx, 16, 23, '#3d424d', 32, 5);
      px(ctx, 18, 24, '#737c8c', 12, 2);
      px(ctx, 20, 29, '#eab308', 3, 2);
      px(ctx, 30, 29, '#eab308', 4, 2);
      px(ctx, 41, 29, '#eab308', 3, 2);
      // Glowing ember bed
      px(ctx, 19, 21, '#9a3412', 26, 4);
      px(ctx, 22, 20, '#ea580c', 20, 3);
      // Dynamic 4-frame flickering medieval fire plumes!
      const sway = f === 1 ? -2 : f === 3 ? 2 : 0;
      const tall = f % 2 === 0 ? 15 : 18;
      fillPixelEllipse(ctx, 32 + sway * 0.4, 19, 10, 5, '#ea580c');
      fillPixelEllipse(ctx, 32 + sway * 0.7, 15, 7, Math.round(tall * 0.42), '#f97316');
      fillPixelEllipse(ctx, 32 + sway, 17, 5, Math.round(tall * 0.34), '#facc15');
      fillPixelEllipse(ctx, 32 + Math.round(sway * 0.5), 18, 3, 4, '#fffbeb');
      // Dancing rising spark pixels
      px(ctx, 26 + ((f * 3) % 8), 8 - (f % 2) * 2, '#fde047', 2, 2);
      px(ctx, 35 - ((f * 2) % 6), 6 + (f % 2) * 2, '#fb923c', 2, 2);
    });
    frames.push(applyPixelOutline(raw, O));
  }
  return frames;
}

function makeFlowerPatch64(petalDark: string, petalMid: string, petalLit: string, center: string): HTMLCanvasElement {
  return makeCanvas(64, 64, (ctx) => {
    const spots: Array<[number, number]> = [
      [14, 18], [34, 14], [48, 24], [22, 36], [42, 42], [16, 50], [32, 52]
    ];
    for (const [fx, fy] of spots) {
      fillPixelEllipse(ctx, fx, fy + 4, 6, 3, '#2d521b');
      fillPixelEllipse(ctx, fx, fy + 2, 5, 2, '#477a2b');
      px(ctx, fx - 3, fy - 1, petalDark, 6, 4);
      px(ctx, fx - 2, fy - 2, petalMid, 4, 4);
      px(ctx, fx - 1, fy - 2, petalLit, 2, 2);
      px(ctx, fx, fy, center, 2, 2);
    }
  });
}

/**
 * Registers bespoke native 64px overrides onto the scenery prop map so every town & wilderness
 * landmark matches our grand 64px buildings, 96x96 NPCs, and 64x64 floor tiles cohesively!
 */
export function registerNative64Props(props: Map<PropKind, HTMLCanvasElement>): void {
  // 1. GROUNDED HERALDIC BANNER STANDARD (fixes floating red shields in Valenhold!)
  props.set(
    'shield_banner',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        // Solid carved stone pedestal base anchored flush at y = 59
        drawStonePlinth(ctx, 32, 60, 26, 9);
        drawStonePlinth(ctx, 32, 52, 16, 6);
        // Wrought-iron banner standard pole + gilded spear finial & crossbar
        px(ctx, 30, 8, '#475569', 4, 40);
        px(ctx, 31, 8, '#cbd5e1', 1, 38);
        px(ctx, 29, 3, '#eab308', 6, 6);
        px(ctx, 31, 1, '#fef08a', 2, 5);
        px(ctx, 16, 12, '#eab308', 32, 4);
        px(ctx, 17, 12, '#fef08a', 30, 1);
        // Draped royal crimson heraldic banner with cloth folds & gold cross emblem!
        px(ctx, 19, 16, '#991b1b', 26, 28);
        px(ctx, 21, 16, '#dc2626', 14, 27);
        px(ctx, 23, 16, '#ef4444', 5, 24);
        px(ctx, 38, 16, '#7f1d1d', 7, 27);
        // Swallow-tail tapered pennant bottom & gold fringe
        px(ctx, 22, 44, '#991b1b', 20, 4);
        px(ctx, 26, 48, '#7f1d1d', 12, 3);
        px(ctx, 20, 42, '#eab308', 24, 2);
        // Gold heraldic cross crest
        px(ctx, 30, 21, '#facc15', 4, 16);
        px(ctx, 24, 26, '#facc15', 16, 4);
        px(ctx, 31, 22, '#fef9c3', 2, 13);
      }),
      O
    )
  );

  // 2. ORNATE VALENHOLD WROUGHT-IRON STREET LAMP (64x104 -> 1.0 x 1.625 tiles)
  props.set(
    'street_lamp',
    applyPixelOutline(
      makeCanvas(64, 104, (ctx) => {
        // Carved limestone base plinth + scrolled iron pedestal
        drawStonePlinth(ctx, 32, 100, 26, 11);
        drawStonePlinth(ctx, 32, 90, 18, 8);
        // Fluted dark iron post with brass collar rings
        px(ctx, 29, 32, '#272a33', 6, 52);
        px(ctx, 30, 32, '#5c6475', 2, 50);
        px(ctx, 26, 44, '#eab308', 12, 3);
        px(ctx, 27, 74, '#eab308', 10, 3);
        // Ornate top lamp crown + 4-pane glowing amber oil lantern!
        px(ctx, 22, 12, '#272a33', 20, 4);
        px(ctx, 26, 8, '#3b404d', 12, 5);
        px(ctx, 30, 4, '#eab308', 4, 5);
        px(ctx, 22, 16, '#272a33', 20, 18);
        px(ctx, 24, 17, '#f59e0b', 16, 15);
        px(ctx, 26, 19, '#fef08a', 12, 11);
        px(ctx, 28, 20, '#ffffff', 6, 6);
        // Lantern mullions & lower cup
        px(ctx, 31, 16, '#272a33', 2, 18);
        px(ctx, 21, 33, '#3b404d', 22, 4);
      }),
      O
    )
  );

  // 3. RICHLY STOCKED MEDIEVAL MARKET STALL (108x92 -> 1.69 x 1.44 tiles)
  props.set(
    'market_stall',
    applyPixelOutline(
      makeCanvas(108, 92, (ctx) => {
        // Timber corner posts & lower paneled oak counter
        px(ctx, 12, 34, '#6b3e1f', 8, 52);
        px(ctx, 13, 34, '#9c6236', 2, 50);
        px(ctx, 88, 34, '#6b3e1f', 8, 52);
        px(ctx, 89, 34, '#9c6236', 2, 50);
        // Counter front wood panels & sunlit oak tabletop
        px(ctx, 12, 54, '#593319', 84, 32);
        px(ctx, 15, 57, '#7d4a26', 78, 26);
        for (let sx = 24; sx < 90; sx += 12) {
          px(ctx, sx, 57, '#4a2811', 2, 26);
          px(ctx, sx + 2, 57, '#9e6438', 2, 24);
        }
        px(ctx, 8, 50, '#8f5930', 92, 7);
        px(ctx, 9, 51, '#bd804d', 90, 2);

        // Overflowing merchant goods on counter (wicker baskets of apples, golden loaves, potions!)
        // Basket 1: Shiny red Valenhold apples
        px(ctx, 18, 42, '#a16207', 22, 9);
        px(ctx, 19, 43, '#ca8a04', 20, 4);
        for (const [ax, ay] of [[22, 40], [28, 39], [34, 40], [25, 42], [31, 42]]) {
          fillPixelEllipse(ctx, ax, ay, 3, 3, '#dc2626');
          px(ctx, ax - 1, ay - 1, '#fca5a5', 1, 1);
        }
        // Basket 2: Golden artisan loaves & herbs
        px(ctx, 44, 42, '#925420', 22, 9);
        fillPixelEllipse(ctx, 51, 40, 6, 4, '#d97706');
        px(ctx, 49, 38, '#fde68a', 5, 2);
        fillPixelEllipse(ctx, 60, 41, 5, 4, '#eab308');
        // Display 3: Glowing ruby & sapphire potion flasks!
        px(ctx, 72, 42, '#2563eb', 6, 8);
        px(ctx, 73, 39, '#93c5fd', 4, 4);
        px(ctx, 80, 41, '#dc2626', 6, 9);
        px(ctx, 81, 38, '#fca5a5', 4, 4);
        px(ctx, 88, 43, '#16a34a', 5, 7);

        // Striped scalloped merchant canvas awning canopy!
        const sw = 12;
        for (let r = 0; r < 26; r++) {
          const lx = 10 - Math.round((r / 25) * 6);
          const rw = 88 + Math.round((r / 25) * 12);
          for (let sx = 0; sx < rw; sx += sw) {
            const w = Math.min(sw, rw - sx);
            const col = Math.floor(sx / sw) % 2 === 0 ? '#d97706' : '#fef3c7';
            px(ctx, lx + sx, 10 + r, col, w, 1);
            if (r < 5) px(ctx, lx + sx, 10 + r, 'rgba(255,255,255,0.22)', w, 1);
            if (r > 21) px(ctx, lx + sx, 10 + r, 'rgba(0,0,0,0.18)', w, 1);
          }
        }
        // Scalloped bottom valence tabs
        for (let sx = 6; sx < 96; sx += 12) {
          const col = Math.floor((sx - 6) / 12) % 2 === 0 ? '#b45309' : '#f5ebd1';
          px(ctx, sx + 1, 36, col, 10, 4);
        }
      }),
      O
    )
  );

  // 4. CARVED LIMESTONE FLOWER PLANTER (72x64)
  props.set(
    'flower_planter',
    applyPixelOutline(
      makeCanvas(72, 64, (ctx) => {
        drawStonePlinth(ctx, 36, 60, 56, 22);
        px(ctx, 11, 41, '#d9d2c4', 50, 4);
        px(ctx, 14, 45, '#9e9688', 44, 10);
        // Lush overflowing greenery & multi-color Valenhold blooms!
        fillPixelEllipse(ctx, 36, 35, 25, 11, '#264d1d');
        fillPixelEllipse(ctx, 36, 32, 23, 10, '#3f7a2c');
        fillPixelEllipse(ctx, 32, 29, 16, 7, '#64a842');
        const blooms: Array<[number, number, string]> = [
          [20, 30, '#ef4444'], [28, 25, '#facc15'], [38, 24, '#f472b6'],
          [48, 28, '#38bdf8'], [34, 33, '#fef08a'], [44, 34, '#ef4444'], [24, 35, '#fb923c']
        ];
        for (const [bx, by, col] of blooms) {
          fillPixelEllipse(ctx, bx, by, 4, 3, col);
          px(ctx, bx - 1, by - 1, '#ffffff', 2, 1);
        }
      }),
      O
    )
  );

  // 5. ORNATE VALENHOLD PARK BENCH (84x64)
  props.set(
    'town_bench',
    applyPixelOutline(
      makeCanvas(84, 64, (ctx) => {
        // Wrought-iron bench side frames & feet
        px(ctx, 12, 26, '#2e333d', 6, 33);
        px(ctx, 66, 26, '#2e333d', 6, 33);
        px(ctx, 10, 55, '#474f5e', 10, 4);
        px(ctx, 64, 55, '#474f5e', 10, 4);
        // Curved sunlit oak backrest planks
        px(ctx, 10, 22, '#7d4a24', 64, 8);
        px(ctx, 11, 23, '#b57441', 62, 2);
        px(ctx, 10, 32, '#6b3d1c', 64, 7);
        px(ctx, 11, 33, '#9e6234', 62, 2);
        // Oak seat slats with brass bolts
        px(ctx, 8, 42, '#8a5329', 68, 9);
        px(ctx, 9, 43, '#c4834d', 66, 3);
        px(ctx, 9, 49, '#4f2c12', 66, 2);
        px(ctx, 14, 44, '#eab308', 2, 2);
        px(ctx, 68, 44, '#eab308', 2, 2);
      }),
      O
    )
  );

  // 6. COOPERED OAK BARREL CLUSTER (68x64)
  props.set(
    'barrel_cluster',
    applyPixelOutline(
      makeCanvas(68, 64, (ctx) => {
        const drawBarrel = (bx: number, by: number, bw: number, bh: number) => {
          px(ctx, bx + 2, by, '#7a4823', bw - 4, bh);
          px(ctx, bx, by + 4, '#7a4823', bw, bh - 8);
          px(ctx, bx + 3, by + 2, '#ad6e3d', Math.round(bw * 0.4), bh - 5);
          px(ctx, bx + bw - 6, by + 3, '#4f2c13', 4, bh - 6);
          // Barrel lid & iron hoops
          fillPixelEllipse(ctx, bx + bw / 2, by + 4, bw / 2 - 2, 4, '#9c6133');
          fillPixelEllipse(ctx, bx + bw / 2, by + 4, bw / 2 - 4, 2, '#c2834f');
          px(ctx, bx, by + Math.round(bh * 0.28), '#3b424f', bw, 4);
          px(ctx, bx + 2, by + Math.round(bh * 0.28), '#7a869c', 8, 2);
          px(ctx, bx, by + Math.round(bh * 0.72), '#3b424f', bw, 4);
          px(ctx, bx + 2, by + Math.round(bh * 0.72), '#7a869c', 8, 2);
        };
        drawBarrel(28, 12, 28, 42);
        drawBarrel(10, 22, 28, 38);
      }),
      O
    )
  );

  // 7. TIMBER FENCE (fence_h & fence_post — 64x64 native!)
  props.set(
    'fence_h',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 2, 28, '#7a4a24', 60, 7);
        px(ctx, 2, 29, '#b07241', 60, 2);
        px(ctx, 2, 42, '#693e1d', 60, 7);
        px(ctx, 2, 43, '#9c6236', 60, 2);
        for (const px0 of [8, 28, 48]) {
          px(ctx, px0, 18, '#6b3e1d', 10, 42);
          px(ctx, px0 + 1, 19, '#a66b3c', 3, 39);
          px(ctx, px0 + 7, 19, '#452610', 2, 39);
          px(ctx, px0 - 1, 15, '#8f582e', 12, 4);
          px(ctx, px0, 15, '#c78852', 10, 2);
        }
      }),
      O
    )
  );
  props.set(
    'fence_post',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 26, 18, '#6b3e1d', 12, 42);
        px(ctx, 27, 19, '#a66b3c', 4, 39);
        px(ctx, 35, 19, '#452610', 2, 39);
        px(ctx, 24, 14, '#8f582e', 16, 5);
        px(ctx, 25, 14, '#c78852', 14, 2);
      }),
      O
    )
  );

  // 8. TREASURE COIN CHEST (64x64)
  props.set(
    'coin_chest',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 10, 24, '#6b3b1b', 44, 34);
        px(ctx, 12, 26, '#96562a', 40, 12);
        px(ctx, 12, 40, '#7a441f', 40, 16);
        // Iron & gold bands + sparkling clasp
        px(ctx, 10, 36, '#d97706', 44, 5);
        px(ctx, 16, 24, '#eab308', 6, 34);
        px(ctx, 42, 24, '#eab308', 6, 34);
        px(ctx, 27, 34, '#facc15', 10, 10);
        px(ctx, 29, 36, '#fef9c3', 6, 4);
        // Gleaming gold coins piled along lid
        fillPixelEllipse(ctx, 32, 24, 16, 5, '#eab308');
        px(ctx, 24, 21, '#fef08a', 14, 3);
      }),
      O
    )
  );

  // 9. MERCHANT SUPPLY CRATES (64x64)
  props.set(
    'supply_crates',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        const drawCrate = (x: number, y: number, s: number) => {
          px(ctx, x, y, '#6b401e', s, s);
          px(ctx, x + 3, y + 3, '#9c6334', s - 6, s - 6);
          px(ctx, x + 3, y + 3, '#c4864f', s - 6, 2);
          for (let i = 0; i < s - 8; i++) {
            px(ctx, x + 4 + i, y + 4 + i, '#6b401e', 3, 2);
          }
        };
        drawCrate(8, 28, 30);
        drawCrate(32, 32, 26);
        drawCrate(18, 10, 24);
      }),
      O
    )
  );

  // 10. WEATHERED FIELD BOULDER & OAK STUMP (64x64)
  props.set(
    'rock',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        fillPixelEllipse(ctx, 32, 44, 23, 15, '#595550');
        fillPixelEllipse(ctx, 30, 39, 20, 13, '#7d7870');
        fillPixelEllipse(ctx, 26, 34, 13, 8, '#a6a096');
        fillPixelEllipse(ctx, 24, 31, 6, 3, '#cbc5ba');
        // Moss cap hugging left boulder shoulder
        fillPixelEllipse(ctx, 20, 33, 8, 4, '#457a2e');
        px(ctx, 16, 31, '#73b349', 7, 2);
      }),
      O
    )
  );
  props.set(
    'stump',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        // Flared roots & rough bark
        px(ctx, 14, 48, '#4a2d18', 36, 10);
        px(ctx, 18, 28, '#663e22', 28, 26);
        px(ctx, 20, 30, '#85532f', 8, 22);
        px(ctx, 38, 30, '#4a2d18', 6, 22);
        // Concentric pale cut-wood heartwood top!
        fillPixelEllipse(ctx, 32, 28, 15, 7, '#d9b584');
        fillPixelEllipse(ctx, 32, 28, 10, 4, '#b88d56');
        fillPixelEllipse(ctx, 32, 28, 5, 2, '#e8cba0');
        // Cute tiny red toadstool beside root
        px(ctx, 46, 51, '#f5ebd1', 4, 6);
        fillPixelEllipse(ctx, 48, 50, 5, 3, '#dc2626');
        px(ctx, 46, 49, '#ffffff', 2, 1);
      }),
      O
    )
  );

  // 11. CARVED WAYMARKER SIGNPOST (64x80)
  props.set(
    'waymarker',
    applyPixelOutline(
      makeCanvas(64, 80, (ctx) => {
        fillPixelEllipse(ctx, 32, 74, 12, 5, '#7c7468');
        px(ctx, 28, 18, '#6b3e1f', 8, 56);
        px(ctx, 29, 18, '#9e6236', 3, 54);
        // Pointed weathered timber directional planks
        px(ctx, 12, 24, '#8f582e', 38, 12);
        px(ctx, 50, 26, '#8f582e', 5, 8);
        px(ctx, 14, 25, '#bd804d', 34, 2);
        px(ctx, 14, 40, '#784722', 36, 11);
        px(ctx, 9, 42, '#784722', 5, 7);
        px(ctx, 16, 41, '#ab6e3c', 32, 2);
      }),
      O
    )
  );

  // 12. ANCIENT MOSSY RUIN ARCH (128x112) & RUIN PILLAR (64x92)
  props.set(
    'ruin_arch',
    applyPixelOutline(
      makeCanvas(128, 112, (ctx) => {
        drawStonePlinth(ctx, 26, 108, 30, 14);
        drawStonePlinth(ctx, 102, 108, 30, 14);
        px(ctx, 16, 26, '#7a756c', 20, 72);
        px(ctx, 18, 26, '#a8a296', 7, 70);
        px(ctx, 92, 26, '#7a756c', 20, 72);
        px(ctx, 94, 26, '#a8a296', 7, 70);
        // Carved weathered lintel arch
        px(ctx, 10, 14, '#857f76', 108, 20);
        px(ctx, 12, 15, '#bdb6a8', 104, 4);
        px(ctx, 12, 30, '#59544e', 104, 4);
        // Clinging ivy & moss
        fillPixelEllipse(ctx, 28, 18, 16, 7, '#3b7329');
        fillPixelEllipse(ctx, 96, 22, 14, 6, '#4c8c35');
        px(ctx, 20, 24, '#3b7329', 6, 22);
      }),
      O
    )
  );
  props.set(
    'ruin_pillar',
    applyPixelOutline(
      makeCanvas(64, 92, (ctx) => {
        drawStonePlinth(ctx, 32, 88, 34, 12);
        px(ctx, 21, 22, '#827c72', 22, 58);
        px(ctx, 23, 22, '#b5afa2', 7, 56);
        px(ctx, 37, 22, '#5e5952', 5, 56);
        px(ctx, 18, 14, '#968f84', 28, 10);
        fillPixelEllipse(ctx, 26, 15, 10, 5, '#468232');
      }),
      O
    )
  );

  // 13. HUNTER TENT (108x88) & FALLEN MOSSY LOG (96x64)
  props.set(
    'hunter_tent',
    applyPixelOutline(
      makeCanvas(108, 88, (ctx) => {
        // Canvas A-frame walls with warm sunlit pitch & shadowed entrance!
        for (let r = 0; r < 62; r++) {
          const hw = Math.round(8 + (r / 61) * 42);
          px(ctx, 54 - hw, 18 + r, '#c2ad88', hw * 2, 1);
          px(ctx, 54 - hw, 18 + r, '#e6d7b8', Math.round(hw * 0.8), 1);
          px(ctx, 54 + Math.round(hw * 0.2), 18 + r, '#8f7b5b', Math.round(hw * 0.8), 1);
        }
        // Dark cozy tent doorway flap with warm lantern glint
        for (let r = 0; r < 34; r++) {
          const hw = Math.round(3 + (r / 33) * 14);
          px(ctx, 54 - hw, 46 + r, '#24170f', hw * 2, 1);
        }
        fillPixelEllipse(ctx, 54, 68, 7, 5, '#f59e0b');
        px(ctx, 52, 66, '#fef08a', 4, 3);
        px(ctx, 52, 10, '#6b3e1f', 4, 12);
      }),
      O
    )
  );
  props.set(
    'fallen_log',
    applyPixelOutline(
      makeCanvas(96, 64, (ctx) => {
        px(ctx, 10, 28, '#663d20', 76, 22);
        px(ctx, 12, 30, '#8f5a32', 72, 6);
        px(ctx, 12, 44, '#422511', 72, 6);
        fillPixelEllipse(ctx, 12, 39, 7, 11, '#c9a16d');
        fillPixelEllipse(ctx, 12, 39, 4, 6, '#8c6236');
        fillPixelEllipse(ctx, 44, 28, 16, 6, '#468232');
        fillPixelEllipse(ctx, 64, 30, 12, 5, '#62a642');
      }),
      O
    )
  );

  // 14. FORGE & COURTYARD STORYTELLING PROPS (64x64 native!)
  props.set(
    'quench_trough',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 10, 26, '#6b3e1f', 44, 30);
        px(ctx, 12, 28, '#965d32', 40, 24);
        px(ctx, 10, 34, '#3b424f', 44, 4);
        px(ctx, 10, 48, '#3b424f', 44, 4);
        px(ctx, 14, 22, '#2563eb', 36, 10);
        px(ctx, 16, 24, '#7dd3fc', 24, 4);
      }),
      O
    )
  );
  props.set(
    'grindstone',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 14, 36, '#6b3e1f', 36, 22);
        px(ctx, 18, 40, '#4a2811', 28, 14);
        fillPixelEllipse(ctx, 32, 30, 14, 14, '#9ca3af');
        fillPixelEllipse(ctx, 30, 28, 11, 11, '#cbd5e1');
        fillPixelEllipse(ctx, 32, 30, 4, 4, '#475569');
      }),
      O
    )
  );
  props.set(
    'coal_bin',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 10, 30, '#593319', 44, 28);
        px(ctx, 12, 32, '#7d4a26', 40, 24);
        fillPixelEllipse(ctx, 32, 28, 20, 9, '#1f2329');
        fillPixelEllipse(ctx, 26, 25, 8, 5, '#373e47');
        px(ctx, 34, 26, '#f97316', 4, 3);
        px(ctx, 22, 28, '#ea580c', 3, 2);
      }),
      O
    )
  );
  props.set(
    'ingot_stack',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 10, 44, '#6b3e1f', 44, 14);
        // Stacked glowing bronze & steel forged bars
        for (const [ix, iy, col, hi] of [
          [14, 36, '#d97706', '#fde047'],
          [32, 36, '#d97706', '#fde047'],
          [22, 26, '#94a3b8', '#ffffff'],
          [36, 28, '#94a3b8', '#ffffff']
        ] as Array<[number, number, string, string]>) {
          px(ctx, ix, iy, col, 16, 9);
          px(ctx, ix + 1, iy + 1, hi, 14, 3);
        }
      }),
      O
    )
  );
  props.set(
    'archery_target',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 18, 42, '#6b3e1f', 6, 18);
        px(ctx, 40, 42, '#6b3e1f', 6, 18);
        fillPixelEllipse(ctx, 32, 30, 18, 18, '#d9a74a');
        fillPixelEllipse(ctx, 32, 30, 15, 15, '#fef9c3');
        fillPixelEllipse(ctx, 32, 30, 10, 10, '#dc2626');
        fillPixelEllipse(ctx, 32, 30, 5, 5, '#facc15');
      }),
      O
    )
  );

  // 15. PAINTERLY 64x64 WILDFLOWERS & FERNS
  props.set('flowers_red', makeFlowerPatch64('#a83244', '#dc2626', '#fca5a5', '#fef08a'));
  props.set('flowers_gold', makeFlowerPatch64('#b45309', '#f59e0b', '#fef08a', '#ffffff'));
  props.set('flowers_blue', makeFlowerPatch64('#1d4ed8', '#3b82f6', '#bae6fd', '#fef08a'));
  props.set(
    'fern',
    makeCanvas(64, 64, (ctx) => {
      fillPixelEllipse(ctx, 32, 38, 16, 8, '#264d1d');
      for (const [dx, dy] of [[-12, -8], [-6, -12], [2, -13], [10, -9], [14, -2], [-14, 0]]) {
        px(ctx, 32 + dx, 36 + dy, '#457a2e', 6, 4);
        px(ctx, 33 + dx, 35 + dy, '#73b349', 4, 2);
      }
    })
  );
}
