// Native 64x64 High-Craft Sculpted Character & Clothing Suite Renderer for Real Lutik
// Canvas size: 128x128 (64x64 core body + 32px padding on all 4 sides, feet anchored flush at body y = 58 -> exact 43.5/48 match!)
// Supports ALL real Lutik classes, equipment tiers, cosmetics, 8-frame zero-waddle stride, 5 directional views,
// 360-degree weapon aiming, combat swings, sheathing, fishing, mining, woodcutting, cooking, smithing & foraging.

import type { CharacterCosmetics, ClassId, EquippedAppearance } from '@lutik/shared';
import type { SpriteView5 } from './directionalFacing';
import { getFishingToolPalette } from './fishingAnimation';
import { applyPixelOutline, makeCanvas, px } from './pixelArt';
import type { CharacterPose } from './characterSprites';

export const CHAR64_BODY_SIZE = 64;
export const CHAR64_PAD = 32;
export const CHAR64_CANVAS_SIZE = CHAR64_BODY_SIZE + CHAR64_PAD * 2; // 128

interface Swatch {
  hi: string;
  mid: string;
  sh: string;
  out: string;
}

export interface Character64RenderContext {
  classId: ClassId;
  pose: CharacterPose;
  eq: EquippedAppearance;
  cosmetics?: CharacterCosmetics;
  view: SpriteView5;
  weaponAngleDeg: number;
  isAttackPose: boolean;
  isAimingWeapon: boolean;
  isBackGearSheathed: boolean;
  dip: number;
  shiftX: number;
  twist: number;
  capeFlare: number;
  isTwoHand: boolean;
  isKneel: boolean;
  isLeap: boolean;
}

function shadeHex(hex: string, factor: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const r = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(0, 2), 16) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(2, 4), 16) * factor)));
  const b = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(4, 6), 16) * factor)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function makeSwatch(mid: string, hi?: string, sh?: string, out?: string): Swatch {
  return {
    mid,
    hi: hi ?? shadeHex(mid, 1.28),
    sh: sh ?? shadeHex(mid, 0.72),
    out: out ?? shadeHex(mid, 0.42)
  };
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

function shape(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  s: Swatch,
  r?: number
): void {
  const ix = Math.round(x);
  const iy = Math.round(y);
  const iw = Math.round(w);
  const ih = Math.round(h);
  if (iw < 3 || ih < 3) {
    px(ctx, ix, iy, s.mid, iw, ih);
    return;
  }
  const rad = r !== undefined ? r : Math.min(3, Math.max(1, Math.floor(Math.min(iw, ih) * 0.25)));
  roundedPill(ctx, ix, iy, iw, ih, rad, s.sh);
  roundedPill(ctx, ix + 1, iy + 1, iw - 2, ih - 2, Math.max(0, rad - 1), s.mid);
  if (iw >= 5 && ih >= 4) {
    const pad = Math.min(rad + 1, Math.floor(iw / 3));
    px(ctx, ix + pad, iy + 1, s.hi, Math.max(1, iw - pad * 2), 1);
    px(ctx, ix + pad, iy + ih - 2, s.sh, Math.max(1, iw - pad * 2), 1);
  }
}

function flaredPiece(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  topY: number,
  topW: number,
  botW: number,
  height: number,
  s: Swatch
): void {
  const rows = Math.max(2, Math.round(height));
  for (let r = 0; r < rows; r++) {
    const f = rows === 1 ? 0 : r / (rows - 1);
    const w = Math.round(topW + (botW - topW) * f);
    const x = Math.round(centerX - w * 0.5);
    const y = Math.round(topY + r);
    if (r === 0 || r === rows - 1) {
      px(ctx, x + 1, y, s.sh, Math.max(1, w - 2), 1);
    } else {
      px(ctx, x, y, s.sh, 1, 1);
      px(ctx, x + w - 1, y, s.sh, 1, 1);
      px(ctx, x + 1, y, s.mid, Math.max(1, w - 2), 1);
      if (r <= 2 && w >= 6) px(ctx, x + 2, y, s.hi, Math.max(1, Math.floor((w - 4) * 0.55)), 1);
      if (w >= 5) {
        px(ctx, x + w - 2, y, s.sh, 1, 1);
        if (r === rows - 2) px(ctx, x + 1, y, s.sh, Math.max(1, w - 2), 1);
      }
    }
  }
}

function pxLine(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  col: string,
  thickness = 1
): void {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy)));
  ctx.fillStyle = col;
  const half = Math.floor(thickness / 2);
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    ctx.fillRect(Math.round(x0 + dx * f) - half, Math.round(y0 + dy * f) - half, thickness, thickness);
  }
}

/** Sculpted tapered oval JRPG head (rounded dome + softly tapering cheeks & chin — zero boxy squares!) */
export function drawSculptedHead64(
  ctx: CanvasRenderingContext2D,
  hx: number,
  hy: number,
  hw: number,
  hh: number,
  skin: Swatch,
  isSlim = false
): void {
  const rows = Math.round(hh);
  const cx = hx + hw * 0.5;
  for (let r = 0; r < rows; r++) {
    const f = r / Math.max(1, rows - 1);
    let widthFrac = 1.0;
    if (f < 0.28) {
      const u = (0.28 - f) / 0.28;
      widthFrac = Math.sqrt(Math.max(0.24, 1 - u * u * 0.72));
    } else if (f > 0.58) {
      const u = (f - 0.58) / 0.42;
      widthFrac = Math.max(isSlim ? 0.4 : 0.48, 1 - u * u * (isSlim ? 0.58 : 0.48));
    }
    const w = Math.max(4, Math.round(hw * widthFrac));
    const x = Math.round(cx - w * 0.5);
    const y = Math.round(hy + r);
    if (r === 0 || r === rows - 1) {
      px(ctx, x + 1, y, skin.sh, Math.max(2, w - 2), 1);
    } else {
      px(ctx, x, y, skin.sh, 1, 1);
      px(ctx, x + w - 1, y, skin.sh, 1, 1);
      px(ctx, x + 1, y, skin.mid, Math.max(1, w - 2), 1);
      if (r >= 2 && r <= rows - 5 && w >= 8) {
        px(ctx, x + 2, y, skin.hi, Math.max(2, Math.floor((w - 5) * 0.46)), 1);
      }
      if (r >= rows - 3) {
        px(ctx, x + 1, y, skin.sh, Math.max(1, w - 2), 1);
      } else if (w >= 7) {
        px(ctx, x + w - 2, y, skin.sh, 1, 1);
      }
    }
  }
}

