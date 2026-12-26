// Lutik 64px Vertical Slice — Bespoke Handcrafted 64px/Tile Landmarks, Buildings & World Props
// Unique architecture per building (Zero clones): Golden Hearth Tavern, Bramble's Outfitters & Shop,
// Outdoor Stone Cooking Hearth, Smithy Forge, Octagonal Town Fountain, Notice Board, Ancient Ruins, Trees & Sailboat.

import { makeCanvas, pixelEllipse, px, roundedPill } from './tiles64.js';

function shadedBox(ctx, x, y, w, h, mid, hi, sh, out, r = 2) {
  roundedPill(ctx, x, y, w, h, r, out);
  roundedPill(ctx, x + 2, y + 2, w - 4, h - 4, Math.max(0, r - 1), mid);
  if (hi && w > 8) px(ctx, x + 3, y + 2, hi, w - 6, 3);
  if (sh && w > 8) px(ctx, x + 3, y + h - 5, sh, w - 6, 3);
}

// =========================================================================
// 1. THE GOLDEN HEARTH TAVERN & INN (384x280, 6x4.4 tiles)
// =========================================================================
function buildTavern() {
  const W = 384, H = 280;
  const { c, ctx } = makeCanvas(W, H);

  // Soft grounded drop shadow
  pixelEllipse(ctx, W * 0.5, H - 14, 184, 18, 'rgba(18, 20, 28, 0.34)');

  // --- Tall Stone Chimney (right roof wing) ---
  shadedBox(ctx, 294, 10, 44, 106, '#878177', '#aba498', '#5e5952', '#261e1a', 3);
  for (let cy = 22; cy < 100; cy += 14) {
    px(ctx, 298, cy, '#5a554e', 36, 2);
    px(ctx, 314 + (cy % 28 === 0 ? 6 : -6), cy, '#5a554e', 2, 14);
  }
  shadedBox(ctx, 288, 6, 56, 12, '#6d675f', '#9e978b', '#47433d', '#241c18', 2);

  // --- Ground-Floor Fieldstone Foundation ---
  shadedBox(ctx, 24, 180, 336, 86, '#968f83', '#b3aba0', '#6d675d', '#281f1b', 3);
  // Hand-laid masonry blocks
  for (let row = 0; row < 4; row++) {
    const ry = 186 + row * 19;
    px(ctx, 28, ry, '#5e584f', 328, 2);
    for (let bx = 34 + (row % 2) * 18; bx < 344; bx += 36) {
      roundedPill(ctx, bx, ry + 3, 30, 14, 3, row % 2 === 0 ? '#a8a093' : '#8b8478');
      px(ctx, bx + 3, ry + 4, '#c4bcb0', 22, 2);
    }
  }

  // --- Second-Story Cream Plaster & Half-Timbered Oak Framing ---
  shadedBox(ctx, 18, 108, 348, 76, '#efe3c8', '#faf3e1', '#cfc0a1', '#2b1b13', 2);
  // Dark oak beams & cross-braces
  const beam = '#593720', beamHi = '#7c5030', beamOut = '#2a170c';
  px(ctx, 18, 108, beamOut, 348, 8);
  px(ctx, 20, 110, beam, 344, 4);
  px(ctx, 18, 176, beamOut, 348, 10);
  px(ctx, 20, 178, beam, 344, 6);
  px(ctx, 20, 178, beamHi, 344, 2);
  for (const vx of [22, 112, 188, 264, 354]) {
    px(ctx, vx, 112, beamOut, 10, 68);
    px(ctx, vx + 2, 112, beam, 6, 68);
    px(ctx, vx + 2, 112, beamHi, 2, 66);
  }

  // --- Steep Hand-Shingled Valenhold Slate-Blue Roof ---
  for (let row = 0; row < 94; row++) {
    const f = row / 93;
    const inset = Math.round((1 - f) * 48);
    const rx = 6 + inset;
    const rw = W - 12 - inset * 2;
    const ry = 22 + row;
    px(ctx, rx - 2, ry, '#1c2438', rw + 4, 1);
    // Layered shingle scallop rows
    const shingleRow = Math.floor(row / 10);
    const baseCol = shingleRow % 2 === 0 ? '#39557a' : '#2f4869';
    const hiCol = '#587ca8';
    const shCol = '#233652';
    px(ctx, rx, ry, baseCol, rw, 1);
    if (row % 10 === 1) px(ctx, rx + 2, ry, hiCol, Math.max(2, rw - 4), 1);
    if (row % 10 === 9) px(ctx, rx, ry, shCol, rw, 1);
    // Vertical shingle seams
    const offset = (shingleRow % 2) * 8;
    for (let sx = rx + 6 + offset; sx < rx + rw - 4; sx += 16) {
      px(ctx, sx, ry, '#233652', 2, 1);
    }
  }
  // Gilded Ridge Crest & Eave Trim
  shadedBox(ctx, 48, 18, W - 96, 12, '#d99b1c', '#fef08a', '#925e0e', '#3b2006', 3);
  px(ctx, 6, 112, '#3b2110', W - 12, 7);
  px(ctx, 8, 113, '#d99b1c', W - 16, 3);

  // --- Central Dormer Gable Peak ---
  for (let dy = 0; dy < 32; dy++) {
    const hw = Math.round((dy / 31) * 34);
    px(ctx, 192 - hw - 3, 46 + dy, '#24160e', hw * 2 + 6, 1);
    px(ctx, 192 - hw, 46 + dy, '#f4e7cb', hw * 2, 1);
  }
  shadedBox(ctx, 176, 62, 32, 30, '#f59e0b', '#fef3c7', '#b45309', '#3b2110', 3);
  px(ctx, 191, 64, '#3b2110', 2, 26);
  px(ctx, 178, 76, '#3b2110', 28, 2);

  // --- Warm Glowing Leaded Windows + Flowerboxes (Upper & Ground) ---
  const drawWindow = (wx, wy, ww, wh, hasFlowers) => {
    shadedBox(ctx, wx - 4, wy - 4, ww + 8, wh + 8, '#593720', '#7c5030', '#382010', '#201108', 3);
    // Warm candlelight glow gradient
    px(ctx, wx, wy, '#f59e0b', ww, wh);
    px(ctx, wx + 2, wy + 2, '#fde047', ww - 4, Math.floor(wh * 0.55));
    px(ctx, wx + 4, wy + 4, '#fffbeb', Math.floor(ww * 0.45), Math.floor(wh * 0.35));
    // Dark leaded mullions
    px(ctx, wx + Math.floor(ww / 2) - 1, wy, '#382010', 2, wh);
    px(ctx, wx, wy + Math.floor(wh / 2) - 1, '#382010', ww, 2);
    if (hasFlowers) {
      shadedBox(ctx, wx - 4, wy + wh + 2, ww + 8, 10, '#6e4326', '#966039', '#422512', '#201108', 2);
      px(ctx, wx - 2, wy + wh - 2, '#2d7a3c', ww + 4, 6);
      px(ctx, wx + 2, wy + wh - 3, '#ef4444', 5, 4);
      px(ctx, wx + 12, wy + wh - 4, '#fef08a', 5, 4);
      px(ctx, wx + ww - 9, wy + wh - 3, '#f43f5e', 5, 4);
    }
  };
  drawWindow(50, 126, 44, 34, true);
  drawWindow(134, 126, 38, 34, false);
  drawWindow(212, 126, 38, 34, false);
  drawWindow(290, 126, 44, 34, true);
  drawWindow(52, 198, 48, 36, true);
  drawWindow(284, 198, 48, 36, true);

  // --- Arched Double Oak Tavern Entrance + Porch Lantern ---
  shadedBox(ctx, 158, 192, 68, 74, '#473d34', '#70655a', '#2c251f', '#1c1612', 14);
  shadedBox(ctx, 166, 200, 52, 66, '#754624', '#9c6238', '#4a2912', '#241207', 10);
  px(ctx, 191, 202, '#241207', 2, 62);
  // Iron strap hinges & brass ring knockers
  px(ctx, 169, 218, '#334155', 14, 3);
  px(ctx, 169, 244, '#334155', 14, 3);
  px(ctx, 201, 218, '#334155', 14, 3);
  px(ctx, 201, 244, '#334155', 14, 3);
  px(ctx, 184, 232, '#fde047', 4, 4);
  px(ctx, 196, 232, '#fde047', 4, 4);
  // Warm porch lantern hanging over the arch
  px(ctx, 190, 180, '#1e293b', 4, 12);
  shadedBox(ctx, 184, 188, 16, 16, '#fbbf24', '#fffbeb', '#d97706', '#29170a', 4);
  // Warm stone welcome step
  shadedBox(ctx, 150, 260, 84, 10, '#c4bcab', '#e2dbcb', '#857d6e', '#2c251f', 2);

  // --- Hanging Wrought-Iron Golden Tankard Signboard ---
  px(ctx, 118, 186, '#1e293b', 34, 4);
  px(ctx, 126, 190, '#1e293b', 2, 8);
  px(ctx, 144, 190, '#1e293b', 2, 8);
  shadedBox(ctx, 120, 196, 32, 26, '#593720', '#7c5030', '#382010', '#1c0f07', 3);
  // Painted golden ale mug emblem
  px(ctx, 129, 204, '#eab308', 12, 12);
  px(ctx, 130, 202, '#fffbeb', 10, 4);
  px(ctx, 141, 206, '#eab308', 4, 7);

  // --- Tavern Porch Ale Barrels ---
  const drawBarrel = (bx, by) => {
    shadedBox(ctx, bx, by, 22, 28, '#8a562d', '#b37644', '#543116', '#241207', 6);
    px(ctx, bx + 2, by + 6, '#334155', 18, 3);
    px(ctx, bx + 2, by + 19, '#334155', 18, 3);
  };
  drawBarrel(234, 240);
  drawBarrel(254, 244);

  return c;
}

