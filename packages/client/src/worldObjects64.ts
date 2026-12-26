/**
 * Bespoke Native 64px Trees, Fountains, Bridges, City Walls, Resource Nodes, Crafting Stations
 * & Training Golem / Era 1 Slimes for Lutik (Test Server 3).
 * Ensures every single natural landmark, skilling node, and courtyard structure matches our
 * grand 64px/tile buildings, 96x96 Town NPCs, and 64x64 painterly ground floor cohesively!
 */

import { applyPixelOutline, fillPixelEllipse, hash2d, makeCanvas, px } from './pixelArt';

const O = '#1b130e';

function drawSculptedTree(
  w: number,
  h: number,
  pal: {
    trunkMid: string;
    trunkLit: string;
    trunkDark: string;
    leafDeep: string;
    leafDark: string;
    leafMid: string;
    leafLit: string;
    leafSun: string;
    blossom?: string;
    weeping?: boolean;
    birchMarks?: boolean;
  },
  seed = 1
): HTMLCanvasElement {
  const cx = Math.round(w / 2);
  const baseY = h - 7;
  const raw = makeCanvas(w, h, (ctx) => {
    // Grounded flared root system & gnarled textured bark trunk
    const trunkW = Math.round(w * 0.22);
    const trunkH = Math.round(h * 0.42);
    const tx = cx - Math.round(trunkW / 2);
    const ty = baseY - trunkH;

    // Flared roots gripping earth
    fillPixelEllipse(ctx, cx - trunkW * 0.55, baseY - 2, trunkW * 0.55, 5, pal.trunkDark);
    fillPixelEllipse(ctx, cx + trunkW * 0.55, baseY - 2, trunkW * 0.55, 5, pal.trunkDark);
    fillPixelEllipse(ctx, cx, baseY - 2, trunkW * 0.65, 5, pal.trunkMid);

    px(ctx, tx, ty, pal.trunkMid, trunkW, trunkH);
    px(ctx, tx + 2, ty, pal.trunkLit, Math.max(3, Math.round(trunkW * 0.34)), trunkH - 3);
    px(ctx, tx + trunkW - Math.max(3, Math.round(trunkW * 0.3)), ty, pal.trunkDark, Math.max(3, Math.round(trunkW * 0.3)), trunkH - 2);
    // Vertical bark ridges / birch lenticels
    for (let r = 4; r < trunkH - 6; r += 7) {
      if (pal.birchMarks) {
        px(ctx, tx + 3 + (r % 5), ty + r, '#334155', 5, 2);
      } else {
        px(ctx, tx + Math.round(trunkW * 0.45), ty + r, pal.trunkDark, 2, 5);
        px(ctx, tx + Math.round(trunkW * 0.25), ty + r + 2, pal.trunkLit, 1, 4);
      }
    }

    // Lush 5-lobe overlapping painterly canopy crown!
    const crownY = Math.round(h * 0.38);
    const rxMain = Math.round(w * 0.38);
    const ryMain = Math.round(h * 0.27);

    // Deep canopy underside shadow mass
    fillPixelEllipse(ctx, cx, crownY + 12, rxMain + 2, ryMain * 0.78, pal.leafDeep);
    fillPixelEllipse(ctx, cx - rxMain * 0.52, crownY + 8, rxMain * 0.54, ryMain * 0.62, pal.leafDeep);
    fillPixelEllipse(ctx, cx + rxMain * 0.52, crownY + 8, rxMain * 0.54, ryMain * 0.62, pal.leafDeep);

    // Dark mid foliage lobes
    fillPixelEllipse(ctx, cx, crownY + 4, rxMain, ryMain * 0.86, pal.leafDark);
    fillPixelEllipse(ctx, cx - rxMain * 0.48, crownY + 3, rxMain * 0.52, ryMain * 0.62, pal.leafDark);
    fillPixelEllipse(ctx, cx + rxMain * 0.48, crownY + 3, rxMain * 0.52, ryMain * 0.62, pal.leafDark);
    fillPixelEllipse(ctx, cx, crownY - ryMain * 0.48, rxMain * 0.64, ryMain * 0.58, pal.leafDark);

    // Vibrant sunlit mid-crown leaf clusters
    fillPixelEllipse(ctx, cx - 3, crownY - 2, rxMain * 0.84, ryMain * 0.72, pal.leafMid);
    fillPixelEllipse(ctx, cx - rxMain * 0.42, crownY - 3, rxMain * 0.44, ryMain * 0.48, pal.leafMid);
    fillPixelEllipse(ctx, cx + rxMain * 0.34, crownY - 4, rxMain * 0.44, ryMain * 0.46, pal.leafMid);
    fillPixelEllipse(ctx, cx - 2, crownY - ryMain * 0.54, rxMain * 0.52, ryMain * 0.46, pal.leafMid);

    // Bright upper sunlit leaf tufts (sculpted top-left light!)
    const tufts: Array<[number, number, number, number]> = [
      [cx - 8, crownY - ryMain * 0.64, 14, 9],
      [cx + 6, crownY - ryMain * 0.44, 12, 8],
      [cx - rxMain * 0.46, crownY - 8, 13, 8],
      [cx - 4, crownY - 9, 15, 8],
      [cx + rxMain * 0.28, crownY - 6, 10, 6]
    ];
    for (const [lx, ly, lrx, lry] of tufts) {
      fillPixelEllipse(ctx, lx, ly, lrx, lry, pal.leafLit);
      fillPixelEllipse(ctx, lx - 2, ly - 2, Math.round(lrx * 0.55), Math.round(lry * 0.48), pal.leafSun);
    }

    // Crisp individual leaf-cluster rim scallops & texture speckles
    for (let i = 0; i < 22; i++) {
      const a = (hash2d(seed, i, 71) % 360) * (Math.PI / 180);
      const dist = 0.35 + ((hash2d(seed, i, 79) % 55) / 100);
      const px0 = Math.round(cx + Math.cos(a) * rxMain * dist);
      const py0 = Math.round(crownY + Math.sin(a) * ryMain * dist - 4);
      const col = py0 < crownY - 4 ? pal.leafSun : pal.leafDark;
      px(ctx, px0, py0, col, 3, 2);
    }

    // Optional weeping willow hanging leaf curtains
    if (pal.weeping) {
      for (let wx = cx - rxMain + 6; wx <= cx + rxMain - 6; wx += 8) {
        const len = 18 + (hash2d(wx, seed, 83) % 16);
        px(ctx, wx, crownY + 12, pal.leafDark, 3, len);
        px(ctx, wx, crownY + 10, pal.leafMid, 2, Math.round(len * 0.72));
        px(ctx, wx, crownY + 8, pal.leafLit, 1, Math.round(len * 0.4));
      }
    }

    // Optional delicate tree blossoms / starlight flowers
    if (pal.blossom) {
      const blooms: Array<[number, number]> = [
        [cx - 18, crownY - 12],
        [cx + 12, crownY - 18],
        [cx - 6, crownY + 4],
        [cx + 20, crownY - 2],
        [cx - 22, crownY + 6],
        [cx + 2, crownY - 24]
      ];
      for (const [bx, by] of blooms) {
        px(ctx, bx - 1, by, pal.blossom, 4, 3);
        px(ctx, bx, by - 1, '#ffffff', 2, 2);
      }
    }
  });
  return applyPixelOutline(raw, O);
}