interface ResolvedGearLook {
  kind: 'plate' | 'paladin' | 'berserker' | 'robe' | 'ranger' | 'tunic';
  primary: Swatch;
  trim: Swatch;
  cloak: Swatch;
  boots: Swatch;
  hair: Swatch;
  skin: Swatch;
  eyeHex: string;
  hasPauldrons: boolean;
}

function resolveEquipmentLook(classId: ClassId, eq: EquippedAppearance, cosmetics?: CharacterCosmetics): ResolvedGearLook {
  const armor = (eq.armor ?? '').toLowerCase();
  const cloakTint = cosmetics?.cloakTint;
  const hairHex = cosmetics?.hairColor || (classId === 'wizard' ? '#cbd5e1' : classId === 'ranger' ? '#a8422b' : '#734624');
  const hair = makeSwatch(hairHex);
  const skin = { hi: '#ffe4c7', mid: '#eabc95', sh: '#be8962', out: '#6b422a' };
  const eyeHex = classId === 'wizard' ? '#9333ea' : classId === 'ranger' ? '#16a34a' : '#2563eb';

  // Detect Lutik armor material & aesthetic tier cleanly from real item template IDs!
  let primary = makeSwatch(classId === 'wizard' ? '#583496' : classId === 'ranger' ? '#2c6e44' : '#3560a8');
  let trim = makeSwatch('#d9a326', '#fef08a', '#925e0e', '#4a2b06');
  let kind: ResolvedGearLook['kind'] =
    classId === 'wizard' ? 'robe' : classId === 'ranger' ? 'ranger' : armor ? 'plate' : 'tunic';
  let hasPauldrons = classId === 'knight' || armor.includes('plate') || armor.includes('hauberk') || armor.includes('warden') || armor.includes('caldera');

  if (!armor || armor.includes('starter') || armor.includes('peasant') || armor.includes('linen') || armor.includes('tunic')) {
    kind = classId === 'wizard' ? 'robe' : 'tunic';
    primary = makeSwatch(classId === 'wizard' ? '#49528f' : classId === 'ranger' ? '#487347' : '#586985');
    hasPauldrons = false;
  } else if (armor.includes('caldera') || armor.includes('obsidian') || armor.includes('magma') || armor.includes('ember')) {
    primary = makeSwatch('#2d2536', '#564766', '#17121c', '#09070d');
    trim = makeSwatch('#ea580c', '#fde047', '#9a3412', '#431407');
    hasPauldrons = true;
  } else if (armor.includes('frost') || armor.includes('glacier') || armor.includes('cryo')) {
    primary = makeSwatch('#3b82b8', '#bae6fd', '#1e4e75', '#0f2940');
    trim = makeSwatch('#cbd5e1', '#ffffff', '#64748b', '#1e293b');
  } else if (armor.includes('mithril') || armor.includes('astral') || armor.includes('starlight')) {
    primary = makeSwatch('#4b8ad6', '#bae6fd', '#23528f', '#122b4d');
    trim = makeSwatch('#eab308', '#fef08a', '#925e0e', '#4a2b06');
    hasPauldrons = true;
  } else if (armor.includes('runite') || armor.includes('sanctuary') || armor.includes('paladin') || armor.includes('aegis')) {
    kind = 'paladin';
    primary = makeSwatch('#dde6f2', '#ffffff', '#9aa8bd', '#334155');
    trim = makeSwatch('#eab308', '#fef08a', '#925e0e', '#4a2b06');
    hasPauldrons = true;
  } else if (armor.includes('bronze') || armor.includes('copper')) {
    primary = makeSwatch('#a86832', '#e8a86b', '#6b3d17', '#331a08');
    trim = makeSwatch('#d9a326', '#fef08a', '#855310', '#3d2204');
  } else if (armor.includes('iron') || armor.includes('steel') || armor.includes('squire') || armor.includes('hauberk')) {
    primary = makeSwatch('#8d99ab', '#dce4f0', '#545f70', '#1e2633');
    trim = makeSwatch('#d9a326', '#fef08a', '#855310', '#3d2204');
    hasPauldrons = true;
  } else if (armor.includes('berserker') || armor.includes('blood') || armor.includes('crimson') || armor.includes('boar')) {
    kind = 'berserker';
    primary = makeSwatch('#8c262b', '#d95757', '#541216', '#29070a');
    trim = makeSwatch('#cbd5e1', '#ffffff', '#64748b', '#1e293b');
    hasPauldrons = true;
  } else if (armor.includes('briar') || armor.includes('wolf') || armor.includes('scout') || armor.includes('ranger') || armor.includes('woods')) {
    kind = 'ranger';
    primary = makeSwatch('#2d7045', '#58ad70', '#194529', '#0b2414');
    trim = makeSwatch('#b57b4a', '#e0a972', '#6b4221', '#2e190a');
  } else if (armor.includes('chef') || armor.includes('hearth') || armor.includes('tavern')) {
    kind = 'tunic';
    primary = makeSwatch('#ede6d8', '#ffffff', '#bfb5a4', '#4f463a');
    trim = makeSwatch('#b8322c', '#f0655e', '#751a17', '#380a08');
  } else if (armor.includes('void') || armor.includes('lich') || armor.includes('crypt') || armor.includes('shadow')) {
    primary = makeSwatch('#582c8a', '#a875e3', '#311552', '#170829');
    trim = makeSwatch('#38bdf8', '#e0f2fe', '#0284c7', '#0c4a6e');
  }

  const capeStr = (eq.cape ?? '').toLowerCase();
  const cloakHex =
    cloakTint ||
    (capeStr.includes('crimson') || capeStr.includes('ember') || capeStr.includes('caldera')
      ? '#b8252c'
      : capeStr.includes('forest') || capeStr.includes('briar')
        ? '#227a48'
        : capeStr.includes('void') || capeStr.includes('astral')
          ? '#6e34b5'
          : classId === 'knight'
            ? '#275eb3'
            : classId === 'wizard'
              ? '#6e34b5'
              : '#9e2b2b');
  const cloak = makeSwatch(cloakHex);

  const bootStr = (eq.boots ?? '').toLowerCase();
  const boots = bootStr.includes('steel') || bootStr.includes('iron') || bootStr.includes('mithril') || bootStr.includes('plate')
    ? makeSwatch('#7b8799', '#cbd5e1', '#475569', '#1e293b')
    : makeSwatch('#6e4426', '#9e6840', '#3d2412', '#1c0f06');

  return { kind, primary, trim, cloak, boots, hair, skin, eyeHex, hasPauldrons };
}

