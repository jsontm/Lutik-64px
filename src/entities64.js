// Lutik 64px Vertical Slice — Animated 64px/96px Monsters, Resource Nodes, Loot Bags & 8-Way Golden Pup

import { makeCanvas, pixelEllipse, px, roundedPill } from './tiles64.js';
import { getPropSprites } from './buildings64.js';

function shadedPill(ctx, x, y, w, h, r, mid, hi, sh, out) {
  roundedPill(ctx, x, y, w, h, r, out);
  roundedPill(ctx, x + 1, y + 1, w - 2, h - 2, Math.max(0, r - 1), mid);
  if (hi && w >= 6 && h >= 4) px(ctx, x + 2, y + 1, hi, Math.max(2, w - 5), 2);
  if (sh && w >= 6 && h >= 4) px(ctx, x + 2, y + h - 3, sh, Math.max(2, w - 4), 2);
}

// =========================================================================
// 1. RESOURCE NODES (Active + Depleted Respawn States)
// =========================================================================
function buildOreNode(isIron, depleted) {
  const { c, ctx } = makeCanvas(78, 72);
  pixelEllipse(ctx, 39, 59, 28, 10, 'rgba(16, 20, 24, 0.3)');
  if (depleted) {
    pixelEllipse(ctx, 32, 54, 14, 7, '#3f444a');
    pixelEllipse(ctx, 32, 52, 12, 5, '#6e757d');
    pixelEllipse(ctx, 47, 56, 11, 6, '#3f444a');
    pixelEllipse(ctx, 47, 54, 9, 4, '#838b94');
    return c;
  }

  // Faceted craggy limestone/granite rock mound (multi-peak organic silhouette!)
  const peaks = [
    [25, 48, 18, 13], [52, 49, 17, 12], [38, 42, 22, 16], [33, 32, 15, 13], [46, 36, 13, 11]
  ];
  for (const [x, y, rx, ry] of peaks) pixelEllipse(ctx, x, y, rx + 2, ry + 2, '#1f252b');
  for (const [x, y, rx, ry] of peaks) pixelEllipse(ctx, x, y + 1, rx, ry, '#4e5660');
  for (const [x, y, rx, ry] of peaks) pixelEllipse(ctx, x - 2, y - 2, Math.max(4, rx - 4), Math.max(3, ry - 4), '#6c7580');
  pixelEllipse(ctx, 31, 27, 9, 5, '#8f9aa6');

  // Protruding faceted Copper or Silver-Iron mineral crystal spikes!
  const vOut = isIron ? '#1e293b' : '#4a1b06';
  const vSh  = isIron ? '#64748b' : '#b44816';
  const vMid = isIron ? '#cbd5e1' : '#ea7a2b';
  const vHi  = isIron ? '#ffffff' : '#fed7aa';

  const drawCrystal = (cx, cy, w, h, tilt = 0) => {
    for (let r = 0; r < h; r++) {
      const f = r / Math.max(1, h - 1);
      const rw = Math.max(2, Math.round(w * (0.35 + Math.sin(f * Math.PI * 0.78) * 0.85)));
      const rx = Math.round(cx + tilt * (h - r) * 0.25 - rw * 0.5);
      const ry = Math.round(cy - h + r);
      px(ctx, rx - 1, ry, vOut, rw + 2, 1);
      px(ctx, rx, ry, r < h * 0.35 ? vHi : r < h * 0.7 ? vMid : vSh, rw, 1);
      if (rw >= 4 && r > 1 && r < h - 2) px(ctx, rx + 1, ry, vHi, 2, 1);
    }
  };
  drawCrystal(24, 44, 10, 14, -1.2);
  drawCrystal(38, 34, 12, 17, 0.2);
  drawCrystal(51, 44, 11, 14, 1.3);
  drawCrystal(33, 52, 9, 10, -0.4);
  return c;
}

function buildStump() {
  const { c, ctx } = makeCanvas(72, 64);
  pixelEllipse(ctx, 36, 48, 22, 9, 'rgba(18, 24, 18, 0.28)');
  shadedPill(ctx, 20, 28, 32, 22, 5, '#704525', '#966138', '#472913', '#241207');
  pixelEllipse(ctx, 36, 30, 15, 7, '#241207');
  pixelEllipse(ctx, 36, 30, 13, 5, '#d6ae78');
  pixelEllipse(ctx, 36, 30, 8, 3, '#b58751');
  pixelEllipse(ctx, 36, 30, 3, 1, '#7c502b');
  return c;
}