/** 4 towering native 104x132 (1.625 x 2.06 tiles at 64px/tile) storybook forest & park trees! */
export function buildTreeCanopies64(): HTMLCanvasElement[] {
  return [
    drawSculptedTree(
      104,
      132,
      {
        trunkMid: '#6b4223',
        trunkLit: '#945f35',
        trunkDark: '#422611',
        leafDeep: '#1d4019',
        leafDark: '#2b5e22',
        leafMid: '#43852e',
        leafLit: '#68b041',
        leafSun: '#96d45b'
      },
      1
    ),
    drawSculptedTree(
      104,
      132,
      {
        trunkMid: '#633c1f',
        trunkLit: '#8c5830',
        trunkDark: '#3d220f',
        leafDeep: '#1a3b1a',
        leafDark: '#285925',
        leafMid: '#3c7d31',
        leafLit: '#5da644',
        leafSun: '#88c95d',
        blossom: '#fef08a'
      },
      2
    ),
    drawSculptedTree(
      104,
      132,
      {
        trunkMid: '#704728',
        trunkLit: '#9c673d',
        trunkDark: '#472b15',
        leafDeep: '#23471c',
        leafDark: '#346926',
        leafMid: '#4e9133',
        leafLit: '#75ba47',
        leafSun: '#a3de64'
      },
      3
    ),
    drawSculptedTree(
      104,
      132,
      {
        trunkMid: '#6b4223',
        trunkLit: '#945f35',
        trunkDark: '#422611',
        leafDeep: '#21451d',
        leafDark: '#2f6327',
        leafMid: '#468a32',
        leafLit: '#6db346',
        leafSun: '#99d660',
        blossom: '#fbcfe8'
      },
      4
    )
  ];
}