function getStrideKinematics(pose: CharacterPose): { stride: number; liftF: number; liftB: number; bob: number; sway: number } {
  const walkIdx: Partial<Record<CharacterPose, number>> = {
    strideL: 0, downL: 1, passL: 2, highL: 3,
    strideR: 4, downR: 5, passR: 6, highR: 7
  };
  const idx = walkIdx[pose];
  if (idx !== undefined) {
    const rad = (idx / 8) * Math.PI * 2;
    return {
      stride: Math.sin(rad),
      liftF: Math.max(0, Math.cos(rad)),
      liftB: Math.max(0, -Math.cos(rad)),
      bob: -Math.round(Math.abs(Math.sin(rad)) * 2),
      sway: Math.round(Math.sin(rad - 0.7) * 2.2)
    };
  }
  if (pose === 'float0' || pose === 'float1') {
    return { stride: 0, liftF: 0, liftB: 0, bob: pose === 'float1' ? -2 : 0, sway: pose === 'float1' ? 2 : -1 };
  }
  return { stride: 0, liftF: 0, liftB: 0, bob: 0, sway: 0 };
}

export function renderHero64Canvas(rc: Character64RenderContext): HTMLCanvasElement {
  const { classId, pose, eq, cosmetics, view, weaponAngleDeg, isAttackPose, isBackGearSheathed } = rc;
  const look = resolveEquipmentLook(classId, eq, cosmetics);
  const { stride, liftF, liftB, bob, sway } = getStrideKinematics(pose);

  const isBack = view === 'up';
  const isBackDiag = view === 'up_diag';
  const isSide = view === 'side';
  const isFrontDiag = view === 'down_diag';
  const isFront = view === 'down';
  const isMageRobe = look.kind === 'robe';

  const isFishing = pose.startsWith('fish_');
  const isSkilling = pose.startsWith('skill_');
  const isMine = pose.startsWith('skill_mine');
  const isChop = pose.startsWith('skill_chop');
  const isCook = pose.startsWith('skill_cook');
  const isSmith = pose.startsWith('skill_smith');
  const isForage = pose.startsWith('skill_forage') || pose.startsWith('skill_brew') || pose.startsWith('skill_rune');
  const isActionHit =
    pose === 'skill_mine_strike' ||
    pose === 'skill_chop_hit' ||
    pose === 'skill_smith_strike' ||
    pose === 'skill_cook_chop_down' ||
    pose === 'skill_cook_b' ||
    pose === 'skill_forage_snip' ||
    pose === 'fish_reel_b' ||
    pose === 'fish_cast_fwd';

  // Exact feet baseline locked at body y = 58 (matches Lutik's 43.5/48 grounding ratio!)
  const cx = 32 + Math.round(rc.shiftX * 1.3);
  const feetY = 58 + Math.round(rc.dip * 1.2) + bob + (rc.isKneel ? 3 : 0) - (rc.isLeap ? 5 : 0);
  const torsoTop = feetY - 34;
  const shoulderW = isSide ? 14 : classId === 'knight' ? 20 : 18;
  const waistW = isSide ? 11 : classId === 'knight' ? 15 : 13;
  const headW = isSide ? 16 : 18;
  const headH = 17;
  const headY = torsoTop - 17;
  const armSwing = Math.round(stride * 4);

  const canvas = makeCanvas(CHAR64_CANVAS_SIZE, CHAR64_CANVAS_SIZE, (ctx) => {
    ctx.save();
    ctx.translate(CHAR64_PAD, CHAR64_PAD);

    // 0. Special Class Auras (Paladin Wings / Berserker Rage!)
    if (pose === 'sanctuary_wings' || (eq.cape && eq.cape.toLowerCase().includes('wing'))) {
      const wingS = makeSwatch('#f8fafc', '#ffffff', '#cbd5e1', '#64748b');
      const wingGold = makeSwatch('#fbbf24', '#fef9c3', '#d97706', '#78350f');
      const ws = pose === 'sanctuary_wings' ? wingGold : wingS;
      shape(ctx, cx - 23, torsoTop - 5, 15, 10, ws, 3);
      shape(ctx, cx - 20, torsoTop + 3, 12, 9, ws, 3);
      if (!isSide) {
        shape(ctx, cx + 8, torsoTop - 5, 15, 10, ws, 3);
        shape(ctx, cx + 8, torsoTop + 3, 12, 9, ws, 3);
      }
    }
    if (pose === 'frenzy_roar') {
      px(ctx, cx - 18, torsoTop - 10, '#dc2626', 5, 16);
      px(ctx, cx + 13, torsoTop - 10, '#dc2626', 5, 16);
      px(ctx, cx - 16, torsoTop - 14, '#f97316', 3, 12);
      px(ctx, cx + 13, torsoTop - 14, '#f97316', 3, 12);
    }

    // 1. Cape / Cloak (behind body when facing front/side)
    const hasCape = Boolean(eq.cape) || Boolean(cosmetics?.cloakTint) || look.kind === 'paladin' || look.kind === 'ranger';
    const capeBehind = !isBack && !isBackDiag;
    const drawCape = () => {
      if (!hasCape) return;
      const shiftX = isSide ? -6 : isFrontDiag ? -3 : isBackDiag ? 2 : 0;
      const cX = cx + shiftX + Math.round(sway * 0.6) - Math.round(rc.capeFlare * 1.4);
      const topW = isSide ? 11 : 17;
      const botW = isSide ? 16 : 24;
      flaredPiece(ctx, cX, torsoTop + 1, topW, botW, 25, look.cloak);
      px(ctx, cX - Math.round(botW * 0.4), torsoTop + 22, look.trim.mid, Math.round(botW * 0.8), 2);
      if (look.kind === 'berserker') {
        shape(ctx, cX - Math.round(topW * 0.58), torsoTop - 2, Math.round(topW * 1.16), 6, makeSwatch('#e2e8f0', '#ffffff', '#94a3b8', '#334155'), 2);
      }
    };
    if (capeBehind) drawCape();
    if (isBackGearSheathed && eq.weapon && capeBehind) {
      drawSheathedWeapon64(ctx, eq.weapon, cx, torsoTop, look.trim);
    }

    // 2. Back Long Hair (visible behind shoulders on front/side views)
    const hairStyle = cosmetics?.hairStyle ?? (classId === 'wizard' ? 'long' : 'classic');
    if (!isBack && !isBackDiag && hairStyle === 'long') {
      flaredPiece(ctx, cx + Math.round(sway * 0.4), headY + 7, headW + 2, headW + 5, 21, makeSwatch(look.hair.sh, look.hair.mid, look.hair.out, look.hair.out));
    }

    // 3. Back Arm & Offhand Shield
    const armW = classId === 'knight' ? 6 : 5;
    const drawArm = (ax: number, ay: number, front: boolean) => {
      const s = front ? look.primary : makeSwatch(look.primary.sh, look.primary.mid, look.primary.out, look.primary.out);
      shape(ctx, ax, ay, armW, 10, s, 2);
      px(ctx, ax + 1, ay + 7, look.trim.mid, armW - 2, 2);
      shape(ctx, ax + 0.5, ay + 9, armW - 1, 5, look.skin, 2);
    };
    if (!isSide) {
      const backArmX = cx - Math.round(shoulderW * 0.5) - armW + 1;
      const backArmY = torsoTop + 2 - Math.round(armSwing * 0.6);
      drawArm(backArmX, backArmY, false);
      if (!isBackGearSheathed && !isSkilling && !isFishing && eq.offhand && !isBack) {
        drawOffhand64(ctx, eq.offhand, backArmX - 2, backArmY + 7, look.primary, look.trim);
      }
    }

    // 4. Articulated Zero-Waddle Legs & Boots (anchored flush to feetY!)
    const legW = classId === 'knight' ? 7 : 6;
    const spreadX = isSide ? 1 : 4;
    const sideStride = isSide ? Math.round(stride * 5.2) : isFrontDiag || isBackDiag ? Math.round(stride * 2.5) : 0;
    const vertStride = !isSide ? Math.round(stride * 2.0) : 0;
    const legPal = look.kind === 'plate' || look.kind === 'paladin'
      ? look.primary
      : makeSwatch('#3b4354', '#59657d', '#222836', '#11151f');

    const drawLeg = (lx: number, ly: number, front: boolean) => {
      const lp = front ? legPal : makeSwatch(legPal.sh, legPal.mid, legPal.out, legPal.out);
      shape(ctx, lx, ly, legW, 10, lp, 2);
      shape(ctx, lx - (isSide ? 0.5 : 0), ly + 8, legW + (isSide ? 2 : 0.5), 9, look.boots, 2);
      px(ctx, lx + 1, ly + 9, look.trim.mid, Math.max(2, legW - 2), 2);
    };
    if (!isMageRobe) {
      drawLeg(cx - spreadX - legW * 0.5 - sideStride, feetY - 17 - Math.round(liftB * 3) - vertStride, false);
      drawLeg(cx + spreadX - legW * 0.5 + sideStride, feetY - 17 - Math.round(liftF * 3) + vertStride, true);
    } else {
      // Sculpted flowing Arcane Robe hem (with glowing trim!)
      flaredPiece(ctx, cx + Math.round(stride * 1.2), torsoTop + 12, waistW + 2, waistW + 9, 20, look.primary);
      px(ctx, cx - Math.round((waistW + 7) * 0.42), torsoTop + 29, look.trim.hi, Math.round((waistW + 7) * 0.84), 2);
      if (!isBack) {
        shape(ctx, cx - 3, torsoTop + 12, 6, 18, look.cloak, 1);
        px(ctx, cx - 1, torsoTop + 15, look.trim.hi, 2, 12);
      }
    }

    // 5. Sculpted Torso, Surcoat / Armor Breastplate, Belt & Pauldrons!
    const chestShift = isFrontDiag ? 2 : isSide ? 3 : 0;
    shape(ctx, cx - Math.round(shoulderW * 0.5), torsoTop, shoulderW, 10, look.primary, 3);
    shape(ctx, cx - Math.round(waistW * 0.5), torsoTop + 6, waistW, 9, look.primary, 2);

    if (look.kind === 'paladin' || look.kind === 'plate') {
      if (!isBack) {
        px(ctx, cx - 2 + chestShift, torsoTop + 2, look.trim.hi, 3, 7);
        px(ctx, cx - 4 + chestShift, torsoTop + 4, look.trim.hi, 7, 2);
      }
    } else if (look.kind === 'ranger') {
      // Woven ranger shoulder scarf + diagonal leather bandolier
      shape(ctx, cx - Math.round(shoulderW * 0.48), torsoTop - 1, Math.round(shoulderW * 0.96), 4, look.cloak, 2);
      if (!isBack) pxLine(ctx, cx - 6, torsoTop + 2, cx + 6, torsoTop + 11, '#4a2b14', 2);
    } else if (look.kind === 'robe') {
      shape(ctx, cx - Math.round(shoulderW * 0.5) - 1, torsoTop - 1, shoulderW + 2, 5, look.cloak, 2);
      if (!isBack) {
        px(ctx, cx - 2 + chestShift, torsoTop + 2, look.trim.hi, 4, 4);
        px(ctx, cx - 1 + chestShift, torsoTop + 3, '#38bdf8', 2, 2);
      }
    }
    if (look.hasPauldrons) {
      const pp = look.kind === 'paladin' ? look.trim : look.primary;
      shape(ctx, cx - Math.round(shoulderW * 0.5) - 3, torsoTop - 1, 7, 6, pp, 2);
      shape(ctx, cx + Math.round(shoulderW * 0.5) - 4, torsoTop - 1, 7, 6, pp, 2);
    }
    // Grounded leather waist belt & gold buckle
    px(ctx, cx - Math.round(waistW * 0.5) - 1, torsoTop + 11, '#2b180c', waistW + 2, 3);
    px(ctx, cx - Math.round(waistW * 0.5), torsoTop + 11, '#5e391e', waistW, 2);
    if (!isBack) {
      px(ctx, cx - 2 + chestShift, torsoTop + 11, look.trim.mid, 4, 3);
      px(ctx, cx - 1 + chestShift, torsoTop + 11, look.trim.hi, 2, 1);
    }

    // Back-view cape & sheathed weapon layered cleanly OVER back
    if (!capeBehind) {
      drawCape();
      if (isBackGearSheathed && eq.weapon) {
        drawSheathedWeapon64(ctx, eq.weapon, cx, torsoTop, look.trim);
      }
    }

    // 6. Front Arm + Combat Weapon OR Skilling Tool Prop!
    const frontArmX = isSide
      ? cx - 2 + Math.round(armSwing * 0.9)
      : cx + Math.round(shoulderW * 0.5) - 1;
    let frontArmY = torsoTop + 2 + (isSide ? 0 : Math.round(armSwing * 0.6));
    if (isAttackPose) frontArmY += pose.includes('windup') || pose.includes('raise') ? -4 : 1;
    if (isMine || isChop || isSmith) frontArmY += isActionHit ? 2 : -5;
    if (isForage) frontArmY += 3;
    drawArm(frontArmX, frontArmY, true);

    const hx = frontArmX + 3;
    const hy = frontArmY + 9;
    if (isFishing) {
      const fPal = getFishingToolPalette(eq.weapon);
      const tipX = hx + 20;
      const tipY = hy - (isActionHit ? 15 : 19);
      pxLine(ctx, hx - 1, hy + 1, tipX, tipY, '#2b1508', 3);
      pxLine(ctx, hx - 1, hy + 1, tipX, tipY, fPal.shaft, 1);
      px(ctx, hx + 2, hy - 1, fPal.accent, 3, 3);
    } else if (isMine || isChop || isCook || isSmith || isForage) {
      drawSkillingProp64(ctx, { isMine, isChop, isCook, isSmith, isForage, isActionHit }, hx, hy);
    } else if (!isBackGearSheathed && eq.weapon) {
      drawMainWeapon64(ctx, eq.weapon, classId, hx, hy, weaponAngleDeg, look.trim, isAttackPose);
    }

    // 7. Expressive Sculpted 64px JRPG Head, Colored Eyes, Hair, Eyewear & Helm!
    px(ctx, cx - 3, torsoTop - 3, look.skin.sh, 6, 4);
    px(ctx, cx - 2, torsoTop - 3, look.skin.mid, 4, 3);
    const headLeft = cx - Math.round(headW * 0.5);
    drawSculptedHead64(ctx, headLeft, headY, headW, headH, look.skin, classId === 'wizard');

    if (!isBack && !isBackDiag) {
      const faceShift = isSide ? 4 : isFrontDiag ? 2 : 0;
      const eyeY = headY + 7;
      const eyeW = isSide ? 3 : 4;
      const drawEye = (ex: number) => {
        px(ctx, ex, eyeY, '#f8fafc', eyeW, 3);
        px(ctx, ex + 1, eyeY, look.eyeHex, Math.max(2, eyeW - 1), 3);
        px(ctx, ex + 1, eyeY + 1, '#0f172a', Math.max(1, eyeW - 2), 2);
        px(ctx, ex + 1, eyeY, '#ffffff', 1, 1);
        px(ctx, ex, eyeY - 2, look.hair.sh, eyeW, 1);
      };
      if (isSide) drawEye(cx + 3);
      else {
        drawEye(cx - 6 + faceShift);
        drawEye(cx + 2 + faceShift);
      }
      px(ctx, cx - 1 + faceShift, headY + 13, look.skin.out, 3, 1);
      if (eq.eyewear) drawEyewear64(ctx, eq.eyewear, cx, headLeft, headW, headY, eyeY, faceShift, isSide);
    }

    // 8. Layered Hair (hidden if full steel helm equipped)
    const helmId = (eq.helm ?? '').toLowerCase();
    const isFullHelm = helmId.includes('greathelm') || helmId.includes('barbute') || helmId.includes('plate') || helmId.includes('iron_coif') || helmId.includes('bronze_helm') || helmId.includes('steel_helm') || helmId.includes('mithril_helm');
    if (!isFullHelm) {
      if (isBack || isBackDiag) {
        shape(ctx, headLeft - 1, headY - 2, headW + 2, headH + 1, look.hair, 3);
        px(ctx, headLeft + 3, headY + 1, look.hair.hi, headW - 6, 2);
        if (hairStyle === 'long') {
          flaredPiece(ctx, cx + Math.round(sway * 0.5), headY + 8, headW + 2, headW + 5, 20, look.hair);
        }
      } else {
        shape(ctx, headLeft - 1, headY - 3, headW + 2, 8, look.hair, 3);
        px(ctx, headLeft + 3, headY - 1, look.hair.hi, headW - 6, 2);
        if (hairStyle === 'spiky') {
          shape(ctx, headLeft - 2, headY - 6, 6, 6, look.hair, 2);
          shape(ctx, cx - 3, headY - 7, 7, 7, look.hair, 2);
          shape(ctx, cx + 3, headY - 5, 6, 6, look.hair, 2);
        }
        const sideLen = hairStyle === 'long' ? 13 : 8;
        px(ctx, headLeft - 1, headY + 4, look.hair.mid, 3, sideLen);
        if (!isSide) px(ctx, headLeft + headW - 2, headY + 4, look.hair.mid, 3, sideLen);
        px(ctx, headLeft + 3, headY + 4, look.hair.mid, 3, 3);
        px(ctx, headLeft + 8, headY + 4, look.hair.sh, 4, 3);
      }
    }

    // 9. Headgear / Helms / Wizard Hats / Ranger Hoods / Crowns!
    if (helmId || hairStyle === 'hooded') {
      drawHelm64(ctx, helmId || 'hood', cx, headLeft, headY, headW, headH, look, isBack || isBackDiag, isSide, sway);
    }

    ctx.restore();
  });

  return applyPixelOutline(canvas, '#1c140f');
}