function buildSunleafHerb(depleted) {
  const { c, ctx } = makeCanvas(64, 64);
  pixelEllipse(ctx, 32, 49, 18, 7, 'rgba(16, 32, 18, 0.22)');
  if (depleted) {
    pixelEllipse(ctx, 32, 46, 8, 4, '#2f6e38');
    px(ctx, 30, 40, '#4ade80', 4, 5);
    return c;
  }
  // Lush golden-tipped Sunleaf botanical cluster
  const fronds = [
    [20, 42, 11, 6], [44, 42, 11, 6], [32, 45, 13, 6],
    [24, 34, 10, 7], [40, 34, 10, 7], [32, 29, 10, 8]
  ];
  for (const [fx, fy, rx, ry] of fronds) {
    pixelEllipse(ctx, fx, fy, rx + 1, ry + 1, '#143d1d');
    pixelEllipse(ctx, fx, fy, rx, ry, '#287a3b');
    pixelEllipse(ctx, fx - 1, fy - 2, Math.max(3, rx - 3), Math.max(2, ry - 3), '#4ade80');
  }
  // Radiant Sunleaf blossoms
  const blooms = [[23, 28], [32, 22], [41, 29], [31, 37]];
  for (const [bx, by] of blooms) {
    pixelEllipse(ctx, bx, by, 4, 4, '#b45309');
    pixelEllipse(ctx, bx, by, 3, 3, '#facc15');
    px(ctx, bx - 1, by - 1, '#fffbeb', 2, 2);
  }
  return c;
}

let NODE_SPRITES = null;
export function getResourceSprites() {
  if (NODE_SPRITES) return NODE_SPRITES;
  const props = getPropSprites();
  NODE_SPRITES = {
    copper_ore: { active: buildOreNode(false, false), depleted: buildOreNode(false, true) },
    iron_ore:   { active: buildOreNode(true, false),  depleted: buildOreNode(true, true) },
    timber_oak: { active: props.tree_oak,             depleted: buildStump() },
    timber_birch: { active: props.tree_birch,         depleted: buildStump() },
    sunleaf_herb: { active: buildSunleafHerb(false),  depleted: buildSunleafHerb(true) }
  };
  return NODE_SPRITES;
}

export function drawFishingShoal64(ctx, x, y, time, depleted) {
  if (depleted) return;
  ctx.save();
  const pulse = (time * 1.4) % 1;
  ctx.strokeStyle = `rgba(224, 242, 254, ${(1 - pulse) * 0.7})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x, y, 8 + pulse * 18, 4 + pulse * 8, 0, 0, Math.PI * 2);
  ctx.stroke();

  const pulse2 = (time * 1.4 + 0.5) % 1;
  ctx.strokeStyle = `rgba(186, 230, 253, ${(1 - pulse2) * 0.55})`;
  ctx.beginPath();
  ctx.ellipse(x + 4, y - 2, 6 + pulse2 * 14, 3 + pulse2 * 6, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Darting silver brook trout silhouettes beneath surface
  const angle = time * 1.6;
  const fx = x + Math.cos(angle) * 10;
  const fy = y + Math.sin(angle) * 4;
  ctx.fillStyle = 'rgba(20, 62, 86, 0.65)';
  ctx.fillRect(Math.round(fx - 5), Math.round(fy - 1), 9, 3);
  ctx.fillStyle = 'rgba(186, 230, 253, 0.75)';
  ctx.fillRect(Math.round(fx - 3), Math.round(fy - 1), 4, 2);
  ctx.restore();
}

// =========================================================================
// 2. NATIVE 64PX / 96PX ANIMATED MONSTERS (Real pixel craft + articulated legs!)
// =========================================================================
const MONSTER_CACHE = new Map();

export function drawMonster64(ctx, mon, time) {
  const isBoss = mon.kind === 'warden';
  const frame = Math.floor(time * (mon.state === 'chase' ? 8 : 4) + mon.seed) % 4;
  const flip = mon.vx < -4 ? -1 : mon.vx > 4 ? 1 : (mon.facingFlip || 1);
  mon.facingFlip = flip;
  const attacking = mon.attackAnimTimer > 0;
  const key = `${mon.kind}|${frame}|${attacking ? 1 : 0}`;

  let sprite = MONSTER_CACHE.get(key);
  if (!sprite) {
    if (mon.kind === 'slime') sprite = buildSlimeFrame(frame, attacking);
    else if (mon.kind === 'wolf') sprite = buildWolfFrame(frame, attacking);
    else if (mon.kind === 'boar') sprite = buildBoarFrame(frame, attacking);
    else sprite = buildWardenFrame(frame, attacking);
    MONSTER_CACHE.set(key, sprite);
  }

  ctx.save();
  ctx.translate(Math.round(mon.x), Math.round(mon.y));

  // Soft ground shadow
  ctx.fillStyle = 'rgba(12, 18, 16, 0.34)';
  ctx.beginPath();
  ctx.ellipse(0, 2, isBoss ? 38 : 22, isBoss ? 13 : 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Boss mystical rune ground aura
  if (isBoss) {
    const a = 0.25 + Math.sin(time * 3.5) * 0.12;
    ctx.strokeStyle = `rgba(250, 204, 21, ${a})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 42, 16, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.scale(flip, 1);
  if (mon.hitFlash > 0) {
    ctx.filter = 'brightness(2.2) saturate(0.4)';
  }
  const footOffset = isBoss ? 102 : 66;
  ctx.drawImage(sprite, -Math.round(sprite.width * 0.5), -footOffset);
  ctx.restore();
}