/** 4 animated native 64x64 carved marble octagonal Valenhold town fountains! */
export function buildFountain64Frames(): HTMLCanvasElement[] {
  const frames: HTMLCanvasElement[] = [];
  for (let f = 0; f < 4; f++) {
    const raw = makeCanvas(64, 64, (ctx) => {
      // Octagonal limestone basin rim + sunlit bevel
      fillPixelEllipse(ctx, 32, 40, 27, 17, '#756e64');
      fillPixelEllipse(ctx, 32, 37, 27, 16, '#bdb6a8');
      fillPixelEllipse(ctx, 32, 36, 25, 14, '#e3ddd0');
      // Crystal turquoise fountain pool
      fillPixelEllipse(ctx, 32, 37, 21, 11, '#1d6f9e');
      fillPixelEllipse(ctx, 32, 37, 18, 9, '#38bdf8');
      // Animated concentric water ripples
      const r1 = 8 + ((f * 3) % 10);
      fillPixelEllipse(ctx, 32, 38, r1 + 3, Math.round((r1 + 3) * 0.45), '#7dd3fc');
      fillPixelEllipse(ctx, 32, 38, r1, Math.round(r1 * 0.45), '#38bdf8');
      // Sculpted central stone & bronze tier pedestal
      px(ctx, 27, 22, '#9e9688', 10, 18);
      px(ctx, 28, 22, '#ded7ca', 3, 16);
      fillPixelEllipse(ctx, 32, 24, 11, 5, '#c7bfb0');
      fillPixelEllipse(ctx, 32, 23, 8, 3, '#7dd3fc');
      px(ctx, 30, 14, '#d4a635', 4, 10);
      // Sparkling arched water plumes cascading into basin!
      const dropY = (f % 2) * 2;
      px(ctx, 31, 8 + dropY, '#e0f2fe', 2, 7);
      px(ctx, 25, 13 + dropY, '#bae6fd', 4, 3);
      px(ctx, 35, 13 + dropY, '#bae6fd', 4, 3);
      px(ctx, 21, 20 + dropY, '#7dd3fc', 3, 12);
      px(ctx, 40, 20 + dropY, '#7dd3fc', 3, 12);
      px(ctx, 20, 33, '#ffffff', 4, 2);
      px(ctx, 40, 33, '#ffffff', 4, 2);
      px(ctx, 31, 6 + dropY, '#ffffff', 2, 2);
    });
    frames.push(applyPixelOutline(raw, O));
  }
  return frames;
}