// =========================================================================
// 2. BRAMBLE'S OUTFITTERS & GENERAL SHOP (320x252, 5x3.95 tiles)
// =========================================================================
function buildShop() {
  const W = 320, H = 252;
  const { c, ctx } = makeCanvas(W, H);

  pixelEllipse(ctx, W * 0.5, H - 14, 152, 16, 'rgba(18, 20, 28, 0.32)');

  // --- Timber & Warm Plaster Shop Body ---
  shadedBox(ctx, 22, 108, 276, 128, '#e8d7b7', '#f7ebd4', '#c2af8d', '#2b1b13', 3);
  // Warm stone base skirting
  shadedBox(ctx, 22, 202, 276, 34, '#8d867a', '#aaa397', '#635d54', '#261e1a', 2);
  // Corner timber posts
  for (const vx of [22, 152, 286]) {
    px(ctx, vx, 108, '#2b170c', 12, 126);
    px(ctx, vx + 2, 108, '#6b4226', 8, 124);
    px(ctx, vx + 3, 108, '#8f5d38', 2, 122);
  }

  // --- Crimson-Cedar Shingled Gable Roof ---
  for (let row = 0; row < 88; row++) {
    const f = row / 87;
    const inset = Math.round((1 - f) * 44);
    const rx = 8 + inset;
    const rw = W - 16 - inset * 2;
    const ry = 24 + row;
    px(ctx, rx - 2, ry, '#3b1514', rw + 4, 1);
    const sr = Math.floor(row / 9);
    px(ctx, rx, ry, sr % 2 === 0 ? '#9c362e' : '#852b24', rw, 1);
    if (row % 9 === 1) px(ctx, rx + 2, ry, '#c45247', Math.max(2, rw - 4), 1);
    if (row % 9 === 8) px(ctx, rx, ry, '#631d18', rw, 1);
    for (let sx = rx + 6 + (sr % 2) * 8; sx < rx + rw - 4; sx += 16) {
      px(ctx, sx, ry, '#5e1b16', 2, 1);
    }
  }
  shadedBox(ctx, 44, 18, W - 88, 12, '#eab308', '#fef08a', '#9a650d', '#3b2006', 3);

  // --- Open Market Storefront Counter & Goods Display (Left Wing) ---
  shadedBox(ctx, 38, 166, 110, 68, '#38251a', '#523829', '#24160e', '#1a0f0a', 3);
  // Shelves inside stall: glowing crimson & azure potions + folded outfits!
  px(ctx, 44, 184, '#7d4d27', 98, 4);
  px(ctx, 50, 174, '#ef4444', 7, 10); px(ctx, 52, 171, '#fef2f2', 3, 3);
  px(ctx, 62, 174, '#38bdf8', 7, 10); px(ctx, 64, 171, '#e0f2fe', 3, 3);
  px(ctx, 76, 173, '#2563eb', 16, 11); px(ctx, 78, 175, '#eab308', 12, 3);
  px(ctx, 98, 173, '#16a34a', 16, 11); px(ctx, 100, 175, '#fef08a', 12, 3);
  px(ctx, 120, 172, '#9333ea', 16, 12);
  // Display oak counter + folded display cloth + coins
  shadedBox(ctx, 34, 198, 118, 38, '#8a5832', '#b07648', '#59351c', '#241308', 3);
  px(ctx, 42, 200, '#16a34a', 32, 12);
  px(ctx, 44, 202, '#4ade80', 28, 3);
  px(ctx, 84, 200, '#eab308', 14, 6);
  px(ctx, 108, 199, '#dc2626', 24, 10);

  // --- Striped Emerald & Ivory Canvas Awning (Instant Shop Recognition!) ---
  const stripes = 8;
  const awX = 28, awW = 132, stripeW = Math.floor(awW / stripes);
  for (let s = 0; s < stripes; s++) {
    const sx = awX + s * stripeW;
    const isGreen = s % 2 === 0;
    px(ctx, sx, 134, isGreen ? '#1e7a46' : '#f8f0dd', stripeW, 34);
    px(ctx, sx, 134, isGreen ? '#38a164' : '#ffffff', stripeW, 6);
    px(ctx, sx, 162, isGreen ? '#13522f' : '#d6c8ad', stripeW, 6);
    roundedPill(ctx, sx, 164, stripeW, 9, 4, isGreen ? '#19663a' : '#ebe0c9');
  }
  px(ctx, awX - 2, 132, '#24140a', awW + 4, 4);

  // --- Shop Right Wing: Arched Wooden Door + Tailored Mannequin Window ---
  shadedBox(ctx, 172, 164, 48, 72, '#734524', '#9c6238', '#472812', '#221006', 8);
  px(ctx, 208, 198, '#fde047', 4, 4);
  px(ctx, 182, 174, '#f59e0b', 28, 18);
  px(ctx, 184, 176, '#fef08a', 24, 10);
  px(ctx, 195, 174, '#472812', 2, 18);

  // Warm leaded shop display window
  shadedBox(ctx, 232, 164, 46, 40, '#593720', '#7c5030', '#382010', '#1f1007', 3);
  px(ctx, 236, 168, '#f59e0b', 38, 32);
  px(ctx, 238, 170, '#fde68a', 34, 18);
  // Silhouette of a display cloak inside window
  px(ctx, 250, 174, '#7c2d12', 12, 22);
  px(ctx, 254, 176, '#eab308', 4, 12);

  // Hanging Coin & Tunic Signboard above shop door
  shadedBox(ctx, 168, 118, 114, 30, '#593720', '#855331', '#361e0f', '#1c0f07', 4);
  // Gold emblem + bold pixel banner bars
  pixelEllipse(ctx, 186, 133, 8, 8, '#eab308');
  pixelEllipse(ctx, 185, 131, 5, 5, '#fef08a');
  px(ctx, 202, 127, '#fef3c7', 66, 4);
  px(ctx, 204, 135, '#d6c3a3', 50, 3);

  // Woven outdoor produce/fabric baskets in front
  shadedBox(ctx, 236, 220, 22, 20, '#b58042', '#d6a463', '#7a5022', '#2b1908', 5);
  px(ctx, 240, 217, '#ef4444', 6, 5);
  px(ctx, 247, 216, '#4ade80', 7, 5);
  shadedBox(ctx, 262, 222, 20, 18, '#b58042', '#d6a463', '#7a5022', '#2b1908', 5);
  px(ctx, 266, 219, '#38bdf8', 12, 5);

  return c;
}