function drawEyewear64(
  ctx: CanvasRenderingContext2D,
  eyewear: string,
  cx: number,
  hx: number,
  headW: number,
  headY: number,
  eyeY: number,
  faceShift: number,
  isSide: boolean
): void {
  const e = eyewear.toLowerCase();
  if (e.includes('goggle')) {
    const gy = headY + 2;
    px(ctx, hx, gy + 1, '#3b2414', headW, 2);
    shape(ctx, cx - 6 + faceShift, gy - 1, 6, 5, makeSwatch('#38bdf8', '#e0f2fe', '#0284c7', '#78350f'), 2);
    if (!isSide) shape(ctx, cx + 1 + faceShift, gy - 1, 6, 5, makeSwatch('#38bdf8', '#e0f2fe', '#0284c7', '#78350f'), 2);
  } else if (e.includes('monocle')) {
    const mx = isSide ? cx + 2 : cx + 1 + faceShift;
    px(ctx, mx, eyeY - 1, '#fde047', 6, 1);
    px(ctx, mx, eyeY + 3, '#fde047', 6, 1);
    px(ctx, mx + 5, eyeY, '#fde047', 1, 6);
  } else if (e.includes('mask') || e.includes('visor')) {
    px(ctx, hx + 1, eyeY - 1, '#1e1b2e', headW - 2, 5);
    px(ctx, cx - 5 + faceShift, eyeY, '#7dd3fc', 3, 2);
    if (!isSide) px(ctx, cx + 2 + faceShift, eyeY, '#7dd3fc', 3, 2);
  } else {
    // Brass scholar spectacles
    const xs = isSide ? [cx + 2] : [cx - 7 + faceShift, cx + 1 + faceShift];
    for (const gx of xs) {
      px(ctx, gx, eyeY - 1, '#d97706', 6, 1);
      px(ctx, gx, eyeY + 3, '#d97706', 6, 1);
      px(ctx, gx, eyeY, '#d97706', 1, 3);
      px(ctx, gx + 5, eyeY, '#d97706', 1, 3);
      px(ctx, gx + 1, eyeY, 'rgba(186, 230, 253, 0.35)', 4, 3);
    }
  }
}

