// Native 64x64 Sculpted Town NPCs for Real Lutik (All 19 Roles x 7 Living Poses)
// Feet locked flush at y = 58 (exact 58/64 = 43.5/48 alignment with renderer.ts shadows & labels!)

import { applyPixelOutline, makeCanvas, px } from './pixelArt';
import { drawSculptedHead64 } from './characterSprites64';
import type { NpcPose, NpcSpriteRole } from './sprites';

interface Swatch {
  hi: string;
  mid: string;
  sh: string;
  out: string;
}

function sw(mid: string, hi: string, sh: string, out: string): Swatch {
  return { mid, hi, sh, out };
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

function shape(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, s: Swatch, r = 2): void {
  roundedPill(ctx, x, y, w, h, r, s.sh);
  roundedPill(ctx, x + 1, y + 1, w - 2, h - 2, Math.max(0, r - 1), s.mid);
  if (w >= 5 && h >= 4) {
    px(ctx, x + 2, y + 1, s.hi, Math.max(1, w - 5), 1);
    px(ctx, x + 2, y + h - 2, s.sh, Math.max(1, w - 4), 1);
  }
}

interface NpcProfile {
  body: Swatch;
  trim: Swatch;
  hair: Swatch;
  skin: Swatch;
  eye: string;
  gown?: boolean;
  beard?: boolean;
  hat?: 'none' | 'beret' | 'wizard' | 'hood' | 'helm' | 'captain' | 'straw' | 'flower' | 'headband';
  prop?: 'hammer' | 'shears' | 'scales' | 'rod' | 'axe' | 'pick' | 'staff' | 'sword' | 'bow' | 'book' | 'pouch' | 'none';
  isSlim?: boolean;
}

const FAIR = sw('#eabc95', '#ffe4c7', '#be8962', '#6b422a');
const TAN = sw('#cf9766', '#ecc093', '#9c673e', '#57321a');
const PALE = sw('#f3d4bd', '#fff1e4', '#c99c80', '#754c38');
const GOLD = sw('#eab308', '#fef08a', '#925e0e', '#4a2b06');
const SILVER = sw('#cbd5e1', '#ffffff', '#64748b', '#1e293b');
const BRONZE = sw('#c26d27', '#fdba74', '#6e3810', '#331806');

const NPC_PROFILES: Record<NpcSpriteRole, NpcProfile> = {
  blacksmith: { body: sw('#6b4125', '#966039', '#3d2211', '#1c0e06'), trim: BRONZE, hair: sw('#334155', '#64748b', '#1e293b', '#0f172a'), skin: TAN, eye: '#d97706', beard: true, prop: 'hammer' },
  stylist: { body: sw('#7e329e', '#b05ed4', '#4a1961', '#230930'), trim: GOLD, hair: sw('#c93e7c', '#f472b6', '#7d1b49', '#3b0920'), skin: PALE, eye: '#9333ea', gown: true, hat: 'flower', prop: 'shears', isSlim: true },
  exchange: { body: sw('#8f2424', '#c94949', '#541212', '#260707'), trim: GOLD, hair: sw('#4a2c1d', '#784c35', '#29170e', '#120905'), skin: FAIR, eye: '#16a34a', gown: true, hat: 'beret', prop: 'scales', isSlim: true },
  banker: { body: sw('#27477a', '#4f78bd', '#15294a', '#091324'), trim: GOLD, hair: sw('#cbd5e1', '#ffffff', '#8596ab', '#3f4b5e'), skin: FAIR, eye: '#2563eb', hat: 'beret', prop: 'pouch' },
  merchant: { body: sw('#227a48', '#4cc47c', '#134a2b', '#092615'), trim: GOLD, hair: sw('#9c6b3b', '#cf985f', '#5e3c1b', '#2b1909'), skin: TAN, eye: '#d97706', hat: 'beret', prop: 'pouch' },
  healer: { body: sw('#ede8dc', '#ffffff', '#c2b9a5', '#575044'), trim: GOLD, hair: sw('#e2b13c', '#fef08a', '#9c6e18', '#4d3307'), skin: PALE, eye: '#2563eb', gown: true, hat: 'flower', prop: 'staff', isSlim: true },
  pq: { body: sw('#2c5aa0', '#5a94e0', '#193769', '#0b1b38'), trim: GOLD, hair: sw('#734624', '#a66d40', '#452611', '#211006'), skin: FAIR, eye: '#2563eb', hat: 'helm', prop: 'sword' },
  angler: { body: sw('#2b6f8c', '#5ca6c7', '#184457', '#0a202b'), trim: BRONZE, hair: sw('#cbd5e1', '#ffffff', '#8596ab', '#3f4b5e'), skin: TAN, eye: '#0284c7', beard: true, hat: 'straw', prop: 'rod' },
  woodsman: { body: sw('#3a6e38', '#68a862', '#214521', '#0e210e'), trim: BRONZE, hair: sw('#7c4620', '#b56d3b', '#47250e', '#210f04'), skin: TAN, eye: '#16a34a', beard: true, hat: 'headband', prop: 'axe' },
  miner: { body: sw('#594c42', '#877669', '#362d27', '#1a1512'), trim: BRONZE, hair: sw('#3b2c26', '#695147', '#1f1613', '#0d0907'), skin: TAN, eye: '#d97706', beard: true, hat: 'helm', prop: 'pick' },
  slayer: { body: sw('#332b3d', '#5d506e', '#1b1621', '#0a080d'), trim: SILVER, hair: sw('#293145', '#4f5c78', '#151a29', '#090b14'), skin: PALE, eye: '#dc2626', hat: 'hood', prop: 'sword' },
  zahra: { body: sw('#b83b5e', '#eb6e90', '#751f38', '#380b18'), trim: GOLD, hair: sw('#292330', '#52475e', '#14111a', '#07050a'), skin: TAN, eye: '#d97706', gown: true, hat: 'headband', prop: 'staff', isSlim: true },
  eirik: { body: sw('#3b5978', '#668eb5', '#22364a', '#0f1a26'), trim: SILVER, hair: sw('#d9a74a', '#fef08a', '#966c1f', '#4a320a'), skin: FAIR, eye: '#2563eb', beard: true, prop: 'axe' },
  instructor_knight: { body: sw('#3b62a8', '#6a96e0', '#1e3969', '#0d1d38'), trim: GOLD, hair: sw('#734624', '#a66d40', '#452611', '#211006'), skin: FAIR, eye: '#2563eb', hat: 'helm', prop: 'sword' },
  instructor_wizard: { body: sw('#582e96', '#9262db', '#32175c', '#180930'), trim: GOLD, hair: sw('#cbd5e1', '#ffffff', '#8596ab', '#3f4b5e'), skin: PALE, eye: '#9333ea', gown: true, beard: true, hat: 'wizard', prop: 'staff' },
  instructor_ranger: { body: sw('#276e42', '#52ad72', '#154227', '#092112'), trim: BRONZE, hair: sw('#bc2f38', '#f27272', '#781822', '#3b0910'), skin: FAIR, eye: '#16a34a', hat: 'hood', prop: 'bow', isSlim: true },
  pet_keeper: { body: sw('#9c6838', '#cf965d', '#613c1b', '#2e1a09'), trim: GOLD, hair: sw('#a66d40', '#d99a66', '#693f1f', '#331c0b'), skin: FAIR, eye: '#16a34a', hat: 'flower', prop: 'pouch', isSlim: true },
  librarian: { body: sw('#473b6e', '#7665ab', '#282042', '#120d21'), trim: GOLD, hair: sw('#cbd5e1', '#ffffff', '#8596ab', '#3f4b5e'), skin: PALE, eye: '#2563eb', gown: true, prop: 'book', isSlim: true },
  sea_captain: { body: sw('#1e3a5f', '#3b679e', '#0f2138', '#07111f'), trim: GOLD, hair: sw('#293145', '#4f5c78', '#151a29', '#090b14'), skin: TAN, eye: '#2563eb', beard: true, hat: 'captain', prop: 'sword' }
};

export function drawNpc64(role: NpcSpriteRole, pose: NpcPose = 'idle0'): HTMLCanvasElement {
  const p = NPC_PROFILES[role] ?? NPC_PROFILES.merchant;
  const stride = pose === 'walkL' ? -2 : pose === 'walkR' ? 2 : 0;
  const bodyDy = pose === 'idle1' || pose === 'work1' ? 1 : pose === 'work0' ? -1 : 0;
  const isWork = pose === 'work0' || pose === 'work1';
  const blink = pose === 'blink';

  const cx = 32;
  const feetY = 58 + bodyDy;
  const torsoTop = feetY - 33;
  const headW = 16;
  const headH = 16;
  const headY = torsoTop - 16;
  const shoulderW = p.isSlim ? 15 : 17;
  const waistW = p.isSlim ? 11 : 13;

  const raw = makeCanvas(64, 64, (ctx) => {
    const boot = sw('#5e3920', '#8c5a35', '#361f0f', '#1a0d05');
    // Legs or Gown
    if (p.gown) {
      for (let r = 0; r < 18; r++) {
        const w = Math.round(waistW + 2 + (r / 17) * 9);
        const x = Math.round(cx - w * 0.5);
        px(ctx, x, torsoTop + 13 + r, p.body.out, w, 1);
        px(ctx, x + 1, torsoTop + 13 + r, p.body.mid, w - 2, 1);
        if (r === 15) px(ctx, x + 2, torsoTop + 13 + r, p.trim.hi, w - 4, 2);
      }
    } else {
      const legCol = sw('#3b4354', '#59657d', '#222836', '#11151f');
      shape(ctx, cx - 7, feetY - 17 - Math.max(0, stride), 6, 10, legCol, 2);
      shape(ctx, cx + 1, feetY - 17 - Math.max(0, -stride), 6, 10, legCol, 2);
      shape(ctx, cx - 7, feetY - 9, 6, 9, boot, 2);
      shape(ctx, cx + 1, feetY - 9, 6, 9, boot, 2);
    }

    // Arms
    const lArmY = torsoTop + 2 + stride;
    const rArmY = torsoTop + 2 - stride + (isWork ? (pose === 'work0' ? -5 : 2) : 0);
    shape(ctx, cx - Math.round(shoulderW * 0.5) - 4, lArmY, 5, 11, p.body, 2);
    shape(ctx, cx - Math.round(shoulderW * 0.5) - 3, lArmY + 9, 4, 4, p.skin, 1);
    shape(ctx, cx + Math.round(shoulderW * 0.5) - 1, rArmY, 5, 11, p.body, 2);
    shape(ctx, cx + Math.round(shoulderW * 0.5) - 1, rArmY + 9, 4, 4, p.skin, 1);

    // Sculpted Torso & Belt
    shape(ctx, cx - Math.round(shoulderW * 0.5), torsoTop, shoulderW, 11, p.body, 3);
    shape(ctx, cx - Math.round(waistW * 0.5), torsoTop + 7, waistW, 8, p.body, 2);
    px(ctx, cx - 2, torsoTop + 2, p.trim.hi, 4, 7);
    px(ctx, cx - Math.round(waistW * 0.5), torsoTop + 11, '#2e1a0d', waistW, 3);
    px(ctx, cx - 2, torsoTop + 11, p.trim.hi, 4, 3);

    // Role Prop in Right Hand!
    const px0 = cx + Math.round(shoulderW * 0.5) + 2;
    const py0 = rArmY + 9;
    if (p.prop === 'hammer') {
      px(ctx, px0, py0 - 11, '#7c4b26', 3, 14);
      shape(ctx, px0 - 3, py0 - 14, 9, 6, SILVER, 2);
    } else if (p.prop === 'shears') {
      px(ctx, px0, py0 - 9, '#e2e8f0', 2, 10);
      px(ctx, px0 + 2, py0 - 8, '#94a3b8', 2, 9);
      px(ctx, px0, py0 + 1, '#eab308', 4, 3);
    } else if (p.prop === 'axe') {
      px(ctx, px0, py0 - 12, '#7c4b26', 3, 16);
      shape(ctx, px0 + 1, py0 - 12, 7, 7, SILVER, 2);
    } else if (p.prop === 'pick') {
      px(ctx, px0, py0 - 11, '#7c4b26', 3, 15);
      px(ctx, px0 - 4, py0 - 12, '#cbd5e1', 11, 3);
    } else if (p.prop === 'rod') {
      px(ctx, px0 + 1, py0 - 16, '#b45309', 2, 20);
      px(ctx, px0 + 3, py0 - 14, '#bae6fd', 1, 14);
    } else if (p.prop === 'staff') {
      px(ctx, px0, py0 - 14, '#78350f', 3, 24);
      shape(ctx, px0 - 2, py0 - 19, 7, 7, sw('#38bdf8', '#ffffff', '#0284c7', '#1e3a8a'), 3);
    } else if (p.prop === 'sword') {
      px(ctx, px0, py0 - 15, '#cbd5e1', 3, 16);
      px(ctx, px0 - 2, py0, '#eab308', 7, 3);
    } else if (p.prop === 'scales') {
      px(ctx, px0 + 1, py0 - 10, '#eab308', 2, 12);
      px(ctx, px0 - 4, py0 - 10, '#fef08a', 12, 2);
      px(ctx, px0 - 4, py0 - 6, '#eab308', 4, 3);
      px(ctx, px0 + 4, py0 - 6, '#eab308', 4, 3);
    } else if (p.prop === 'book') {
      shape(ctx, px0 - 2, py0 - 5, 9, 10, sw('#7c2d12', '#b45309', '#431407', '#1c0a04'), 2);
      px(ctx, px0, py0 - 3, '#fef9c3', 5, 6);
    } else if (p.prop === 'pouch') {
      shape(ctx, px0 - 1, py0 - 2, 8, 8, GOLD, 3);
    } else if (p.prop === 'bow') {
      px(ctx, px0 + 2, py0 - 12, '#78350f', 3, 20);
      px(ctx, px0, py0 - 11, '#e2e8f0', 1, 18);
    }

    // Expressive Sculpted 64px Head & Colored Eyes!
    px(ctx, cx - 3, torsoTop - 3, p.skin.sh, 6, 4);
    const hx = cx - Math.round(headW * 0.5);
    drawSculptedHead64(ctx, hx, headY, headW, headH, p.skin, Boolean(p.isSlim));

    const eyeY = headY + 6;
    for (const ex of [cx - 5, cx + 1]) {
      if (blink) {
        px(ctx, ex, eyeY + 2, p.skin.out, 4, 1);
      } else {
        px(ctx, ex, eyeY, '#f8fafc', 4, 3);
        px(ctx, ex + 1, eyeY, p.eye, 3, 3);
        px(ctx, ex + 1, eyeY + 1, '#0f172a', 2, 2);
        px(ctx, ex + 1, eyeY, '#ffffff', 1, 1);
        px(ctx, ex, eyeY - 2, p.hair.sh, 4, 1);
      }
    }
    px(ctx, cx - 1, headY + 12, p.skin.out, 3, 1);
    if (p.beard) {
      shape(ctx, hx + 1, headY + 10, headW - 2, 7, p.hair, 3);
      px(ctx, cx - 2, headY + 11, p.skin.mid, 4, 2);
    }

    // Layered Hair & Distinctive Hats!
    shape(ctx, hx - 1, headY - 3, headW + 2, 8, p.hair, 3);
    px(ctx, hx + 3, headY - 1, p.hair.hi, headW - 6, 2);
    px(ctx, hx - 1, headY + 4, p.hair.mid, 3, p.isSlim ? 10 : 7);
    px(ctx, hx + headW - 2, headY + 4, p.hair.mid, 3, p.isSlim ? 10 : 7);

    if (p.hat === 'wizard') {
      shape(ctx, hx - 5, headY, headW + 10, 5, p.body, 2);
      shape(ctx, cx - 7, headY - 9, 14, 10, p.body, 4);
      px(ctx, hx, headY - 1, GOLD.hi, headW, 2);
    } else if (p.hat === 'beret') {
      shape(ctx, hx - 3, headY - 5, headW + 6, 7, p.body, 3);
      px(ctx, hx + 1, headY + 1, GOLD.hi, headW - 2, 2);
    } else if (p.hat === 'captain') {
      shape(ctx, hx - 5, headY - 1, headW + 10, 5, p.body, 2);
      shape(ctx, hx - 2, headY - 7, headW + 4, 7, p.body, 3);
      px(ctx, cx - 2, headY - 5, GOLD.hi, 4, 4);
    } else if (p.hat === 'straw') {
      const straw = sw('#d9a74a', '#fef08a', '#9c6e18', '#4d3307');
      shape(ctx, hx - 6, headY, headW + 12, 4, straw, 2);
      shape(ctx, hx, headY - 5, headW, 6, straw, 2);
    } else if (p.hat === 'helm') {
      shape(ctx, hx - 1, headY - 4, headW + 2, 9, SILVER, 3);
      px(ctx, hx, headY + 3, GOLD.mid, headW, 2);
    } else if (p.hat === 'hood') {
      shape(ctx, hx - 2, headY - 4, headW + 4, 9, p.body, 3);
      shape(ctx, hx - 2, headY + 3, 4, 11, p.body, 2);
      shape(ctx, hx + headW - 2, headY + 3, 4, 11, p.body, 2);
    } else if (p.hat === 'flower') {
      px(ctx, hx, headY, '#22c55e', headW, 3);
      px(ctx, hx + 2, headY - 1, '#f472b6', 3, 3);
      px(ctx, cx - 1, headY - 1, '#fde047', 3, 3);
      px(ctx, hx + headW - 5, headY - 1, '#fb7185', 3, 3);
    } else if (p.hat === 'headband') {
      px(ctx, hx, headY + 1, p.trim.mid, headW, 3);
      px(ctx, hx + 2, headY + 1, p.trim.hi, headW - 4, 1);
    }
  });

  return applyPixelOutline(raw, '#1c140f');
}