// =========================================================================
// 3. OUTDOOR STONE HEARTH COOKING STATION (192x164, 3x2.55 tiles)
// =========================================================================
function buildCookingStation() {
  const W = 192, H = 164;
  const { c, ctx } = makeCanvas(W, H);

  pixelEllipse(ctx, W * 0.5, H - 14, 88, 14, 'rgba(18, 20, 28, 0.3)');

  // --- Fieldstone Baking Oven & Chimney (Left side) ---
  shadedBox(ctx, 22, 14, 28, 54, '#7d776e', '#9c968b', '#57524b', '#241e1a', 3);
  shadedBox(ctx, 14, 58, 72, 88, '#8d867c', '#ada69b', '#635d55', '#241e1a', 6);
  // Domed brick baking hearth opening (glowing embers!)
  roundedPill(ctx, 28, 88, 44, 42, 16, '#26140c');
  roundedPill(ctx, 34, 100, 32, 28, 10, '#ea580c');
  roundedPill(ctx, 39, 108, 22, 18, 6, '#facc15');
  px(ctx, 44, 114, '#fffbeb', 12, 8);
  // Stacked seasoned oak firewood below oven
  for (let lx = 24; lx < 74; lx += 11) {
    roundedPill(ctx, lx, 134, 10, 8, 3, '#7c4b26');
    px(ctx, lx + 2, 136, '#b87d4b', 5, 3);
  }

  // --- Cast-Iron Stew Cauldron Hanging Over Stone Firepit (Center) ---
  // Stone hearth fire ring
  pixelEllipse(ctx, 114, 134, 24, 10, '#5e5850');
  pixelEllipse(ctx, 114, 132, 18, 7, '#29150b');
  pixelEllipse(ctx, 114, 132, 13, 5, '#ea580c');
  pixelEllipse(ctx, 114, 131, 8, 3, '#fde047');
  // Iron tripod legs & crossbar
  px(ctx, 92, 66, '#1e293b', 4, 68);
  px(ctx, 132, 66, '#1e293b', 4, 68);
  px(ctx, 88, 66, '#334155', 52, 5);
  px(ctx, 112, 71, '#475569', 4, 22);
  // Bubbling iron pot filled with golden Sunbrook Stew!
  roundedPill(ctx, 96, 90, 36, 28, 11, '#1e293b');
  roundedPill(ctx, 99, 93, 30, 22, 9, '#334155');
  pixelEllipse(ctx, 114, 94, 14, 5, '#d97706');
  pixelEllipse(ctx, 114, 94, 10, 3, '#fde047');
  px(ctx, 108, 93, '#4ade80', 3, 2);
  px(ctx, 118, 94, '#ef4444', 3, 2);

  // --- Butcher-Block Prep Counter (Right side) ---
  shadedBox(ctx, 142, 96, 42, 46, '#7c4d28', '#a66d3e', '#4d2d15', '#241207', 3);
  shadedBox(ctx, 138, 88, 50, 14, '#c7965d', '#e5ba82', '#8f6334', '#2b1909', 3);
  // Fresh ingredients on counter: loaf, trout, herbs, skillet
  roundedPill(ctx, 143, 82, 14, 8, 4, '#d97706');
  px(ctx, 146, 83, '#fde68a', 8, 2);
  px(ctx, 161, 84, '#38bdf8', 11, 5);
  px(ctx, 164, 85, '#e0f2fe', 5, 2);
  px(ctx, 175, 83, '#22c55e', 7, 6);

  // --- Shingled Timber Canopy Roof Overhead ---
  px(ctx, 16, 42, '#4a2b14', 6, 98);
  px(ctx, 174, 42, '#4a2b14', 6, 98);
  shadedBox(ctx, 8, 30, 178, 22, '#7d4425', '#a66037', '#4d2713', '#241207', 4);
  for (let sx = 14; sx < 176; sx += 16) {
    px(ctx, sx, 34, '#592e17', 2, 14);
  }

  return c;
}