function drawHelm64(
  ctx: CanvasRenderingContext2D,
  helmId: string,
  cx: number,
  hx: number,
  headY: number,
  headW: number,
  headH: number,
  look: ResolvedGearLook,
  isRear: boolean,
  isSide: boolean,
  sway: number
): void {
  if (helmId.includes('hat') || helmId.includes('mage') || helmId.includes('wizard') || helmId.includes('astral') || helmId.includes('pointed')) {
    shape(ctx, hx - 5, headY + 1, headW + 10, 5, look.primary, 2);
    flaredPiece(ctx, cx, headY - 10, 5, headW + 2, 12, look.primary);
    shape(ctx, cx - 2 + Math.round(sway * 0.4), headY - 13, 6, 5, look.primary, 2);
    px(ctx, hx, headY - 1, look.trim.mid, headW, 3);
    if (!isRear) px(ctx, cx - 2, headY - 2, look.trim.hi, 4, 4);
  } else if (helmId.includes('hood') || helmId.includes('cowl') || helmId.includes('ranger')) {
    shape(ctx, hx - 2, headY - 4, headW + 4, 9, look.primary, 3);
    px(ctx, hx - 1, headY + 3, look.trim.mid, headW + 2, 2);
    if (isRear) {
      shape(ctx, hx - 2, headY + 2, headW + 4, headH - 2, look.primary, 3);
    } else {
      shape(ctx, hx - 2, headY + 3, 4, 12, look.primary, 2);
      if (!isSide) shape(ctx, hx + headW - 2, headY + 3, 4, 12, look.primary, 2);
    }
  } else if (helmId.includes('circlet') || helmId.includes('crown') || helmId.includes('tiara') || helmId.includes('band')) {
    px(ctx, hx, headY + 1, look.trim.out, headW, 3);
    px(ctx, hx + 1, headY + 1, look.trim.mid, headW - 2, 2);
    px(ctx, hx + 2, headY + 1, look.trim.hi, headW - 4, 1);
    if (!isRear) {
      px(ctx, cx - 2, headY - 1, look.trim.hi, 4, 4);
      px(ctx, cx - 1, headY, '#38bdf8', 2, 2);
    }
  } else if (helmId.includes('cap') || helmId.includes('beret') || helmId.includes('chef')) {
    const pal = helmId.includes('chef') ? makeSwatch('#f8fafc', '#ffffff', '#cbd5e1', '#64748b') : look.primary;
    shape(ctx, hx - 3, headY, headW + 6, 5, pal, 2);
    shape(ctx, hx - 1, headY - 6, headW + 2, 8, pal, 3);
  } else {
    // Plumed Steel / Bronze / Iron Knight Barbute Helm!
    const steel = helmId.includes('bronze')
      ? makeSwatch('#b57234', '#f2b878', '#6e3f16', '#331a08')
      : makeSwatch('#aeb9c9', '#f1f5f9', '#64748b', '#1e293b');
    shape(ctx, cx - 3 + Math.round(sway * 0.4), headY - 10, 8, 8, look.cloak, 3);
    shape(ctx, hx - 1, headY - 4, headW + 2, 9, steel, 3);
    px(ctx, hx, headY + 3, look.trim.mid, headW, 2);
    if (isRear) {
      shape(ctx, hx - 1, headY + 2, headW + 2, headH - 2, steel, 3);
    } else {
      shape(ctx, hx - 1, headY + 4, 4, 10, steel, 2);
      if (!isSide) shape(ctx, hx + headW - 3, headY + 4, 4, 10, steel, 2);
    }
  }
}