function buildSlimeFrame(frame, attacking) {
  const { c, ctx } = makeCanvas(72, 72);
  const squish = attacking ? 5 : frame === 1 ? -4 : frame === 3 ? 3 : 0;
  const jumpY = attacking ? -6 : frame === 1 ? -6 : 0;
  const rx = 21 + Math.round(squish * 0.7);
  const ry = 17 - Math.round(squish * 0.6);
  const cy = 50 + jumpY + Math.round(squish * 0.5);

  // Translucent emerald jelly dome
  pixelEllipse(ctx, 36, cy, rx + 2, ry + 2, '#0b3d20');
  pixelEllipse(ctx, 36, cy, rx, ry, '#1ea853');
  pixelEllipse(ctx, 35, cy - 2, rx - 3, ry - 4, '#34d36b');
  pixelEllipse(ctx, 31, cy - 7, Math.max(4, rx - 11), Math.max(3, ry - 11), '#86efac');
  // Glossy specular shine arc
  roundedPill(ctx, 24, cy - ry + 4, 8, 4, 2, '#ecfdf5');
  px(ctx, 21, cy - ry + 9, '#dcfce7', 3, 3);
  // Suspended jelly bubble inside
  px(ctx, 44, cy + 3, '#a7f3d0', 3, 3);
  px(ctx, 26, cy + 6, '#15803d', 4, 3);

  // Mischievous RPG Slime eyes + smirk
  px(ctx, 29, cy - 1, '#092112', 4, 5);
  px(ctx, 30, cy, '#ffffff', 2, 2);
  px(ctx, 41, cy - 1, '#092112', 4, 5);
  px(ctx, 42, cy, '#ffffff', 2, 2);
  if (attacking) {
    px(ctx, 33, cy + 6, '#092112', 8, 3);
  }
  return c;
}