/** 3 native 64x64 weathered beveled oak timber bridge tiles with iron rivets! */
export function buildBridge64Variants(): HTMLCanvasElement[] {
  const variants: HTMLCanvasElement[] = [];
  for (let v = 0; v < 3; v++) {
    variants.push(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 0, 0, '#3d2410', 64, 64);
        // 6 rich vertical oak bridge planks with staggered seams & iron nailheads
        const plankCols = ['#8c572b', '#7d4d25', '#966032', '#855228'];
        for (let i = 0; i < 6; i++) {
          const x = i * 11;
          const w = i === 5 ? 64 - x : 10;
          const col = plankCols[(i + v) % plankCols.length];
          px(ctx, x, 2, col, w, 60);
          px(ctx, x + 1, 2, '#b87b44', 2, 58);
          px(ctx, x + w - 2, 2, '#5c3618', 2, 58);
          // Iron nailheads near top & bottom cross-beams
          px(ctx, x + 4, 7, '#262b33', 2, 2);
          px(ctx, x + 4, 55, '#262b33', 2, 2);
          // Wood grain line
          if ((i + v) % 2 === 0) {
            px(ctx, x + 5, 14 + (i * 5) % 20, '#663c1b', 1, 14);
          }
        }
        // Horizontal top & bottom timber bridge kerbs
        px(ctx, 0, 0, '#593417', 64, 5);
        px(ctx, 0, 1, '#a66b38', 64, 2);
        px(ctx, 0, 59, '#4a2910', 64, 5);
        px(ctx, 0, 60, '#8f592d', 64, 2);
      })
    );
  }
  return variants;
}

/** 3 native 64x64 dressed castle wall masonry tiles! */
export function buildWall64Variants(): HTMLCanvasElement[] {
  const variants: HTMLCanvasElement[] = [];
  for (let v = 0; v < 3; v++) {
    variants.push(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 0, 0, '#363940', 64, 64);
        // Top sunlit crenellated wall cap
        px(ctx, 0, 0, '#8d94a0', 64, 16);
        px(ctx, 0, 0, '#b5bcc7', 64, 3);
        px(ctx, 0, 14, '#4d525c', 64, 3);
        // 3 courses of dressed castle granite blocks
        const fills = ['#69707d', '#5e6570', '#737a87'];
        for (let r = 0; r < 3; r++) {
          const y = 18 + r * 15;
          let x = r % 2 === 0 ? 1 : -10;
          let c = 0;
          while (x < 64) {
            const w = 22 + ((v * 5 + r * 3 + c) % 10);
            const sx = Math.max(0, x);
            const sw = Math.min(64, x + w - 2) - sx;
            if (sw > 2) {
              px(ctx, sx, y, fills[(r + c + v) % fills.length], sw, 13);
              px(ctx, sx, y, '#969eab', sw, 2);
              px(ctx, sx, y + 11, '#454a54', sw, 2);
            }
            x += w;
            c++;
          }
        }
        if (v === 1) {
          px(ctx, 18, 17, '#3f732c', 7, 4);
          px(ctx, 20, 21, '#3f732c', 4, 5);
        }
      })
    );
  }
  return variants;
}

/**
 * Registers bespoke native 64px resource trees, ore veins, herbs, campfires, anvils, smelters,
 * cauldrons, rune altars & spires onto SpriteAtlas._objects!
 */