function drawSheathedWeapon64(
  ctx: CanvasRenderingContext2D,
  weapon: string,
  cx: number,
  torsoTop: number,
  trim: Swatch
): void {
  const w = weapon.toLowerCase();
  if (w.includes('bow')) {
    shape(ctx, cx - 9, torsoTop - 3, 6, 14, makeSwatch('#784421', '#a66538', '#452410', '#1f0e05'), 2);
    px(ctx, cx - 8, torsoTop - 6, '#f8fafc', 2, 3);
    px(ctx, cx - 5, torsoTop - 5, '#ef4444', 2, 3);
  } else if (w.includes('staff') || w.includes('wand')) {
    pxLine(ctx, cx - 7, torsoTop - 9, cx + 8, torsoTop + 18, '#451a03', 3);
    pxLine(ctx, cx - 7, torsoTop - 9, cx + 8, torsoTop + 18, '#b45309', 1);
    shape(ctx, cx - 10, torsoTop - 13, 7, 7, makeSwatch('#38bdf8', '#ffffff', '#0284c7', '#1e3a8a'), 3);
  } else {
    pxLine(ctx, cx - 8, torsoTop - 6, cx + 8, torsoTop + 17, '#1e293b', 4);
    pxLine(ctx, cx - 8, torsoTop - 6, cx + 8, torsoTop + 17, '#cbd5e1', 2);
    px(ctx, cx - 10, torsoTop - 7, trim.hi, 6, 3);
  }
}