function buildWolfFrame(frame, attacking) {
  const { c, ctx } = makeCanvas(80, 74);
  const rad = (frame / 4) * Math.PI * 2;
  const stride = Math.round(Math.sin(rad) * 5);
  const bob = attacking ? -3 : Math.round(Math.abs(Math.cos(rad)) * -2);
  const by = 40 + bob;

  // Bushy wagging tail (left/rear)
  const tailY = by - 2 + (frame % 2 === 0 ? -2 : 1);
  shadedPill(ctx, 8, tailY, 16, 8, 4, '#64748b', '#cbd5e1', '#334155', '#181e29');
  px(ctx, 9, tailY + 2, '#f1f5f9', 6, 4);

  // Back pair of articulated legs (opposite phase!)
  shadedPill(ctx, 22 - stride, by + 11, 7, 16, 3, '#475569', '#64748b', '#1e293b', '#0f172a');
  shadedPill(ctx, 44 + stride, by + 11, 7, 16, 3, '#475569', '#64748b', '#1e293b', '#0f172a');

  // Sleek muscular lupine body + cream underbelly + silver ruff
  shadedPill(ctx, 18, by - 4, 38, 19, 8, '#64748b', '#94a3b8', '#334155', '#141a24');
  roundedPill(ctx, 24, by + 7, 26, 7, 3, '#cbd5e1');
  // Thick shoulder ruff fur
  pixelEllipse(ctx, 49, by + 2, 11, 11, '#141a24');
  pixelEllipse(ctx, 49, by + 2, 9, 9, '#94a3b8');
  pixelEllipse(ctx, 48, by, 6, 5, '#e2e8f0');

  // Front pair of articulated legs
  shadedPill(ctx, 20 + stride, by + 12, 7, 16, 3, '#64748b', '#94a3b8', '#334155', '#0f172a');
  shadedPill(ctx, 46 - stride, by + 12, 7, 16, 3, '#64748b', '#94a3b8', '#334155', '#0f172a');
  // Paws
  px(ctx, 22 + stride, by + 26, '#e2e8f0', 5, 2);
  px(ctx, 48 - stride, by + 26, '#e2e8f0', 5, 2);

  // Fierce sculpted wolf head + pointed ears + glowing amber eye + snout
  const hx = 52 + (attacking ? 4 : 0);
  const hy = by - 12 + (attacking ? 2 : 0);
  // Pointed ears
  shadedPill(ctx, hx - 1, hy - 7, 6, 9, 2, '#475569', '#94a3b8', '#1e293b', '#0f172a');
  shadedPill(ctx, hx + 6, hy - 8, 6, 10, 2, '#64748b', '#cbd5e1', '#334155', '#0f172a');
  px(ctx, hx + 8, hy - 5, '#fda4af', 2, 4);
  // Cranium & extended muzzle
  shadedPill(ctx, hx - 2, hy, 18, 15, 6, '#64748b', '#cbd5e1', '#334155', '#0f172a');
  shadedPill(ctx, hx + 11, hy + 5, 11, 8, 3, '#94a3b8', '#e2e8f0', '#475569', '#0f172a');
  px(ctx, hx + 20, hy + 6, '#0f172a', 3, 3); // black nose
  // Fierce glowing amber eye
  px(ctx, hx + 8, hy + 4, '#f59e0b', 4, 3);
  px(ctx, hx + 10, hy + 4, '#fef08a', 2, 2);
  if (attacking) {
    // Snarling ivory fangs!
    px(ctx, hx + 13, hy + 11, '#7f1d1d', 7, 4);
    px(ctx, hx + 14, hy + 11, '#ffffff', 2, 2);
    px(ctx, hx + 18, hy + 11, '#ffffff', 2, 2);
  }
  return c;
}

function buildBoarFrame(frame, attacking) {
  const { c, ctx } = makeCanvas(80, 74);
  const rad = (frame / 4) * Math.PI * 2;
  const stride = Math.round(Math.sin(rad) * 4);
  const bob = attacking ? 2 : Math.round(Math.abs(Math.cos(rad)) * -2);
  const by = 40 + bob;

  // Short curly tail
  px(ctx, 11, by + 2, '#3b1e0e', 6, 3);
  px(ctx, 10, by - 1, '#5c3119', 4, 3);

  // Back trot legs
  shadedPill(ctx, 22 - stride, by + 13, 8, 14, 3, '#452312', '#6e3a1f', '#291308', '#170a04');
  shadedPill(ctx, 44 + stride, by + 13, 8, 14, 3, '#452312', '#6e3a1f', '#291308', '#170a04');

  // Heavy barrel-chested russet boar torso
  shadedPill(ctx, 15, by - 7, 46, 26, 11, '#733e22', '#9e5a34', '#472412', '#1f0e06');
  // Bristled mohawk ridge + emerald Briar Moss blanket across shoulder!
  pixelEllipse(ctx, 38, by - 6, 16, 6, '#1c4f26');
  pixelEllipse(ctx, 37, by - 7, 13, 4, '#448f48');
  pixelEllipse(ctx, 34, by - 8, 7, 2, '#86efac');

  // Front trot legs with dark hooves
  shadedPill(ctx, 19 + stride, by + 14, 8, 13, 3, '#63341c', '#8a4c2b', '#381c0d', '#170a04');
  shadedPill(ctx, 47 - stride, by + 14, 8, 13, 3, '#63341c', '#8a4c2b', '#381c0d', '#170a04');
  px(ctx, 20 + stride, by + 25, '#1e293b', 6, 3);
  px(ctx, 48 - stride, by + 25, '#1e293b', 6, 3);

  // Snout, fiery eye & curved ivory tusks
  const hx = 52 + (attacking ? 4 : 0);
  const hy = by - 1 + (attacking ? 3 : 0);
  shadedPill(ctx, hx - 2, hy - 3, 18, 16, 6, '#63341c', '#8f4f2c', '#3d1e0e', '#1c0c05');
  shadedPill(ctx, hx + 12, hy + 4, 8, 9, 3, '#d98a7c', '#f5b8ad', '#a85a4d', '#3b1510');
  px(ctx, hx + 15, hy + 6, '#3b1510', 2, 2);
  px(ctx, hx + 18, hy + 6, '#3b1510', 2, 2);
  // Curved ivory tusks!
  px(ctx, hx + 11, hy + 8, '#fefce8', 4, 3);
  px(ctx, hx + 13, hy + 4, '#ffffff', 3, 5);
  px(ctx, hx + 14, hy + 2, '#ffffff', 2, 3);
  // Fierce red-amber eye
  px(ctx, hx + 6, hy + 1, '#ef4444', 4, 3);
  px(ctx, hx + 8, hy + 1, '#fef08a', 2, 1);

  return c;
}