// =========================================================================
// 4. SMITHY FORGE & ANVIL (192x152)
// =========================================================================
function buildForge() {
  const W = 192, H = 152;
  const { c, ctx } = makeCanvas(W, H);

  pixelEllipse(ctx, W * 0.5, H - 14, 86, 14, 'rgba(18, 20, 28, 0.3)');

  // --- Stone Smelting Furnace ---
  shadedBox(ctx, 20, 14, 66, 120, '#6e6a64', '#8c877f', '#4a4742', '#1c1917', 5);
  // Glowing charcoal firebox
  roundedPill(ctx, 30, 74, 46, 36, 12, '#1c100a');
  roundedPill(ctx, 36, 84, 34, 22, 8, '#ea580c');
  roundedPill(ctx, 42, 90, 22, 14, 5, '#fde047');
  px(ctx, 48, 94, '#ffffff', 10, 6);
  // Iron grate bars
  for (let gx = 38; gx <= 66; gx += 7) px(ctx, gx, 80, '#27272a', 2, 26);

  // --- Heavy Horned Iron Anvil on Oak Stump ---
  shadedBox(ctx, 102, 102, 34, 34, '#784824', '#9e6336', '#4a2912', '#211006', 4);
  // Anvil body & horn
  shadedBox(ctx, 96, 82, 46, 14, '#475569', '#94a3b8', '#1e293b', '#0f172a', 3);
  px(ctx, 138, 84, '#64748b', 12, 7);
  px(ctx, 142, 84, '#cbd5e1', 8, 2);
  shadedBox(ctx, 106, 94, 24, 12, '#334155', '#64748b', '#1e293b', '#0f172a', 2);

  // --- Quenching Water Barrel & Steel Weapon Rack ---
  shadedBox(ctx, 152, 98, 28, 36, '#7d4d27', '#a66a3c', '#4a2b14', '#211006', 6);
  pixelEllipse(ctx, 166, 102, 11, 4, '#38bdf8');
  px(ctx, 154, 110, '#334155', 24, 3);
  px(ctx, 154, 124, '#334155', 24, 3);

  // Weapon rack behind anvil
  px(ctx, 100, 40, '#4a2b14', 4, 42);
  px(ctx, 146, 40, '#4a2b14', 4, 42);
  px(ctx, 98, 46, '#6e4220', 54, 5);
  // Forged steel swords hanging on rack
  for (const sx of [110, 124, 138]) {
    px(ctx, sx, 48, '#cbd5e1', 4, 26);
    px(ctx, sx + 1, 48, '#ffffff', 1, 24);
    px(ctx, sx - 3, 54, '#eab308', 10, 3);
  }

  return c;
}