function drawOffhand64(
  ctx: CanvasRenderingContext2D,
  offhand: string,
  hx: number,
  hy: number,
  primary: Swatch,
  trim: Swatch
): void {
  const o = offhand.toLowerCase();
  if (o.includes('tome') || o.includes('book') || o.includes('orb') || o.includes('focus')) {
    shape(ctx, hx - 5, hy - 2, 11, 8, makeSwatch('#7c2d12', '#b45309', '#431407', '#1c0a04'), 2);
    px(ctx, hx - 4, hy - 1, '#fef9c3', 4, 6);
    px(ctx, hx + 1, hy - 1, '#fef9c3', 4, 6);
  } else {
    shape(ctx, hx - 5, hy - 5, 11, 14, primary, 3);
    px(ctx, hx - 4, hy - 4, trim.mid, 9, 1);
    px(ctx, hx - 1, hy - 1, trim.hi, 3, 6);
    px(ctx, hx - 3, hy + 1, trim.hi, 7, 2);
  }
}

function drawMainWeapon64(
  ctx: CanvasRenderingContext2D,
  weapon: string,
  classId: ClassId,
  hx: number,
  hy: number,
  angleDeg: number,
  trim: Swatch,
  isAttackPose: boolean
): void {
  const w = weapon.toLowerCase();
  if (w.includes('bow') || w.includes('recurve') || (classId === 'ranger' && w.includes('slingshot'))) {
    const bx = hx + 5;
    pxLine(ctx, bx - 2, hy - 13, bx + 4, hy - 5, '#451a03', 3);
    pxLine(ctx, bx + 4, hy - 5, bx + 4, hy + 5, '#78350f', 3);
    pxLine(ctx, bx + 4, hy + 5, bx - 2, hy + 13, '#451a03', 3);
    pxLine(ctx, bx - 1, hy - 12, bx - 2 - (isAttackPose ? 3 : 0), hy, '#e2e8f0', 1);
    pxLine(ctx, bx - 2 - (isAttackPose ? 3 : 0), hy, bx - 1, hy + 12, '#e2e8f0', 1);
    if (isAttackPose) pxLine(ctx, bx - 4, hy, bx + 12, hy, '#fef08a', 2);
    return;
  }
  if (w.includes('staff') || w.includes('wand') || w.includes('scepter') || classId === 'wizard') {
    const lift = isAttackPose ? -6 : 0;
    const orbCol = w.includes('ember') || w.includes('flame') || w.includes('caldera')
      ? makeSwatch('#fb923c', '#fef08a', '#c2410c', '#431407')
      : w.includes('void') || w.includes('lich')
        ? makeSwatch('#c084fc', '#faf5ff', '#7e22ce', '#3b0764')
        : makeSwatch('#38bdf8', '#ffffff', '#0284c7', '#1e3a8a');
    pxLine(ctx, hx + 1, hy + 11, hx + 3, hy - 15 + lift, '#3b1c0a', 4);
    pxLine(ctx, hx + 1, hy + 11, hx + 3, hy - 15 + lift, '#92400e', 2);
    shape(ctx, hx - 1, hy - 21 + lift, 8, 8, orbCol, 3);
    return;
  }
  if (w.includes('pickaxe')) {
    drawSkillingProp64(ctx, { isMine: true, isChop: false, isCook: false, isSmith: false, isForage: false, isActionHit: isAttackPose }, hx, hy);
    return;
  }
  if (w.includes('hatchet') || w.includes('woodaxe')) {
    drawSkillingProp64(ctx, { isMine: false, isChop: true, isCook: false, isSmith: false, isForage: false, isActionHit: isAttackPose }, hx, hy);
    return;
  }

  // Tempered Blade / Greatsword / Battleaxe / Club angled dynamically!
  const isHeavy = w.includes('great') || w.includes('claymore') || w.includes('battleaxe') || w.includes('maul');
  const isWood = w.includes('stick') || w.includes('club') || w.includes('branch');
  const len = isHeavy ? 25 : 19;
  const rad = (angleDeg * Math.PI) / 180;
  const tx = hx + Math.round(Math.cos(rad) * len);
  const ty = hy + Math.round(Math.sin(rad) * len);
  const bladeCol = isWood ? '#9c6638' : w.includes('bronze') ? '#e09a56' : w.includes('mithril') ? '#7dd3fc' : w.includes('caldera') ? '#fb923c' : '#cbd5e1';
  pxLine(ctx, hx, hy, tx, ty, '#1e293b', isHeavy ? 5 : 4);
  pxLine(ctx, hx, hy, tx, ty, bladeCol, isHeavy ? 3 : 2);
  if (!isWood) {
    pxLine(ctx, hx, hy, Math.round((hx + tx) * 0.55), Math.round((hy + ty) * 0.55), '#ffffff', 1);
    px(ctx, hx - 3, hy - 2, trim.mid, 7, 3);
    px(ctx, hx - 2, hy - 2, trim.hi, 5, 1);
  }
}