function buildWardenFrame(frame, attacking) {
  // Towering 116x118 Mini-Boss: Hollow Briar Warden (sculpted organic ancient forest colossus!)
  const { c, ctx } = makeCanvas(116, 118);
  const bob = attacking ? -4 : frame === 1 || frame === 2 ? -2 : 0;
  const sway = frame === 1 ? -2 : frame === 3 ? 2 : 0;
  const cx = 58;
  const cy = 60 + bob;

  // Sculpted flared tree-root legs gripping the earth
  const drawRootLeg = (lx) => {
    pixelEllipse(ctx, lx, cy + 44, 13, 6, '#1a0e06');
    pixelEllipse(ctx, lx, cy + 43, 11, 5, '#593b23');
    shadedPill(ctx, lx - 8, cy + 18, 16, 26, 7, '#4f3420', '#7a5435', '#2e1d10', '#170d06');
    pixelEllipse(ctx, lx - 2, cy + 28, 7, 4, '#2f7a3c');
    pixelEllipse(ctx, lx - 3, cy + 27, 4, 2, '#5cb85c');
  };
  drawRootLeg(cx - 15);
  drawRootLeg(cx + 15);

  // Tapered organic gnarled heartwood torso (wide broad bark shoulders -> tapering waist!)
  for (let r = 0; r < 42; r++) {
    const f = r / 41;
    const hw = Math.round(27 - f * 9 + Math.sin(f * Math.PI) * 5);
    const y = cy - 18 + r;
    px(ctx, cx - hw - 2, y, '#1a0f07', hw * 2 + 4, 1);
    px(ctx, cx - hw, y, r < 8 ? '#7a5233' : r > 33 ? '#3b2414' : '#5e3e26', hw * 2, 1);
    // Vertical bark grain ridges
    if (hw > 10) {
      px(ctx, cx - hw + 4, y, '#3d2616', 2, 1);
      px(ctx, cx + hw - 6, y, '#3d2616', 2, 1);
      px(ctx, cx - Math.round(hw * 0.45), y, '#855b3a', 2, 1);
    }
  }

  // Lush multi-lobe living moss & fern mantle draped organically over shoulders
  const mossLobes = [
    [cx - 24, cy - 16, 15, 10], [cx - 12, cy - 20, 12, 9],
    [cx + 24, cy - 16, 15, 10], [cx + 12, cy - 20, 12, 9]
  ];
  for (const [mx, my, rx, ry] of mossLobes) pixelEllipse(ctx, mx, my, rx + 2, ry + 2, '#13361a');
  for (const [mx, my, rx, ry] of mossLobes) pixelEllipse(ctx, mx, my + 1, rx, ry, '#286934');
  for (const [mx, my, rx, ry] of mossLobes) pixelEllipse(ctx, mx - 2, my - 2, Math.max(4, rx - 4), Math.max(3, ry - 3), '#4da356');
  pixelEllipse(ctx, cx - 22, cy - 19, 6, 3, '#86efac');
  pixelEllipse(ctx, cx + 20, cy - 19, 6, 3, '#86efac');

  // Radiant Golden-Amber Heartwood Core + glowing bark fissures!
  pixelEllipse(ctx, cx, cy + 2, 13, 14, '#78350f');
  pixelEllipse(ctx, cx, cy + 2, 10, 11, '#ea580c');
  pixelEllipse(ctx, cx, cy + 1, 7, 8, '#facc15');
  pixelEllipse(ctx, cx - 1, cy - 1, 4, 5, '#fffbeb');
  px(ctx, cx - 16, cy + 1, '#f59e0b', 5, 2);
  px(ctx, cx + 11, cy + 1, '#f59e0b', 5, 2);

  // Massive Gnarled Vine-Wrapped Stone & Root Arms/Gauntlets!
  const armLift = attacking ? -15 : sway;
  const drawRootArm = (side) => {
    const dir = side;
    const ax = cx + dir * 32;
    const ay = cy - 4 + (dir < 0 ? armLift : -armLift);
    // Upper vine-bark shoulder & forearm
    pixelEllipse(ctx, ax, ay, 11, 13, '#1a0e06');
    pixelEllipse(ctx, ax, ay, 9, 11, '#614128');
    pixelEllipse(ctx, ax - 2, ay - 3, 5, 6, '#875c3a');
    // Massive mossy stone fist
    pixelEllipse(ctx, ax + dir * 3, ay + 18, 13, 12, '#1a0e06');
    pixelEllipse(ctx, ax + dir * 3, ay + 18, 11, 10, '#5a615d');
    pixelEllipse(ctx, ax + dir * 2, ay + 15, 7, 6, '#838c87');
    // Glowing emerald rune knuckles
    px(ctx, ax + dir * 3 - 5, ay + 18, '#22c55e', 10, 4);
    px(ctx, ax + dir * 3 - 3, ay + 19, '#bbf7d0', 6, 2);
  };
  drawRootArm(-1);
  drawRootArm(1);

  // Sculpted Horned Wooden Mask-Head & Towering Branching Stag Antler Crown!
  // Dramatic wide curved antlers rising cleanly ABOVE head
  for (const dir of [-1, 1]) {
    const ax = cx + dir * 10;
    // Main antler sweep outward & upward
    for (let s = 0; s < 22; s++) {
      const f = s / 21;
      const bx = Math.round(ax + dir * (f * 20 + Math.sin(f * Math.PI) * 5));
      const by = Math.round(cy - 32 - f * 20);
      const thick = f < 0.5 ? 5 : 4;
      px(ctx, bx - 1, by - 1, '#29170b', thick + 2, thick + 2);
      px(ctx, bx, by, f > 0.65 ? '#e7dec8' : '#855c3a', thick, thick);
    }
    // Inner antler tines
    px(ctx, ax + dir * 11, cy - 52, '#29170b', 6, 12);
    px(ctx, ax + dir * 12, cy - 51, '#d6cbb0', 4, 10);
    // Glowing emerald spirit blossoms sprouting on antler tips!
    pixelEllipse(ctx, ax + dir * 22, cy - 52, 6, 5, '#15803d');
    pixelEllipse(ctx, ax + dir * 22, cy - 53, 4, 3, '#4ade80');
    px(ctx, ax + dir * 21, cy - 54, '#fef08a', 2, 2);
  }

  // Tapered carved skull-bark helm face
  pixelEllipse(ctx, cx, cy - 26, 14, 13, '#1a0f07');
  pixelEllipse(ctx, cx, cy - 26, 12, 11, '#6e4a2e');
  pixelEllipse(ctx, cx - 2, cy - 29, 8, 6, '#966843');
  // Mossy brow crown
  pixelEllipse(ctx, cx, cy - 35, 11, 5, '#2f7a3c');
  pixelEllipse(ctx, cx - 1, cy - 36, 7, 3, '#62b55c');
  // Piercing radiant amber boss eyes
  px(ctx, cx - 8, cy - 26, '#f59e0b', 6, 4);
  px(ctx, cx - 7, cy - 26, '#fffbeb', 3, 2);
  px(ctx, cx + 2, cy - 26, '#f59e0b', 6, 4);
  px(ctx, cx + 3, cy - 26, '#fffbeb', 3, 2);

  return c;
}