// =========================================================================
// 5. OCTAGONAL TOWN STONE FOUNTAIN (128x128)
// =========================================================================
function buildFountain() {
  const W = 128, H = 128;
  const { c, ctx } = makeCanvas(W, H);

  pixelEllipse(ctx, 64, 96, 56, 24, 'rgba(18, 24, 32, 0.3)');
  // Outer carved stone basin
  pixelEllipse(ctx, 64, 88, 54, 26, '#3b3732');
  pixelEllipse(ctx, 64, 85, 52, 24, '#9e978a');
  pixelEllipse(ctx, 64, 81, 50, 22, '#c8c1b2');
  // Sparkling turquoise basin water
  pixelEllipse(ctx, 64, 81, 42, 17, '#1d82ab');
  pixelEllipse(ctx, 64, 80, 38, 14, '#38bdf8');
  pixelEllipse(ctx, 60, 78, 22, 6, '#bae6fd');
  // Central sculpted stone tier pedestal
  shadedBox(ctx, 54, 42, 20, 42, '#b0a99b', '#dad3c4', '#7a7468', '#332f2a', 4);
  pixelEllipse(ctx, 64, 44, 22, 9, '#3b3732');
  pixelEllipse(ctx, 64, 42, 20, 8, '#c8c1b2');
  pixelEllipse(ctx, 64, 41, 15, 5, '#38bdf8');
  // Top spire finial
  shadedBox(ctx, 59, 22, 10, 20, '#c8c1b2', '#ebe5d6', '#857e71', '#332f2a', 3);
  pixelEllipse(ctx, 64, 20, 7, 5, '#e0f2fe');
  return c;
}