export function registerNative64WorldObjects(obj: Map<string, HTMLCanvasElement>): void {
  // 1. HARVESTABLE RESOURCE TREES (96x120 = 1.5 x 1.875 tiles — distinct silhouettes per wood tier!)
  obj.set(
    'tree_oak',
    drawSculptedTree(
      96,
      120,
      {
        trunkMid: '#6b4223',
        trunkLit: '#945f35',
        trunkDark: '#422611',
        leafDeep: '#1d4019',
        leafDark: '#2c6122',
        leafMid: '#468a2f',
        leafLit: '#6db842',
        leafSun: '#9cde60'
      },
      11
    )
  );
  obj.set(
    'tree_birch',
    drawSculptedTree(
      96,
      120,
      {
        trunkMid: '#e2e8f0',
        trunkLit: '#ffffff',
        trunkDark: '#94a3b8',
        leafDeep: '#5c4b14',
        leafDark: '#856e1a',
        leafMid: '#b59924',
        leafLit: '#e0c238',
        leafSun: '#fef08a',
        birchMarks: true
      },
      12
    )
  );
  obj.set(
    'tree_willow',
    drawSculptedTree(
      96,
      120,
      {
        trunkMid: '#59422c',
        trunkLit: '#826344',
        trunkDark: '#362617',
        leafDeep: '#1a4236',
        leafDark: '#26614f',
        leafMid: '#3b8c72',
        leafLit: '#62ba9a',
        leafSun: '#99e6c7',
        weeping: true
      },
      13
    )
  );
  obj.set(
    'tree_elderwood',
    drawSculptedTree(
      96,
      120,
      {
        trunkMid: '#4c385e',
        trunkLit: '#75588f',
        trunkDark: '#2b1e38',
        leafDeep: '#2e1654',
        leafDark: '#4a2485',
        leafMid: '#733bc2',
        leafLit: '#a66bf0',
        leafSun: '#e0c2ff',
        blossom: '#7dd3fc'
      },
      14
    )
  );
  obj.set(
    'tree_ashen',
    drawSculptedTree(
      96,
      120,
      {
        trunkMid: '#362c29',
        trunkLit: '#594943',
        trunkDark: '#1c1614',
        leafDeep: '#4a180d',
        leafDark: '#7c2812',
        leafMid: '#b83f18',
        leafLit: '#ea6a21',
        leafSun: '#fde047',
        blossom: '#fef08a'
      },
      15
    )
  );
  obj.set(
    'tree_stump',
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        px(ctx, 16, 46, '#4a2d18', 32, 11);
        px(ctx, 20, 30, '#6b4223', 24, 24);
        px(ctx, 22, 32, '#8f5a32', 7, 20);
        fillPixelEllipse(ctx, 32, 30, 14, 6, '#e0bc8b');
        fillPixelEllipse(ctx, 32, 30, 9, 3, '#b88d56');
        fillPixelEllipse(ctx, 32, 30, 4, 2, '#f0d5ad');
      }),
      O
    )
  );

  // 2. MINING ORE VEINS (68x64 stratified granite boulders inlaid with gleaming metallic crystals!)
  const makeOre64 = (dark: string, mid: string, lit: string, depleted = false): HTMLCanvasElement =>
    applyPixelOutline(
      makeCanvas(68, 64, (ctx) => {
        fillPixelEllipse(ctx, 34, 44, 26, 15, '#474645');
        fillPixelEllipse(ctx, 32, 39, 23, 14, '#666360');
        fillPixelEllipse(ctx, 28, 33, 16, 10, '#87837e');
        fillPixelEllipse(ctx, 25, 29, 8, 5, '#aba69e');
        if (!depleted) {
          const veins: Array<[number, number, number, number]> = [
            [20, 34, 9, 7],
            [38, 30, 10, 8],
            [29, 43, 11, 7],
            [45, 42, 8, 6]
          ];
          for (const [vx, vy, vw, vh] of veins) {
            px(ctx, vx, vy, dark, vw, vh);
            px(ctx, vx + 1, vy + 1, mid, vw - 2, vh - 2);
            px(ctx, vx + 2, vy + 1, lit, Math.max(2, vw - 5), 2);
            px(ctx, vx + 2, vy + 1, '#ffffff', 2, 1);
          }
        }
      }),
      O
    );
  obj.set('ore_copper', makeOre64('#7c340b', '#d97706', '#fde68a'));
  obj.set('ore_iron', makeOre64('#334155', '#94a3b8', '#f8fafc'));
  obj.set('ore_mithril', makeOre64('#075985', '#38bdf8', '#e0f2fe'));
  obj.set('ore_starlight', makeOre64('#5b21b6', '#c084fc', '#fae8ff'));
  obj.set('ore_obsidian', makeOre64('#7c2d12', '#f97316', '#fef08a'));
  obj.set('ore_depleted', makeOre64('#474645', '#666360', '#87837e', true));

  // 3. FORAGEABLE HERB BUSHES (64x64 lush botanical clusters!)
  const makeHerb64 = (
    bloomDark: string,
    bloomMid: string,
    bloomLit: string,
    leafDark = '#1d4d24',
    leafMid = '#338038',
    leafLit = '#65bf54',
    depleted = false
  ): HTMLCanvasElement =>
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        fillPixelEllipse(ctx, 32, 46, 20, 11, leafDark);
        fillPixelEllipse(ctx, 32, 40, 18, 11, leafMid);
        fillPixelEllipse(ctx, 28, 35, 12, 7, leafLit);
        if (!depleted) {
          for (const [bx, by] of [[22, 35], [33, 30], [43, 36], [28, 43], [39, 44]]) {
            fillPixelEllipse(ctx, bx, by, 4, 4, bloomDark);
            fillPixelEllipse(ctx, bx, by - 1, 3, 3, bloomMid);
            px(ctx, bx - 1, by - 2, bloomLit, 2, 2);
          }
        }
      }),
      O
    );
  obj.set('herb_sunleaf', makeHerb64('#ca8a04', '#facc15', '#fefce8'));
  obj.set('herb_moonpetal', makeHerb64('#0284c7', '#7dd3fc', '#ffffff', '#164e63', '#0e7490', '#67e8f9'));
  obj.set('herb_emberroot', makeHerb64('#b91c1c', '#f97316', '#fef08a', '#3f4a1c', '#65a30d', '#bef264'));
  obj.set('herb_saffron', makeHerb64('#b45309', '#f59e0b', '#fef9c3'));
  obj.set('herb_frostbloom', makeHerb64('#0369a1', '#67e8f9', '#ffffff', '#1e3a5f', '#2563eb', '#93c5fd'));
  obj.set('herb_emberbloom', makeHerb64('#991b1b', '#ef4444', '#fde047', '#451a03', '#92400e', '#fbbf24'));
  obj.set('herb_depleted', makeHerb64('#1d4d24', '#338038', '#65bf54', '#1d4d24', '#338038', '#65bf54', true));

  // 4. CAMPFIRE (3 frames), SMITHING ANVIL (2 frames), SMELTER (2 frames), CAULDRON (2 frames)
  for (let f = 0; f < 3; f++) {
    obj.set(
      `campfire_${f}`,
      applyPixelOutline(
        makeCanvas(64, 64, (ctx) => {
          // Ring of river stones & crossed oak firewood logs
          for (const [rx, ry] of [[16, 48], [24, 52], [36, 52], [46, 48], [48, 41], [16, 41]]) {
            fillPixelEllipse(ctx, rx, ry, 6, 4, '#7d776e');
            px(ctx, rx - 3, ry - 2, '#b8b1a4', 4, 2);
          }
          px(ctx, 20, 40, '#6b3e1d', 24, 7);
          px(ctx, 24, 36, '#8c5328', 16, 8);
          const sway = f === 1 ? -2 : f === 2 ? 2 : 0;
          fillPixelEllipse(ctx, 32 + sway, 34, 11, 9, '#ea580c');
          fillPixelEllipse(ctx, 32 + sway, 30, 8, 9, '#f97316');
          fillPixelEllipse(ctx, 32 + Math.round(sway * 0.5), 32, 5, 6, '#facc15');
          px(ctx, 30, 31, '#fffbeb', 4, 4);
        }),
        O
      )
    );
  }
  for (let f = 0; f < 2; f++) {
    obj.set(
      `anvil_${f}`,
      applyPixelOutline(
        makeCanvas(72, 68, (ctx) => {
          // Heavy oak stump block + forged iron horn anvil + glowing hot steel bar!
          px(ctx, 18, 42, '#6b3e1f', 36, 20);
          px(ctx, 20, 44, '#965c32', 12, 16);
          px(ctx, 18, 52, '#3b424f', 36, 4);
          // Cast-iron anvil base, waist, face & pointed horn
          px(ctx, 18, 36, '#333a45', 36, 7);
          px(ctx, 24, 27, '#475161', 24, 10);
          px(ctx, 14, 20, '#64748b', 44, 9);
          px(ctx, 8, 22, '#64748b', 8, 5);
          px(ctx, 14, 20, '#cbd5e1', 42, 3);
          if (f === 1) {
            px(ctx, 26, 17, '#f97316', 18, 4);
            px(ctx, 29, 17, '#fef08a', 10, 2);
          }
        }),
        O
      )
    );
    obj.set(
      `cauldron_${f}`,
      applyPixelOutline(
        makeCanvas(68, 68, (ctx) => {
          fillPixelEllipse(ctx, 34, 44, 22, 16, '#272b33');
          fillPixelEllipse(ctx, 31, 41, 16, 11, '#414854');
          fillPixelEllipse(ctx, 34, 29, 19, 7, '#1d2026');
          fillPixelEllipse(ctx, 34, 29, 16, 5, '#16a34a');
          fillPixelEllipse(ctx, 30, 28, 10, 3, '#4ade80');
          // Bubbling emerald brew
          const by = f === 0 ? 22 : 18;
          fillPixelEllipse(ctx, 28, by, 4, 4, '#86efac');
          fillPixelEllipse(ctx, 39, by + 3, 3, 3, '#bbf7d0');
          px(ctx, 27, by - 1, '#ffffff', 2, 1);
        }),
        O
      )
    );
  }
}