// =========================================================================
// 3. GLOWING LOOT BAG & RARITY BEAM
// =========================================================================
export function drawLootBag64(ctx, bag, time) {
  const bob = Math.sin(time * 4 + bag.id) * 2.5;
  const x = Math.round(bag.x);
  const y = Math.round(bag.y + bob);

  const rarityCols = {
    common:   { beam: 'rgba(226, 232, 240, 0.25)', rim: '#e2e8f0' },
    uncommon: { beam: 'rgba(74, 222, 128, 0.34)',  rim: '#4ade80' },
    rare:     { beam: 'rgba(56, 189, 248, 0.42)',  rim: '#38bdf8' },
    epic:     { beam: 'rgba(192, 132, 252, 0.50)', rim: '#c084fc' }
  };
  const rc = rarityCols[bag.rarity] || rarityCols.common;

  ctx.save();
  // Vertical rarity light pillar for rare/epic/uncommon drops
  if (bag.rarity !== 'common') {
    const grad = ctx.createLinearGradient(x, y - 58, x, y + 6);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(1, rc.beam);
    ctx.fillStyle = grad;
    ctx.fillRect(x - 10, y - 58, 20, 62);
  }
  // Ground shadow
  ctx.fillStyle = 'rgba(12, 16, 20, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x, Math.round(bag.y) + 5, 11, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hand-tied leather adventurer pouch
  shadedPill(ctx, x - 9, y - 10, 18, 16, 6, '#9c6334', '#c98d57', '#5e3819', '#241207');
  px(ctx, x - 5, y - 13, '#784824', 10, 4);
  px(ctx, x - 6, y - 9, '#eab308', 12, 2); // gold drawstring
  px(ctx, x - 2, y - 5, rc.rim, 4, 4);    // rarity gem clasp
  ctx.restore();
}