// =========================================================================
// 6. TOWN NOTICE BOARD (96x96)
// =========================================================================
function buildNoticeBoard() {
  const { c, ctx } = makeCanvas(96, 96);
  pixelEllipse(ctx, 48, 86, 36, 8, 'rgba(18, 20, 28, 0.28)');
  px(ctx, 18, 36, '#3b2110', 8, 52);
  px(ctx, 70, 36, '#3b2110', 8, 52);
  shadedBox(ctx, 12, 26, 72, 46, '#7a4d28', '#a36b3b', '#4d2d14', '#221107', 3);
  // Cork board surface + pinned parchment quests & red wax seals
  px(ctx, 18, 32, '#9e6f40', 60, 34);
  px(ctx, 22, 36, '#fef3c7', 16, 18); px(ctx, 29, 36, '#dc2626', 3, 3);
  px(ctx, 42, 35, '#fffbeb', 16, 22); px(ctx, 49, 35, '#dc2626', 3, 3);
  px(ctx, 61, 38, '#fde68a', 13, 16); px(ctx, 66, 38, '#2563eb', 3, 3);
  // Shingled miniature roof cap
  shadedBox(ctx, 6, 14, 84, 16, '#485b78', '#6e87ad', '#2c3a52', '#172030', 4);
  return c;
}

// =========================================================================
// 7. MOSSY ANCIENT RUIN ARCH & PILLAR (SE BRIAR HOLLOW BOSS GLADE)
// =========================================================================
function buildRuinArch() {
  const W = 192, H = 172;
  const { c, ctx } = makeCanvas(W, H);
  pixelEllipse(ctx, 38, H - 14, 28, 10, 'rgba(14, 20, 16, 0.34)');
  pixelEllipse(ctx, W - 38, H - 14, 28, 10, 'rgba(14, 20, 16, 0.34)');
  // Twin carved stone pillars
  shadedBox(ctx, 18, 46, 38, 114, '#7d857e', '#9ea89f', '#535954', '#222823', 4);
  shadedBox(ctx, W - 56, 46, 38, 114, '#7d857e', '#9ea89f', '#535954', '#222823', 4);
  // Heavy stone lintel arch header
  shadedBox(ctx, 8, 18, W - 16, 36, '#879088', '#aab4ab', '#5a615b', '#222823', 6);
  // Luminous ancient Warden amber-emerald rune carvings
  px(ctx, 88, 28, '#f59e0b', 16, 14);
  px(ctx, 92, 31, '#fef08a', 8, 8);
  px(ctx, 32, 76, '#4ade80', 8, 20);
  px(ctx, W - 40, 76, '#4ade80', 8, 20);
  // Draping emerald moss & ivy vines
  for (let vx = 14; vx < W - 18; vx += 20) {
    pixelEllipse(ctx, vx + 8, 20, 12, 7, '#3f7841');
    pixelEllipse(ctx, vx + 6, 18, 8, 4, '#5fa35a');
    if (vx % 40 === 14) {
      px(ctx, vx + 6, 24, '#366838', 5, 28);
      px(ctx, vx + 8, 26, '#569952', 2, 22);
    }
  }
  return c;
}

function buildRuinPillar() {
  const { c, ctx } = makeCanvas(64, 96);
  pixelEllipse(ctx, 32, 84, 24, 9, 'rgba(14, 20, 16, 0.3)');
  shadedBox(ctx, 12, 72, 40, 14, '#757d76', '#949e95', '#4e544f', '#222823', 3);
  shadedBox(ctx, 18, 20, 28, 56, '#848d85', '#a6b0a7', '#5a615b', '#222823', 4);
  // Cracked top & mossy cap
  pixelEllipse(ctx, 26, 22, 10, 6, '#3f7841');
  pixelEllipse(ctx, 25, 20, 6, 3, '#62a85c');
  px(ctx, 29, 40, '#4ade80', 6, 12);
  px(ctx, 31, 42, '#bbf7d0', 2, 8);
  return c;
}

