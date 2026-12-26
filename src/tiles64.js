// Lutik 64px Vertical Slice — Seamless 128x128 (2x2 Macro-Tile) Native 64px Terrain Atlas
// Eliminates repeating 64px tile seams via 2x2 macro textures, irregular multi-variant autotile borders,
// weathered European plaza stones, natural quarry strata, and animated turquoise water/foam.

export const TILE = 64;

export function hash2(x, y, salt = 0) {
  let n = (x * 374761393 + y * 668265263 + salt * 2147483647) | 0;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967295;
}

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  return { c, ctx };
}

export function px(ctx, x, y, col, w = 1, h = 1) {
  const iw = Math.round(w);
  const ih = Math.round(h);
  if (iw <= 0 || ih <= 0) return;
  ctx.fillStyle = col;
  ctx.fillRect(Math.round(x), Math.round(y), iw, ih);
}

export function roundedPill(ctx, x, y, w, h, r, col) {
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

export function pixelEllipse(ctx, cx, cy, rx, ry, col) {
  ctx.fillStyle = col;
  const rxi = Math.max(1, Math.round(rx));
  const ryi = Math.max(1, Math.round(ry));
  for (let dy = -ryi; dy <= ryi; dy++) {
    const t = dy / ryi;
    const hw = Math.round(rxi * Math.sqrt(Math.max(0, 1 - t * t)));
    if (hw > 0) ctx.fillRect(Math.round(cx - hw), Math.round(cy + dy), hw * 2, 1);
  }
}

// Wrap-safe ellipse helper for seamless 2x2 (128x128) macro-textures!
function wrapEllipse(ctx, size, cx, cy, rx, ry, col) {
  for (const ox of [-size, 0, size]) {
    for (const oy of [-size, 0, size]) {
      const x = cx + ox;
      const y = cy + oy;
      if (x + rx < 0 || x - rx > size || y + ry < 0 || y - ry > size) continue;
      pixelEllipse(ctx, x, y, rx, ry, col);
    }
  }
}

// =========================================================================
// 128x128 (2x2 MACRO) SEAMLESS TERRAIN SHEETS — ZERO VISIBLE GRID REPEAT!
// =========================================================================
function buildGrassMacro(isBriar = false) {
  const S = 128;
  const { c, ctx } = makeCanvas(S, S);
  const base = isBriar ? '#467a44' : '#5ca34f';
  const lit  = isBriar ? '#538a4f' : '#69b05a';
  const sh   = isBriar ? '#3b6b3b' : '#509445';
  const deep = isBriar ? '#2d552f' : '#3f7c37';

  px(ctx, 0, 0, base, S, S);

  // Broad, ultra-calm low-contrast meadow undulations spanning across tile seams
  for (let i = 0; i < 14; i++) {
    const x = Math.floor(hash2(i, isBriar ? 3 : 1, 13) * S);
    const y = Math.floor(hash2(i, isBriar ? 7 : 2, 19) * S);
    const rx = 14 + Math.floor(hash2(i, 5, 29) * 18);
    const ry = 8 + Math.floor(hash2(i, 8, 31) * 11);
    wrapEllipse(ctx, S, x, y, rx, ry, i % 2 === 0 ? lit : sh);
  }

  // Sparse, natural micro grass blades (irregularly placed across 128x128 — never grid-aligned!)
  for (let i = 0; i < 18; i++) {
    const bx = 4 + Math.floor(hash2(i, isBriar ? 9 : 4, 43) * (S - 8));
    const by = 6 + Math.floor(hash2(i, isBriar ? 11 : 6, 53) * (S - 10));
    px(ctx, bx, by + 2, deep, 4, 1);
    px(ctx, bx, by, sh, 1, 2);
    px(ctx, bx + 2, by - 2, lit, 1, 4);
    if (i % 3 === 0) px(ctx, bx + 4, by - 1, sh, 1, 3);
  }

  // Occasional sunlit meadow daisy or fallen briar autumn leaf (subtle, natural density)
  if (!isBriar) {
    const flowers = [[22, 34, '#fef08a'], [94, 78, '#fbcfe8'], [60, 108, '#ffffff']];
    for (const [fx, fy, col] of flowers) {
      px(ctx, fx, fy + 2, deep, 3, 2);
      px(ctx, fx - 1, fy, col, 3, 2);
      px(ctx, fx, fy - 1, col, 2, 3);
      px(ctx, fx, fy, '#facc15', 1, 1);
    }
  } else {
    const leaves = [[28, 42, '#b45309'], [86, 94, '#92400e'], [104, 26, '#c2410c']];
    for (const [lx, ly, col] of leaves) {
      px(ctx, lx, ly, col, 3, 2);
      px(ctx, lx + 1, ly, '#f59e0b', 1, 1);
    }
  }
  return c;
}

function buildCobbleMacro() {
  // Warm weathered European limestone town plaza — rich stone variety & organic masonry!
  const S = 128;
  const { c, ctx } = makeCanvas(S, S);
  px(ctx, 0, 0, '#6a6257', S, S); // warm recessed mortar

  const fills = ['#c9c0ad', '#bdb4a1', '#d2c9b6', '#b5ac99', '#c2b9a7'];
  const his   = ['#e6decb', '#dcd3bf', '#ede6d5', '#d0c7b4', '#dfd6c4'];
  const shs   = ['#948b7a', '#877f6f', '#9e9584', '#7e7667', '#8d8474'];

  const rowH = 16;
  for (let r = 0; r < 8; r++) {
    const y = r * rowH + 1;
    let x = (r % 2 === 1 ? -10 : 0);
    let idx = 0;
    while (x < S + 24) {
      const sw = 18 + Math.floor(hash2(r, idx, 103) * 15);
      const w = sw - 2;
      const h = rowH - 2;
      const p = Math.floor(hash2(r, idx, 109) * fills.length);
      const drawStone = (sx) => {
        roundedPill(ctx, sx, y, w, h, 3, fills[p]);
        px(ctx, sx + 3, y + 1, his[p], Math.max(2, w - 7), 2);
        px(ctx, sx + 2, y + h - 2, shs[p], Math.max(2, w - 4), 2);
        // Subtle weathered stone surface speckle on select blocks
        if ((r + idx) % 4 === 0 && w > 16) {
          px(ctx, sx + 6, y + 5, shs[p], 3, 2);
        }
      };
      drawStone(x);
      if (x < 0) drawStone(x + S);
      if (x + w > S) drawStone(x - S);
      x += sw;
      idx++;
    }
  }
  // Tiny organic moss tufts nestled in 3 mortar joints across the 128x128 sheet
  for (const [mx, my] of [[24, 31], [88, 63], [52, 111]]) {
    px(ctx, mx, my, '#4e8244', 6, 2);
    px(ctx, mx + 1, my, '#74b062', 3, 1);
  }
  return c;
}

function buildDirtMacro() {
  const S = 128;
  const { c, ctx } = makeCanvas(S, S);
  px(ctx, 0, 0, '#b58e62', S, S);
  for (let i = 0; i < 16; i++) {
    const x = Math.floor(hash2(i, 1, 211) * S);
    const y = Math.floor(hash2(i, 2, 223) * S);
    const rx = 14 + Math.floor(hash2(i, 3, 227) * 18);
    const ry = 8 + Math.floor(hash2(i, 4, 229) * 10);
    wrapEllipse(ctx, S, x, y, rx, ry, i % 2 === 0 ? '#c29c70' : '#a47e53');
  }
  // Sparse smooth warm pebbles (subtle, never noisy!)
  for (let i = 0; i < 10; i++) {
    const px0 = 6 + Math.floor(hash2(i, 5, 239) * (S - 12));
    const py0 = 6 + Math.floor(hash2(i, 6, 241) * (S - 12));
    roundedPill(ctx, px0, py0, 5, 3, 1, '#8c6943');
    px(ctx, px0 + 1, py0, '#d9ba93', 2, 1);
  }
  return c;
}

function buildQuarryMacro() {
  // Smooth weathered slate bedrock with organic layered limestone patches (ZERO repeating dashes!)
  const S = 128;
  const { c, ctx } = makeCanvas(S, S);
  px(ctx, 0, 0, '#8b9198', S, S);
  for (let i = 0; i < 14; i++) {
    const x = Math.floor(hash2(i, 1, 307) * S);
    const y = Math.floor(hash2(i, 2, 311) * S);
    const rx = 18 + Math.floor(hash2(i, 3, 313) * 24);
    const ry = 10 + Math.floor(hash2(i, 4, 317) * 14);
    wrapEllipse(ctx, S, x, y, rx, ry, i % 2 === 0 ? '#99a0a8' : '#7d838a');
  }
  // Only 3 subtle organic fracture lines across the entire 128x128 bedrock sheet!
  const fractures = [[18, 26, 26], [76, 62, 22], [36, 102, 28]];
  for (const [fx, fy, fl] of fractures) {
    px(ctx, fx, fy, '#666c73', Math.floor(fl * 0.6), 2);
    px(ctx, fx + Math.floor(fl * 0.55), fy + 2, '#666c73', Math.floor(fl * 0.45), 2);
    px(ctx, fx + 2, fy + 2, '#adb4bc', Math.floor(fl * 0.5), 1);
  }
  // Scattered tiny mineral pebbles
  for (let i = 0; i < 7; i++) {
    const rx = 8 + Math.floor(hash2(i, 7, 331) * (S - 16));
    const ry = 8 + Math.floor(hash2(i, 8, 337) * (S - 16));
    roundedPill(ctx, rx, ry, 6, 4, 2, '#697078');
    px(ctx, rx + 1, ry, '#b8bfc7', 3, 1);
  }
  return c;
}

function buildRuinMacro() {
  // Ancient overgrown temple paving slabs (varied cracked limestone + soft emerald moss seams!)
  const S = 128;
  const { c, ctx } = makeCanvas(S, S);
  px(ctx, 0, 0, '#465249', S, S);
  const slabs = [
    [2, 2, 40, 38, '#7d857e'], [44, 2, 40, 38, '#737b74'], [86, 2, 40, 38, '#848c85'],
    [2, 42, 60, 42, '#767e77'], [64, 42, 62, 42, '#808881'],
    [2, 86, 44, 40, '#828a83'], [48, 86, 38, 40, '#727a73'], [88, 86, 38, 40, '#7a827b']
  ];
  for (const [sx, sy, sw, sh, col] of slabs) {
    roundedPill(ctx, sx, sy, sw, sh, 4, col);
    px(ctx, sx + 4, sy + 2, '#9ca69d', sw - 9, 2);
    px(ctx, sx + 3, sy + sh - 3, '#5c645d', sw - 6, 2);
  }
  // Creeping ivy moss patches along ancient cracks
  for (const [mx, my, rx, ry] of [[42, 38, 10, 6], [86, 84, 12, 6], [16, 84, 8, 5], [108, 40, 9, 5]]) {
    pixelEllipse(ctx, mx, my, rx, ry, '#3c6e3f');
    pixelEllipse(ctx, mx - 1, my - 1, Math.max(3, rx - 3), Math.max(2, ry - 2), '#5ea158');
  }
  // Subtle carved ancient rune etched onto central slab
  px(ctx, 22, 56, '#5c665e', 14, 2);
  px(ctx, 22, 56, '#5c665e', 2, 14);
  px(ctx, 22, 68, '#5c665e', 14, 2);
  px(ctx, 34, 62, '#5c665e', 2, 8);
  return c;
}

function buildSandMacro() {
  const S = 128;
  const { c, ctx } = makeCanvas(S, S);
  px(ctx, 0, 0, '#e6ce9e', S, S);
  for (let i = 0; i < 12; i++) {
    const x = Math.floor(hash2(i, 1, 401) * S);
    const y = Math.floor(hash2(i, 2, 409) * S);
    wrapEllipse(ctx, S, x, y, 22, 7, i % 2 === 0 ? '#f0dcb3' : '#d8bc8a');
  }
  // Soft wind-rippled curves & tiny seashells
  for (const [rx, ry] of [[18, 32], [74, 72], [34, 104]]) {
    px(ctx, rx, ry, '#d1b37d', 22, 2);
    px(ctx, rx + 2, ry - 1, '#f6e7c4', 16, 1);
  }
  px(ctx, 96, 36, '#f9a8d4', 4, 3);
  px(ctx, 97, 36, '#fff1f2', 2, 1);
  return c;
}

function buildWaterFrame(frame) {
  const { c, ctx } = makeCanvas(TILE, TILE);
  px(ctx, 0, 0, '#2a8eb8', TILE, TILE);
  for (let y = 0; y < TILE; y += 16) {
    const shift = ((frame * 6 + y) % TILE);
    pixelEllipse(ctx, (shift + 16) % TILE, y + 6, 14, 4, '#227aa1');
    pixelEllipse(ctx, (shift + 48) % TILE, y + 12, 12, 3, '#37a2cb');
  }
  const crests = [[10, 12], [40, 26], [18, 44], [48, 54]];
  crests.forEach(([cx0, cy0], i) => {
    const x = (cx0 + frame * 5 + i * 3) % (TILE - 12);
    const y = cy0 + ((frame + i) % 2);
    px(ctx, x, y, '#7dd3fc', 10, 2);
    px(ctx, x + 2, y, '#e0f2fe', 5, 1);
  });
  return c;
}

function buildBridgeTile(vertical = false) {
  const { c, ctx } = makeCanvas(TILE, TILE);
  px(ctx, 0, 0, '#247da3', TILE, TILE);
  if (!vertical) {
    px(ctx, 0, 4, '#2c180c', TILE, 56);
    for (let x = 0; x < TILE; x += 10) {
      px(ctx, x + 1, 7, '#8d5b34', 8, 50);
      px(ctx, x + 2, 7, '#a87043', 6, 3);
      px(ctx, x + 1, 53, '#613c1f', 8, 4);
      px(ctx, x + 4, 11, '#334155', 2, 2);
      px(ctx, x + 4, 51, '#334155', 2, 2);
    }
    px(ctx, 0, 4, '#4a2b14', TILE, 6);
    px(ctx, 0, 5, '#b67d4c', TILE, 2);
    px(ctx, 0, 54, '#4a2b14', TILE, 6);
    px(ctx, 0, 55, '#99653a', TILE, 2);
    roundedPill(ctx, 2, 1, 8, 10, 2, '#694021');
    px(ctx, 4, 2, '#c78f5c', 4, 3);
    roundedPill(ctx, 54, 1, 8, 10, 2, '#694021');
    px(ctx, 56, 2, '#c78f5c', 4, 3);
  } else {
    px(ctx, 4, 0, '#2c180c', 56, TILE);
    for (let y = 0; y < TILE; y += 10) {
      px(ctx, 7, y + 1, '#8d5b34', 50, 8);
      px(ctx, 7, y + 2, '#a87043', 50, 2);
      px(ctx, 11, y + 4, '#334155', 2, 2);
      px(ctx, 51, y + 4, '#334155', 2, 2);
    }
    px(ctx, 4, 0, '#4a2b14', 6, TILE);
    px(ctx, 5, 0, '#b67d4c', 2, TILE);
    px(ctx, 54, 0, '#4a2b14', 6, TILE);
    px(ctx, 55, 0, '#99653a', 2, TILE);
  }
  return c;
}

function buildDockTile() {
  const { c, ctx } = makeCanvas(TILE, TILE);
  px(ctx, 0, 0, '#422814', TILE, TILE);
  for (let y = 0; y < TILE; y += 12) {
    px(ctx, 2, y + 1, '#98693f', TILE - 4, 10);
    px(ctx, 2, y + 2, '#b58354', TILE - 4, 2);
    px(ctx, 2, y + 9, '#734d2c', TILE - 4, 2);
    px(ctx, 6, y + 5, '#3b2413', 2, 2);
    px(ctx, TILE - 8, y + 5, '#3b2413', 2, 2);
  }
  roundedPill(ctx, 1, 1, 9, 9, 2, '#5c391e');
  px(ctx, 3, 2, '#c99766', 5, 3);
  roundedPill(ctx, TILE - 10, 1, 9, 9, 2, '#5c391e');
  px(ctx, TILE - 8, 2, '#c99766', 5, 3);
  return c;
}

function buildCliffTile(v) {
  const { c, ctx } = makeCanvas(TILE, TILE);
  px(ctx, 0, 0, '#5a564f', TILE, TILE);
  roundedPill(ctx, 1, 12, 30, 24, 4, '#7d776d');
  px(ctx, 4, 14, '#9b9589', 22, 3);
  px(ctx, 3, 33, '#4c4842', 26, 3);
  roundedPill(ctx, 33, 14, 30, 26, 4, '#736d63');
  px(ctx, 36, 16, '#928c80', 22, 3);
  px(ctx, 35, 37, '#46423c', 26, 3);
  roundedPill(ctx, 4, 38, 28, 24, 4, '#69635a');
  px(ctx, 7, 40, '#857f74', 20, 2);
  roundedPill(ctx, 34, 42, 28, 20, 4, '#625d54');
  px(ctx, 37, 44, '#7d776d', 20, 2);

  px(ctx, 0, 0, '#4f9147', TILE, 12);
  px(ctx, 0, 0, '#66ab59', TILE, 5);
  for (let x = 0; x < TILE; x += 8) {
    const hang = 4 + Math.floor(hash2(v, x, 503) * 8);
    roundedPill(ctx, x, 8, 9, hang, 3, '#45803e');
    px(ctx, x + 2, 9, '#62a655', 4, 2);
  }
  return c;
}

// Irregular, tapered organic grass/dirt transition strips (3 varied variants per side — zero scalloped bumper look!)
function buildOrganicEdge(dir, variant, fillCol, hiCol, shadowCol) {
  const { c, ctx } = makeCanvas(TILE, TILE);
  const drawTuft = (x, y, rx, ry) => {
    if (shadowCol) pixelEllipse(ctx, x, y + 1, rx, ry, shadowCol);
    pixelEllipse(ctx, x, y, rx, ry, fillCol);
    if (hiCol && rx >= 4) pixelEllipse(ctx, x, y - 1, Math.max(2, rx - 2), Math.max(1, ry - 2), hiCol);
  };
  for (let i = 0; i < 9; i++) {
    const pos = Math.round(i * 7.5 + hash2(variant, i, 601) * 4);
    const reach = 4 + Math.floor(hash2(variant, i, 613) * 7);
    const spread = 5 + Math.floor(hash2(variant, i, 619) * 5);
    if (dir === 'N') drawTuft(pos, 1, spread, reach);
    else if (dir === 'S') drawTuft(pos, TILE - 1, spread, reach);
    else if (dir === 'W') drawTuft(1, pos, reach, spread);
    else drawTuft(TILE - 1, pos, reach, spread);
  }
  return c;
}

function buildShoreFoam(dir, frame) {
  const { c, ctx } = makeCanvas(TILE, TILE);
  const wave = frame % 2 === 0 ? 0 : 2;
  const colSand = '#d6ba88';
  const colFoam = 'rgba(232, 248, 255, 0.85)';
  const colShallow = 'rgba(103, 214, 240, 0.45)';
  if (dir === 'N') {
    px(ctx, 0, 0, colSand, TILE, 5);
    for (let x = 4; x < TILE; x += 12) {
      pixelEllipse(ctx, x, 6 + wave, 8, 3, colShallow);
      px(ctx, x - 4, 5 + wave, colFoam, 8, 2);
    }
  } else if (dir === 'S') {
    px(ctx, 0, TILE - 5, colSand, TILE, 5);
    for (let x = 4; x < TILE; x += 12) {
      pixelEllipse(ctx, x, TILE - 6 - wave, 8, 3, colShallow);
      px(ctx, x - 4, TILE - 7 - wave, colFoam, 8, 2);
    }
  } else if (dir === 'W') {
    px(ctx, 0, 0, colSand, 5, TILE);
    for (let y = 4; y < TILE; y += 12) {
      pixelEllipse(ctx, 6 + wave, y, 3, 8, colShallow);
      px(ctx, 5 + wave, y - 4, colFoam, 2, 8);
    }
  } else if (dir === 'E') {
    px(ctx, TILE - 5, 0, colSand, 5, TILE);
    for (let y = 4; y < TILE; y += 12) {
      pixelEllipse(ctx, TILE - 6 - wave, y, 3, 8, colShallow);
      px(ctx, TILE - 7 - wave, y - 4, colFoam, 2, 8);
    }
  }
  return c;
}

let CACHED_ATLAS = null;

export function getTerrainAtlas() {
  if (CACHED_ATLAS) return CACHED_ATLAS;
  const dirs = ['N', 'S', 'E', 'W'];
  const grassEdge = { N: [], S: [], E: [], W: [] };
  const briarEdge = { N: [], S: [], E: [], W: [] };
  const dirtEdge  = { N: [], S: [], E: [], W: [] };
  const shoreFoam = { N: [], S: [], E: [], W: [] };

  for (const d of dirs) {
    for (let v = 0; v < 3; v++) {
      grassEdge[d].push(buildOrganicEdge(d, v, '#5ca34f', '#6cb35d', 'rgba(30, 58, 26, 0.2)'));
      briarEdge[d].push(buildOrganicEdge(d, v, '#467a44', '#558c52', 'rgba(20, 44, 22, 0.22)'));
      dirtEdge[d].push(buildOrganicEdge(d, v, '#b58e62', '#c7a074', 'rgba(65, 42, 20, 0.18)'));
    }
    for (let f = 0; f < 4; f++) {
      shoreFoam[d].push(buildShoreFoam(d, f));
    }
  }

  CACHED_ATLAS = {
    grass: buildGrassMacro(false),
    briar: buildGrassMacro(true),
    cobble: buildCobbleMacro(),
    dirt: buildDirtMacro(),
    quarry: buildQuarryMacro(),
    ruin: buildRuinMacro(),
    sand: buildSandMacro(),
    water: [0, 1, 2, 3].map((f) => buildWaterFrame(f)),
    bridgeH: buildBridgeTile(false),
    bridgeV: buildBridgeTile(true),
    dock: buildDockTile(),
    cliff: [0, 1, 2].map((v) => buildCliffTile(v)),
    edges: { grass: grassEdge, briar: briarEdge, dirt: dirtEdge },
    shoreFoam
  };
  return CACHED_ATLAS;
}

export function drawTile64(ctx, tileChar, tx, ty, mapGrid, animFrame) {
  const atlas = getTerrainAtlas();
  const x = tx * TILE;
  const y = ty * TILE;
  const sx = (tx % 2) * TILE;
  const sy = (ty % 2) * TILE;

  // Draw from 128x128 seamless 2x2 macro sheet where applicable!
  switch (tileChar) {
    case 'G': ctx.drawImage(atlas.grass,  sx, sy, TILE, TILE, x, y, TILE, TILE); break;
    case 'B': ctx.drawImage(atlas.briar,  sx, sy, TILE, TILE, x, y, TILE, TILE); break;
    case 'C': ctx.drawImage(atlas.cobble, sx, sy, TILE, TILE, x, y, TILE, TILE); break;
    case 'D': ctx.drawImage(atlas.dirt,   sx, sy, TILE, TILE, x, y, TILE, TILE); break;
    case 'Q': ctx.drawImage(atlas.quarry, sx, sy, TILE, TILE, x, y, TILE, TILE); break;
    case 'R': ctx.drawImage(atlas.ruin,   sx, sy, TILE, TILE, x, y, TILE, TILE); break;
    case 'S': ctx.drawImage(atlas.sand,   sx, sy, TILE, TILE, x, y, TILE, TILE); break;
    case 'W': ctx.drawImage(atlas.water[animFrame % 4], x, y); break;
    case 'H': ctx.drawImage(atlas.bridgeH, x, y); break;
    case 'V': ctx.drawImage(atlas.bridgeV, x, y); break;
    case 'K': ctx.drawImage(atlas.dock, x, y); break;
    case 'M': ctx.drawImage(atlas.cliff[Math.floor(hash2(tx, ty, 7) * 3)], x, y); break;
    default:  ctx.drawImage(atlas.grass, sx, sy, TILE, TILE, x, y, TILE, TILE); break;
  }

  // Seamless irregular autotile edges across neighboring tiles
  const rows = mapGrid.length;
  const cols = mapGrid[0].length;
  const at = (nx, ny) => (ny >= 0 && ny < rows && nx >= 0 && nx < cols ? mapGrid[ny][nx] : tileChar);

  const nN = at(tx, ty - 1);
  const nS = at(tx, ty + 1);
  const nW = at(tx - 1, ty);
  const nE = at(tx + 1, ty);
  const ev = Math.floor(hash2(tx, ty, 83) * 3);

  if (tileChar === 'C' || tileChar === 'D' || tileChar === 'S' || tileChar === 'Q' || tileChar === 'R') {
    const check = (dir, neighbor) => {
      if (neighbor === 'G') ctx.drawImage(atlas.edges.grass[dir][ev], x, y);
      else if (neighbor === 'B') ctx.drawImage(atlas.edges.briar[dir][ev], x, y);
      else if (neighbor === 'D' && (tileChar === 'C' || tileChar === 'Q' || tileChar === 'R')) {
        ctx.drawImage(atlas.edges.dirt[dir][ev], x, y);
      }
    };
    check('N', nN);
    check('S', nS);
    check('W', nW);
    check('E', nE);
  }

  if (tileChar === 'W') {
    const isLand = (ch) => ch !== 'W' && ch !== 'H' && ch !== 'V' && ch !== 'K';
    if (isLand(nN)) ctx.drawImage(atlas.shoreFoam.N[animFrame % 4], x, y);
    if (isLand(nS)) ctx.drawImage(atlas.shoreFoam.S[animFrame % 4], x, y);
    if (isLand(nW)) ctx.drawImage(atlas.shoreFoam.W[animFrame % 4], x, y);
    if (isLand(nE)) ctx.drawImage(atlas.shoreFoam.E[animFrame % 4], x, y);
  }

  if (nN === 'M' && tileChar !== 'M') {
    ctx.fillStyle = 'rgba(20, 26, 20, 0.24)';
    ctx.fillRect(x, y, TILE, 10);
    ctx.fillStyle = 'rgba(20, 26, 20, 0.12)';
    ctx.fillRect(x, y + 10, TILE, 8);
  }
}

// Sculpted Sunbrook Town Square Compass Rose mosaic rendered softly around the Fountain!
export function drawTownPlazaMedallion(ctx, cx, cy) {
  ctx.save();
  ctx.strokeStyle = 'rgba(130, 118, 96, 0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 108, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(214, 198, 165, 0.32)';
  ctx.beginPath();
  ctx.arc(cx, cy, 104, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(180, 148, 88, 0.42)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 86, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle 4-point Valenhold stone sunray inlay
  ctx.fillStyle = 'rgba(180, 148, 88, 0.28)';
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((i * Math.PI) / 2);
    ctx.beginPath();
    ctx.moveTo(-12, -74);
    ctx.lineTo(0, -104);
    ctx.lineTo(12, -74);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