// =========================================================================
// 4. 64PX 8-WAY GOLDEN COMPANION PUP (Full 8-direction articulated 4-leg trot!)
// =========================================================================
const PUP_CACHE = new Map();

export function drawCompanionPup64(ctx, pup, time) {
  const step = pup.moving ? Math.floor(time * 10) % 4 : (Math.floor(time * 2.2) % 2);
  const mode = pup.moving ? `walk${step}` : `idle${step}`;
  const viewInfo = pupDirToView(pup.dir);
  const key = `${viewInfo.view}|${mode}`;

  let sprite = PUP_CACHE.get(key);
  if (!sprite) {
    sprite = buildGoldenPupSprite(viewInfo.view, mode);
    PUP_CACHE.set(key, sprite);
  }

  ctx.save();
  ctx.translate(Math.round(pup.x), Math.round(pup.y));
  ctx.fillStyle = 'rgba(15, 22, 18, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.scale(viewInfo.flip, 1);
  ctx.drawImage(sprite, -28, -46);
  ctx.restore();
}

function pupDirToView(dir) {
  switch (dir) {
    case 'N':  return { view: 'back',       flip: 1 };
    case 'NE': return { view: 'back_diag',  flip: 1 };
    case 'NW': return { view: 'back_diag',  flip: -1 };
    case 'E':  return { view: 'side',       flip: 1 };
    case 'W':  return { view: 'side',       flip: -1 };
    case 'SE': return { view: 'front_diag', flip: 1 };
    case 'SW': return { view: 'front_diag', flip: -1 };
    case 'S':
    default:   return { view: 'front',      flip: 1 };
  }
}