// =========================================================================
// 8. ORGANIC STORYBOOK TREES (Multi-lobe pixelEllipse canopies — ZERO boxes!)
// =========================================================================
function buildStorybookTree(style = 'oak') {
  const W = 132, H = 160;
  const { c, ctx } = makeCanvas(W, H);
  const cx = W * 0.5;

  // Soft canopy ground shadow
  pixelEllipse(ctx, cx, H - 16, 44, 15, 'rgba(16, 28, 18, 0.28)');

  // Tapered organic trunk with root flare & bark highlight
  const isBirch = style === 'birch';
  const barkOut = isBirch ? '#334155' : '#26140a';
  const barkMid = isBirch ? '#e2e8f0' : '#734828';
  const barkHi  = isBirch ? '#ffffff' : '#9c683d';
  const barkSh  = isBirch ? '#94a3b8' : '#4a2b15';

  // Flared root base
  pixelEllipse(ctx, cx, H - 20, 18, 8, barkOut);
  pixelEllipse(ctx, cx, H - 21, 15, 6, barkMid);
  shadedBox(ctx, cx - 12, H - 70, 24, 52, barkMid, barkHi, barkSh, barkOut, 4);
  if (isBirch) {
    // Signature dark birch bark dashes
    px(ctx, cx - 8, H - 58, '#334155', 7, 2);
    px(ctx, cx + 1, H - 46, '#334155', 8, 2);
    px(ctx, cx - 6, H - 34, '#334155', 6, 2);
  } else {
    px(ctx, cx - 4, H - 62, barkSh, 2, 36);
    px(ctx, cx + 4, H - 56, barkHi, 2, 28);
  }

  // Lush multi-lobe canopy palette
  const pal =
    style === 'blossom'
      ? { out: '#5e1d40', sh: '#b84378', mid: '#ec72a5', hi: '#fbcfe8', spark: '#fff1f2' }
      : style === 'birch'
        ? { out: '#274d20', sh: '#4c8731', mid: '#78b842', hi: '#b5de68', spark: '#e9f79c' }
        : style === 'pine'
          ? { out: '#102b22', sh: '#1b4f3d', mid: '#2b7357', hi: '#489c78', spark: '#7ec9a6' }
          : { out: '#17381f', sh: '#286133', mid: '#3f8a48', hi: '#68b861', spark: '#9ce084' };

  if (style === 'pine') {
    // Layered evergreen boughs
    const tiers = [
      { y: 98, rx: 46, ry: 20 },
      { y: 74, rx: 38, ry: 18 },
      { y: 50, rx: 28, ry: 16 },
      { y: 28, rx: 17, ry: 13 }
    ];
    for (const t of tiers) {
      pixelEllipse(ctx, cx, t.y + 2, t.rx + 2, t.ry + 2, pal.out);
      pixelEllipse(ctx, cx, t.y + 1, t.rx, t.ry, pal.sh);
      pixelEllipse(ctx, cx - 3, t.y - 3, t.rx - 5, t.ry - 4, pal.mid);
      pixelEllipse(ctx, cx - 6, t.y - 7, Math.max(4, t.rx - 14), Math.max(3, t.ry - 8), pal.hi);
    }
    return c;
  }

  const lobes = [
    { x: cx - 26, y: 74, rx: 28, ry: 23 },
    { x: cx + 26, y: 76, rx: 28, ry: 22 },
    { x: cx,      y: 84, rx: 34, ry: 22 },
    { x: cx - 18, y: 50, rx: 28, ry: 24 },
    { x: cx + 18, y: 52, rx: 27, ry: 23 },
    { x: cx,      y: 38, rx: 30, ry: 24 }
  ];

  // Dark silhouette outline pass
  for (const l of lobes) pixelEllipse(ctx, l.x, l.y, l.rx + 3, l.ry + 3, pal.out);
  // Deep shadow underside pass
  for (const l of lobes) pixelEllipse(ctx, l.x, l.y + 2, l.rx, l.ry, pal.sh);
  // Lush mid-tone foliage pass
  for (const l of lobes) pixelEllipse(ctx, l.x - 2, l.y - 3, l.rx - 3, l.ry - 4, pal.mid);
  // Sunlit top-left leaf crown highlights
  for (const l of lobes.slice(3)) {
    pixelEllipse(ctx, l.x - 5, l.y - 8, l.rx - 10, l.ry - 10, pal.hi);
    pixelEllipse(ctx, l.x - 8, l.y - 11, Math.max(5, l.rx - 18), Math.max(4, l.ry - 15), pal.spark);
  }
  return c;
}

// =========================================================================
// 9. STREET PROPS & VALENHOLD HARBOR SAILBOAT
// =========================================================================
function buildStreetlamp() {
  const { c, ctx } = makeCanvas(44, 100);
  pixelEllipse(ctx, 22, 92, 11, 4, 'rgba(18, 20, 28, 0.3)');
  shadedBox(ctx, 16, 82, 12, 10, '#334155', '#64748b', '#1e293b', '#0f172a', 2);
  px(ctx, 20, 22, '#0f172a', 5, 62);
  px(ctx, 21, 22, '#475569', 2, 60);
  // Curved wrought-iron lantern arm
  px(ctx, 20, 18, '#0f172a', 15, 4);
  px(ctx, 31, 20, '#0f172a', 3, 7);
  // Glowing amber glass lantern housing
  shadedBox(ctx, 25, 26, 14, 17, '#fbbf24', '#fffbeb', '#d97706', '#1e293b', 3);
  px(ctx, 24, 24, '#1e293b', 16, 3);
  return c;
}

function buildBench() {
  const { c, ctx } = makeCanvas(84, 44);
  pixelEllipse(ctx, 42, 37, 36, 6, 'rgba(18, 20, 28, 0.25)');
  px(ctx, 12, 18, '#1e293b', 5, 19);
  px(ctx, 67, 18, '#1e293b', 5, 19);
  shadedBox(ctx, 8, 8, 68, 12, '#8f5d34', '#b87f4c', '#5e391c', '#241207', 2);
  shadedBox(ctx, 8, 22, 68, 10, '#9c683b', '#c48d5a', '#633c1e', '#241207', 2);
  return c;
}

function buildSignpost() {
  const { c, ctx } = makeCanvas(56, 72);
  pixelEllipse(ctx, 28, 64, 13, 5, 'rgba(18, 20, 28, 0.28)');
  shadedBox(ctx, 24, 16, 8, 48, '#734826', '#9e6639', '#4a2b14', '#221006', 2);
  shadedBox(ctx, 8, 20, 38, 11, '#b58046', '#dbb072', '#7a5022', '#261408', 2);
  shadedBox(ctx, 12, 34, 38, 11, '#a8743d', '#cf9f63', '#70491e', '#261408', 2);
  px(ctx, 14, 24, '#3b2110', 20, 2);
  px(ctx, 18, 38, '#3b2110', 22, 2);
  return c;
}