function drawSkillingProp64(
  ctx: CanvasRenderingContext2D,
  flags: { isMine: boolean; isChop: boolean; isCook: boolean; isSmith: boolean; isForage: boolean; isActionHit: boolean },
  hx: number,
  hy: number
): void {
  const { isMine, isChop, isCook, isSmith, isActionHit } = flags;
  if (isMine) {
    const tx = hx + (isActionHit ? 15 : 4);
    const ty = hy + (isActionHit ? 5 : -14);
    pxLine(ctx, hx - 2, hy + 2, tx, ty, '#3b1d0c', 4);
    pxLine(ctx, hx - 2, hy + 2, tx, ty, '#a16207', 2);
    pxLine(ctx, tx - 6, ty - 3, tx + 6, ty + 4, '#1e293b', 4);
    pxLine(ctx, tx - 6, ty - 3, tx + 6, ty + 4, '#cbd5e1', 2);
  } else if (isChop) {
    const tx = hx + (isActionHit ? 15 : 5);
    const ty = hy + (isActionHit ? 3 : -13);
    pxLine(ctx, hx - 2, hy + 2, tx, ty, '#3b1d0c', 4);
    pxLine(ctx, hx - 2, hy + 2, tx, ty, '#92400e', 2);
    shape(ctx, tx - 3, ty - 4, 9, 8, makeSwatch('#94a3b8', '#f8fafc', '#475569', '#1e293b'), 2);
  } else if (isSmith) {
    const tx = hx + (isActionHit ? 12 : 3);
    const ty = hy + (isActionHit ? 2 : -12);
    pxLine(ctx, hx - 1, hy + 1, tx, ty, '#3b1d0c', 3);
    shape(ctx, tx - 4, ty - 3, 9, 6, makeSwatch('#475569', '#cbd5e1', '#1e293b', '#0f172a'), 2);
  } else if (isCook) {
    // Cast-iron skillet / wooden cooking ladle!
    const tx = hx + (isActionHit ? 12 : 8);
    const ty = hy + (isActionHit ? 0 : -3);
    pxLine(ctx, hx, hy, tx, ty, '#1e293b', 3);
    shape(ctx, tx - 2, ty - 3, 10, 7, makeSwatch('#334155', '#64748b', '#0f172a', '#020617'), 3);
    px(ctx, tx, ty - 1, '#fb923c', 5, 3);
  } else {
    // Herb foraging cluster
    px(ctx, hx + 1, hy, '#166534', 5, 4);
    px(ctx, hx + 2, hy - 1, '#4ade80', 4, 3);
    px(ctx, hx + 3, hy - 2, '#fef08a', 2, 2);
  }
}