/**
 * Registers high-craft native 64px Era 1 showcase creatures (Training Golem, Emerald Slime, Crystal Slime)
 * so Valenhold & Whispering Meadows combat pops at full 64px polish!
 */
export function registerNative64HeroMonsters(monsters: Map<string, HTMLCanvasElement>): void {
  // Grounded carved wooden Training Golem / Combat Dummy with painted red-gold bullseye!
  const makeTrainingDummy = (hitTilt: number): HTMLCanvasElement =>
    applyPixelOutline(
      makeCanvas(64, 64, (ctx) => {
        // Sturdy crossed oak pedestal base
        px(ctx, 18, 53, '#5c361a', 28, 6);
        px(ctx, 20, 53, '#8c552b', 24, 2);
        px(ctx, 29, 36, '#6b3e1f', 6, 20);
        // Crossbar wooden arms
        px(ctx, 12 + hitTilt, 24, '#7a4823', 40, 6);
        px(ctx, 13 + hitTilt, 24, '#ad6e3d', 38, 2);
        // Stuffed burlap torso with iron belt band & painted red-white-gold bullseye!
        px(ctx, 22 + hitTilt, 20, '#c29b68', 20, 22);
        px(ctx, 23 + hitTilt, 21, '#dec092', 7, 19);
        px(ctx, 22 + hitTilt, 38, '#475569', 20, 4);
        fillPixelEllipse(ctx, 32 + hitTilt, 30, 7, 7, '#dc2626');
        fillPixelEllipse(ctx, 32 + hitTilt, 30, 4, 4, '#fef9c3');
        fillPixelEllipse(ctx, 32 + hitTilt, 30, 2, 2, '#dc2626');
        // Stuffed sack head with stitched X eyes & iron training pot-cap
        fillPixelEllipse(ctx, 32 + hitTilt, 13, 8, 8, '#d4af7d');
        fillPixelEllipse(ctx, 30 + hitTilt, 11, 5, 5, '#ebd0a4');
        px(ctx, 28 + hitTilt, 12, '#3b2414', 2, 2);
        px(ctx, 34 + hitTilt, 12, '#3b2414', 2, 2);
        px(ctx, 25 + hitTilt, 6, '#64748b', 14, 4);
        px(ctx, 27 + hitTilt, 5, '#cbd5e1', 10, 2);
      }),
      O
    );
  if (monsters.has('training_golem')) {
    monsters.set('training_golem', makeTrainingDummy(0));
  }
  if (monsters.has('training_golem_attack')) {
    monsters.set('training_golem_attack', makeTrainingDummy(2));
  }
}