function buildCrates() {
  const { c, ctx } = makeCanvas(68, 56);
  pixelEllipse(ctx, 34, 48, 30, 8, 'rgba(18, 20, 28, 0.28)');
  shadedBox(ctx, 6, 18, 32, 30, '#9c6b3b', '#c48f5a', '#66411f', '#261408', 3);
  px(ctx, 10, 22, '#66411f', 24, 2);
  px(ctx, 10, 32, '#66411f', 24, 2);
  shadedBox(ctx, 36, 20, 24, 28, '#85532c', '#ad7242', '#522f15', '#241207', 6);
  px(ctx, 38, 27, '#334155', 20, 3);
  px(ctx, 38, 39, '#334155', 20, 3);
  return c;
}

function buildFlowerBed() {
  const { c, ctx } = makeCanvas(76, 44);
  shadedBox(ctx, 4, 16, 68, 24, '#9c9588', '#c4bdb0', '#69635a', '#2e2a25', 6);
  roundedPill(ctx, 10, 20, 56, 14, 4, '#593d25');
  const cols = ['#ef4444', '#fde047', '#f472b6', '#60a5fa', '#fef08a', '#fb7185'];
  for (let i = 0; i < 6; i++) {
    const fx = 14 + i * 9;
    const fy = 14 + (i % 2) * 5;
    pixelEllipse(ctx, fx, fy + 4, 6, 4, '#2f7a3c');
    pixelEllipse(ctx, fx, fy, 4, 4, cols[i]);
    px(ctx, fx - 1, fy - 1, '#ffffff', 2, 2);
  }
  return c;
}

function buildSailboat() {
  const W = 160, H = 168;
  const { c, ctx } = makeCanvas(W, H);
  // Water wake ripple
  pixelEllipse(ctx, 80, 146, 68, 12, 'rgba(224, 242, 254, 0.35)');
  // Curved oak hull
  for (let r = 0; r < 34; r++) {
    const f = r / 33;
    const w = Math.round(132 - f * 32);
    const rx = Math.round(80 - w * 0.5);
    px(ctx, rx - 2, 114 + r, '#241207', w + 4, 1);
    px(ctx, rx, 114 + r, r < 10 ? '#9c6334' : '#734420', w, 1);
    if (r === 2) px(ctx, rx + 4, 114 + r, '#c78c56', w - 8, 2);
    if (r === 11) px(ctx, rx + 2, 114 + r, '#2563eb', w - 4, 4);
  }
  // Tall oak mast + billowing cream canvas sail + Valenhold blue pennant!
  px(ctx, 76, 18, '#3b2110', 8, 102);
  px(ctx, 78, 18, '#8f5b32', 4, 100);
  // Billowing sail triangle
  for (let sy = 0; sy < 86; sy++) {
    const f = sy / 85;
    const sw = Math.round(10 + Math.sin(f * Math.PI * 0.85) * 54);
    const sx = 84;
    px(ctx, sx, 26 + sy, '#2b2520', sw + 2, 1);
    px(ctx, sx, 26 + sy, '#faf3e1', sw, 1);
    if (sw > 14) px(ctx, sx + 2, 26 + sy, '#ffffff', Math.floor(sw * 0.5), 1);
    if (sy % 18 === 0) px(ctx, sx, 26 + sy, '#dfd1b6', sw, 2);
  }
  // Valenhold crest stripe on sail
  px(ctx, 92, 62, '#2563eb', 28, 8);
  px(ctx, 102, 60, '#eab308', 8, 12);
  // Fluttering blue pennant at mast peak
  px(ctx, 52, 16, '#1e3a8a', 26, 8);
  px(ctx, 54, 17, '#3b82f6', 22, 5);
  px(ctx, 64, 18, '#fde047', 6, 3);
  return c;
}

let CACHED_PROPS = null;

export function getPropSprites() {
  if (CACHED_PROPS) return CACHED_PROPS;
  CACHED_PROPS = {
    tavern: buildTavern(),
    shop: buildShop(),
    cooking_station: buildCookingStation(),
    forge: buildForge(),
    fountain: buildFountain(),
    notice_board: buildNoticeBoard(),
    ruin_arch: buildRuinArch(),
    ruin_pillar: buildRuinPillar(),
    tree_oak: buildStorybookTree('oak'),
    tree_birch: buildStorybookTree('birch'),
    tree_blossom: buildStorybookTree('blossom'),
    tree_pine: buildStorybookTree('pine'),
    streetlamp: buildStreetlamp(),
    bench: buildBench(),
    signpost: buildSignpost(),
    crates: buildCrates(),
    flower_bed: buildFlowerBed(),
    sailboat: buildSailboat()
  };
  return CACHED_PROPS;
}