function buildGoldenPupSprite(view, mode) {
  const { c, ctx } = makeCanvas(56, 56);
  const isWalk = mode.startsWith('walk');
  const idx = parseInt(mode.slice(4), 10) || 0;
  const rad = (idx / 4) * Math.PI * 2;
  const stride = isWalk ? Math.round(Math.sin(rad) * 4) : 0;
  const bob = isWalk ? -Math.round(Math.abs(Math.sin(rad)) * 2) : (idx === 1 ? 1 : 0);
  const wag = (isWalk ? (idx % 2 === 0 ? -3 : 3) : (idx === 1 ? 2 : -2));

  const coat = { hi: '#fde68a', mid: '#e5a942', sh: '#b57622', out: '#4a2b0a' };
  const ear  = { hi: '#d9912b', mid: '#a86416', sh: '#6e3d0a', out: '#3b1e05' };
  const by = 29 + bob;

  if (view === 'side' || view === 'front_diag' || view === 'back_diag') {
    const isBackD = view === 'back_diag';
    const isFrontD = view === 'front_diag';
    // Happy wagging golden tail
    shadedPill(ctx, 8, by - 5 + wag * 0.5, 11, 6, 3, coat.mid, coat.hi, coat.sh, coat.out);
    // Back legs
    shadedPill(ctx, 16 - stride, by + 7, 5, 11, 2, coat.sh, coat.mid, coat.out, coat.out);
    shadedPill(ctx, 31 + stride, by + 7, 5, 11, 2, coat.sh, coat.mid, coat.out, coat.out);
    // Soft warm torso
    shadedPill(ctx, 14, by - 3, 24, 13, 6, coat.mid, coat.hi, coat.sh, coat.out);
    // Red adventurer bandana collar
    px(ctx, 32, by - 1, '#dc2626', 6, 6);
    px(ctx, 34, by + 4, '#ef4444', 4, 4);
    // Front legs
    shadedPill(ctx, 15 + stride, by + 8, 5, 11, 2, coat.mid, coat.hi, coat.sh, coat.out);
    shadedPill(ctx, 32 - stride, by + 8, 5, 11, 2, coat.mid, coat.hi, coat.sh, coat.out);
    // Sculpted head
    const hx = isBackD ? 30 : 32;
    const hy = by - 13;
    shadedPill(ctx, hx, hy, 14, 13, 5, coat.mid, coat.hi, coat.sh, coat.out);
    if (!isBackD) {
      // Snout & shiny black button nose
      shadedPill(ctx, hx + (isFrontD ? 8 : 10), hy + 5, 7, 6, 2, coat.hi, '#fffbeb', coat.mid, coat.out);
      px(ctx, hx + (isFrontD ? 13 : 15), hy + 6, '#1e293b', 3, 2);
      // Warm sparkling eye
      px(ctx, hx + (isFrontD ? 7 : 8), hy + 4, '#1e293b', 3, 3);
      px(ctx, hx + (isFrontD ? 8 : 9), hy + 4, '#ffffff', 1, 1);
      if (isFrontD) {
        px(ctx, hx + 2, hy + 4, '#1e293b', 2, 3);
      }
    }
    // Floppy velvet ear
    shadedPill(ctx, hx + 1, hy + 2, 6, 8, 3, ear.mid, ear.hi, ear.sh, ear.out);
  } else if (view === 'front') {
    // Facing SOUTH — wagging tail peeking behind, symmetric striding front paws & happy face!
    shadedPill(ctx, 25 + wag, by - 10, 6, 9, 3, coat.hi, '#fffbeb', coat.mid, coat.out);
    shadedPill(ctx, 19, by + 6 - Math.max(0, stride), 5, 12, 2, coat.sh, coat.mid, coat.out, coat.out);
    shadedPill(ctx, 32, by + 6 - Math.max(0, -stride), 5, 12, 2, coat.sh, coat.mid, coat.out, coat.out);
    shadedPill(ctx, 18, by - 2, 20, 14, 6, coat.mid, coat.hi, coat.sh, coat.out);
    px(ctx, 21, by + 1, '#dc2626', 14, 4);
    px(ctx, 26, by + 5, '#ef4444', 4, 4);
    shadedPill(ctx, 20, by + 8 + Math.round(stride * 0.5), 5, 10, 2, coat.mid, coat.hi, coat.sh, coat.out);
    shadedPill(ctx, 31, by + 8 - Math.round(stride * 0.5), 5, 10, 2, coat.mid, coat.hi, coat.sh, coat.out);
    // Cute front-facing puppy head + twin floppy ears + nose + happy tongue!
    shadedPill(ctx, 15, by - 12, 6, 10, 3, ear.mid, ear.hi, ear.sh, ear.out);
    shadedPill(ctx, 35, by - 12, 6, 10, 3, ear.mid, ear.hi, ear.sh, ear.out);
    shadedPill(ctx, 19, by - 15, 18, 15, 6, coat.mid, coat.hi, coat.sh, coat.out);
    px(ctx, 22, by - 10, '#1e293b', 3, 3); px(ctx, 23, by - 10, '#ffffff', 1, 1);
    px(ctx, 31, by - 10, '#1e293b', 3, 3); px(ctx, 32, by - 10, '#ffffff', 1, 1);
    px(ctx, 26, by - 6, '#1e293b', 4, 2);
    px(ctx, 27, by - 4, '#fb7185', 2, 3); // cheerful pink tongue
  } else {
    // Facing NORTH — rounded back, twin ears, wagging golden tail over rump!
    shadedPill(ctx, 20, by + 8 + Math.round(stride * 0.5), 5, 10, 2, coat.sh, coat.mid, coat.out, coat.out);
    shadedPill(ctx, 31, by + 8 - Math.round(stride * 0.5), 5, 10, 2, coat.sh, coat.mid, coat.out, coat.out);
    shadedPill(ctx, 18, by - 3, 20, 14, 6, coat.mid, coat.hi, coat.sh, coat.out);
    px(ctx, 21, by - 3, '#dc2626', 14, 3);
    shadedPill(ctx, 15, by - 12, 6, 10, 3, ear.mid, ear.hi, ear.sh, ear.out);
    shadedPill(ctx, 35, by - 12, 6, 10, 3, ear.mid, ear.hi, ear.sh, ear.out);
    shadedPill(ctx, 19, by - 15, 18, 14, 6, coat.mid, coat.hi, coat.sh, coat.out);
    // Wagging golden tail prominently visible in back view!
    shadedPill(ctx, 25 + wag, by - 1, 6, 10, 3, coat.hi, '#fffbeb', coat.mid, coat.out);
  }
  return c;
}
