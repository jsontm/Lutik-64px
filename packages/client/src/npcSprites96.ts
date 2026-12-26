/**
 * Native 96x96 HD Sculpted Town NPCs for Real Lutik (Test Server 3)
 * All 19 NPC roles x 7 living poses (idle0, idle1, blink, work0, work1, walkL, walkR).
 * Grounded soles locked flush at y = 87 (exact 87/96 === 43.5/48 match with renderer.ts shadows & labels!).
 * Matches our 96x96 HD heroes pixel-for-pixel in proportion, shading, and crisp 1-HD-pixel ink outline.
 */

import { applyPixelOutline, fillPixelEllipse, makeCanvas, px } from './pixelArt';
import type { NpcPose, NpcSpriteRole } from './sprites';

interface Swatch {
  hi: string;
  mid: string;
  sh: string;
  deep: string;
}

function sw(mid: string, hi: string, sh: string, deep: string): Swatch {
  return { mid, hi, sh, deep };
}

function roundedBox(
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

function shadedPiece(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  s: Swatch,
  r = 3
): void {
  roundedBox(ctx, x, y, w, h, r, s.sh);
  roundedBox(ctx, x + 1, y + 1, w - 2, h - 2, Math.max(0, r - 1), s.mid);
  if (w >= 6 && h >= 5) {
    const pad = Math.min(r + 1, Math.floor(w / 3));
    px(ctx, x + pad, y + 1, s.hi, Math.max(2, w - pad * 2), 2);
    px(ctx, x + 1, y + 2, s.hi, 1, Math.max(2, h - 5));
    px(ctx, x + pad, y + h - 2, s.deep, Math.max(2, w - pad * 2), 1);
    px(ctx, x + w - 2, y + 3, s.sh, 1, Math.max(2, h - 5));
  }
}

function drawHead96(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  hw: number,
  hh: number,
  skin: Swatch,
  isSlim: boolean
): void {
  for (let r = 0; r < hh; r++) {
    const f = r / Math.max(1, hh - 1);
    let frac = 1.0;
    if (f < 0.28) {
      const u = (0.28 - f) / 0.28;
      frac = Math.sqrt(Math.max(0.28, 1 - u * u * 0.72));
    } else if (f > 0.6) {
      const u = (f - 0.6) / 0.4;
      frac = Math.max(isSlim ? 0.42 : 0.5, 1 - u * u * (isSlim ? 0.56 : 0.46));
    }
    const w = Math.max(6, Math.round(hw * frac));
    const x = Math.round(cx - w / 2);
    const y = Math.round(topY + r);
    px(ctx, x, y, skin.sh, w, 1);
    if (w > 2 && r > 0 && r < hh - 1) {
      px(ctx, x + 1, y, skin.mid, w - 2, 1);
      if (r >= 3 && r <= hh - 6 && w >= 12) {
        px(ctx, x + 2, y, skin.hi, Math.max(3, Math.floor((w - 5) * 0.44)), 1);
      }
      if (r >= hh - 4) {
        px(ctx, x + 1, y, skin.sh, w - 2, 1);
      } else if (w >= 10) {
        px(ctx, x + w - 3, y, skin.sh, 2, 1);
      }
    }
  }
}

interface NpcDesign {
  coat: Swatch;
  under: Swatch;
  trim: Swatch;
  pants: Swatch;
  boot: Swatch;
  hair: Swatch;
  skin: Swatch;
  eye: string;
  isSlim?: boolean;
  gown?: boolean;
  apron?: Swatch;
  cape?: Swatch;
  beard?: 'short' | 'full' | 'mustache';
  blush?: boolean;
  glasses?: boolean;
  hat?:
    | 'none'
    | 'merchant_brim'
    | 'beret'
    | 'wizard'
    | 'hood'
    | 'helm'
    | 'captain'
    | 'straw'
    | 'flower'
    | 'headband'
    | 'scholar'
    | 'miner_helm';
  prop?:
    | 'lantern'
    | 'hammer'
    | 'shears'
    | 'scales'
    | 'rod'
    | 'axe'
    | 'pick'
    | 'heal_staff'
    | 'mage_staff'
    | 'sword'
    | 'bow'
    | 'book'
    | 'ledger'
    | 'pet_basket'
    | 'cutlass';
}

const FAIR = sw('#eabc95', '#ffe5ca', '#be8a63', '#8a5b3b');
const TAN = sw('#d19969', '#efc499', '#9e6940', '#6e4222');
const PALE = sw('#f3d5be', '#fff2e6', '#c99c80', '#966b52');
const GOLD = sw('#eab308', '#fef08a', '#a16207', '#613904');
const SILVER = sw('#cbd5e1', '#ffffff', '#64748b', '#334155');
const BRONZE = sw('#c26d27', '#fdba74', '#7c3f12', '#472107');
const LEATHER_BOOT = sw('#5e3920', '#8f5c38', '#381f0f', '#1f1006');
const DARK_SLATE = sw('#3b4354', '#5c6880', '#232836', '#12161f');
const IVORY = sw('#ede8dc', '#ffffff', '#c2b9a5', '#8c8372');

const NPC_DESIGNS: Record<NpcSpriteRole, NpcDesign> = {
  merchant: {
    // Bram the Quartermaster: iconic wide-brim merchant hat, warm beard, leather coat & glowing brass lantern!
    coat: sw('#784c2b', '#a86f42', '#4d2e17', '#2b180b'),
    under: sw('#2e6e44', '#4fa66c', '#1b452a', '#0e2918'),
    trim: GOLD,
    pants: DARK_SLATE,
    boot: LEATHER_BOOT,
    hair: sw('#59361e', '#855331', '#361e0f', '#1c0e06'),
    skin: TAN,
    eye: '#d97706',
    beard: 'full',
    hat: 'merchant_brim',
    prop: 'lantern'
  },
  blacksmith: {
    // Orin the Master Smith: heavy soot-tanned leather smithing apron, broad arms, iron hammer!
    coat: sw('#473b35', '#705f56', '#2b231f', '#171210'),
    under: sw('#7a3222', '#ad4c36', '#4d1d13', '#2b0e08'),
    trim: BRONZE,
    pants: DARK_SLATE,
    boot: LEATHER_BOOT,
    apron: sw('#6e4223', '#9e6238', '#452611', '#261408'),
    hair: sw('#334155', '#64748b', '#1e293b', '#0f172a'),
    skin: TAN,
    eye: '#d97706',
    beard: 'full',
    prop: 'hammer'
  },
  stylist: {
    // Mira the Royal Stylist: mulberry-plum velvet gown, gold corset, rose coiffure & gleaming silver shears!
    coat: sw('#782d94', '#a852c7', '#4b185e', '#290b36'),
    under: sw('#f5d0e6', '#ffffff', '#cf99ba', '#9c6888'),
    trim: GOLD,
    pants: sw('#4b185e', '#782d94', '#290b36', '#17051f'),
    boot: sw('#3b1947', '#6d2c8a', '#210d29', '#120517'),
    hair: sw('#c93e7c', '#f472b6', '#821c4c', '#4a0c29'),
    skin: PALE,
    eye: '#9333ea',
    isSlim: true,
    gown: true,
    blush: true,
    hat: 'flower',
    prop: 'shears'
  },
  exchange: {
    // Clerk Aurelia: tailored burgundy Grand Exchange coat, merchant beret & golden balance scales!
    coat: sw('#8c2222', '#c44545', '#571212', '#300808'),
    under: IVORY,
    trim: GOLD,
    pants: sw('#571212', '#8c2222', '#300808', '#1a0404'),
    boot: LEATHER_BOOT,
    hair: sw('#4a2c1d', '#7a4d36', '#29170e', '#140a05'),
    skin: FAIR,
    eye: '#16a34a',
    isSlim: true,
    gown: true,
    blush: true,
    hat: 'beret',
    prop: 'scales'
  },
  banker: {
    // Royal Bank Master: navy-and-gold frock coat, silver hair, merchant beret & gilt coin ledger!
    coat: sw('#244578', '#4772b5', '#152a4a', '#0a1629'),
    under: IVORY,
    trim: GOLD,
    pants: DARK_SLATE,
    boot: LEATHER_BOOT,
    hair: sw('#cbd5e1', '#ffffff', '#8c9eb3', '#526173'),
    skin: FAIR,
    eye: '#2563eb',
    glasses: true,
    beard: 'mustache',
    hat: 'beret',
    prop: 'ledger'
  },
  healer: {
    // Sanctuary Healer: radiant ivory & emerald sanctuary vestments, golden hair wreath & healing staff!
    coat: IVORY,
    under: sw('#228a62', '#45bd8e', '#14593e', '#0a3323'),
    trim: GOLD,
    pants: IVORY,
    boot: sw('#c2b9a5', '#ede8dc', '#8c8372', '#595246'),
    hair: sw('#e2b13c', '#fef08a', '#9e7018', '#5c3e09'),
    skin: PALE,
    eye: '#2563eb',
    isSlim: true,
    gown: true,
    blush: true,
    hat: 'flower',
    prop: 'heal_staff'
  },
  pq: {
    // Captain / Party Quest Herald: royal cobalt surcoat over burnished steel plate & crest helm!
    coat: sw('#2c5aa0', '#588fe0', '#1a3869', '#0d1e3b'),
    under: SILVER,
    trim: GOLD,
    pants: SILVER,
    boot: sw('#475569', '#94a3b8', '#1e293b', '#0f172a'),
    cape: sw('#b91c1c', '#ef4444', '#7f1d1d', '#450a0a'),
    hair: sw('#734624', '#a66d40', '#452611', '#211006'),
    skin: FAIR,
    eye: '#2563eb',
    hat: 'helm',
    prop: 'sword'
  },
  angler: {
    // Old Barnaby: sun-weathered straw hat, sea-blue angler vest, full white beard & willow fishing rod!
    coat: sw('#2b6f8c', '#5aa4c4', '#184457', '#0c2530'),
    under: sw('#d9c9a3', '#f5ebd1', '#a69672', '#6e6147'),
    trim: BRONZE,
    pants: sw('#4f5c6b', '#76879c', '#313a45', '#1b2026'),
    boot: LEATHER_BOOT,
    hair: sw('#cbd5e1', '#ffffff', '#8c9eb3', '#526173'),
    skin: TAN,
    eye: '#0284c7',
    beard: 'full',
    hat: 'straw',
    prop: 'rod'
  },
  woodsman: {
    // Forester: deep woodland green tunic, warm fur-trimmed cloak, beard & gleaming woodcutter's axe!
    coat: sw('#356b34', '#5ea159', '#1f421f', '#0f240f'),
    under: sw('#7a5332', '#a8784e', '#4d321c', '#29190c'),
    trim: BRONZE,
    pants: sw('#4f3c2a', '#785e45', '#302317', '#1a120b'),
    boot: LEATHER_BOOT,
    cape: sw('#244f25', '#427d43', '#143015', '#081709'),
    hair: sw('#7c4620', '#b56d3b', '#47250e', '#210f04'),
    skin: TAN,
    eye: '#16a34a',
    beard: 'full',
    hat: 'headband',
    prop: 'axe'
  },
  miner: {
    // Ironpeak Master Miner: soot-dusted canvas tunic, sturdy mining helmet with lamp & iron pickaxe!
    coat: sw('#635449', '#917e70', '#3d332c', '#211b17'),
    under: sw('#473e38', '#6e625a', '#2b2521', '#14110f'),
    trim: BRONZE,
    pants: DARK_SLATE,
    boot: LEATHER_BOOT,
    apron: sw('#4a3c32', '#736052', '#2b221c', '#17110e'),
    hair: sw('#3b2c26', '#695147', '#1f1613', '#0d0907'),
    skin: TAN,
    eye: '#d97706',
    beard: 'short',
    hat: 'miner_helm',
    prop: 'pick'
  },
  slayer: {
    // Slayer Master: shadowy charcoal-violet hunter coat, silver-buckled bandolier, cowl hood & rune blade!
    coat: sw('#362c42', '#5f5073', '#1d1724', '#0e0b12'),
    under: sw('#6e1f2d', '#a33649', '#421019', '#21060b'),
    trim: SILVER,
    pants: sw('#231e2b', '#40384f', '#120f17', '#08060a'),
    boot: sw('#1f1a24', '#3b3345', '#0e0b12', '#050408'),
    cape: sw('#4f1722', '#82293a', '#2e0b12', '#170408'),
    hair: sw('#293145', '#4f5c78', '#151a29', '#090b14'),
    skin: PALE,
    eye: '#dc2626',
    hat: 'hood',
    prop: 'sword'
  },
  zahra: {
    // Zahra the Mystic Caravan Guide: crimson-rose desert silk robes, golden circlet & sunlit staff!
    coat: sw('#b8355b', '#e8688b', '#751c37', '#400b1b'),
    under: sw('#e6b85c', '#fef08a', '#a67a26', '#5e420e'),
    trim: GOLD,
    pants: sw('#751c37', '#b8355b', '#400b1b', '#21040c'),
    boot: LEATHER_BOOT,
    hair: sw('#292330', '#52475e', '#14111a', '#07050a'),
    skin: TAN,
    eye: '#d97706',
    isSlim: true,
    gown: true,
    blush: true,
    hat: 'headband',
    prop: 'mage_staff'
  },
  eirik: {
    // Eirik the Frostholm Warden: steel-blue Nordic fur-trimmed coat, blonde braided beard & battle axe!
    coat: sw('#395b7d', '#648fb8', '#22384f', '#101d2b'),
    under: IVORY,
    trim: SILVER,
    pants: DARK_SLATE,
    boot: LEATHER_BOOT,
    cape: sw('#cbd5e1', '#ffffff', '#8c9eb3', '#526173'),
    hair: sw('#d9a74a', '#fef08a', '#966c1f', '#4a320a'),
    skin: FAIR,
    eye: '#2563eb',
    beard: 'full',
    prop: 'axe'
  },
  instructor_knight: {
    // Knight Commander: polished silver plate, royal blue tabard, gold trim, plumed helm & broadsword!
    coat: sw('#3b62a8', '#6a96e0', '#1e3969', '#0d1d38'),
    under: SILVER,
    trim: GOLD,
    pants: SILVER,
    boot: sw('#64748b', '#cbd5e1', '#334155', '#1e293b'),
    cape: sw('#1d4ed8', '#60a5fa', '#1e3a8a', '#0f172a'),
    hair: sw('#734624', '#a66d40', '#452611', '#211006'),
    skin: FAIR,
    eye: '#2563eb',
    hat: 'helm',
    prop: 'sword'
  },
  instructor_wizard: {
    // Archmage Selene / Wizard Instructor: starry royal-indigo robes, pointed arcane hat & crystal staff!
    coat: sw('#532c91', '#8a5cd4', '#301759', '#190a30'),
    under: sw('#1e3a8a', '#3b82f6', '#172554', '#0b1129'),
    trim: GOLD,
    pants: sw('#301759', '#532c91', '#190a30', '#0c041a'),
    boot: sw('#2e1a47', '#583482', '#190c29', '#0c0514'),
    hair: sw('#cbd5e1', '#ffffff', '#8c9eb3', '#526173'),
    skin: PALE,
    eye: '#9333ea',
    gown: true,
    beard: 'full',
    hat: 'wizard',
    prop: 'mage_staff'
  },
  instructor_ranger: {
    // Ranger Captain: emerald woodland brigandine, hooded hunter cloak, auburn hair & recurve longbow!
    coat: sw('#266e42', '#4ea86e', '#154227', '#092112'),
    under: sw('#784c2b', '#a86f42', '#4d2e17', '#2b180b'),
    trim: BRONZE,
    pants: sw('#473828', '#6e5840', '#2b2117', '#17100a'),
    boot: LEATHER_BOOT,
    cape: sw('#1b5230', '#388554', '#0f301c', '#06170d'),
    hair: sw('#bc2f38', '#f27272', '#781822', '#3b0910'),
    skin: FAIR,
    eye: '#16a34a',
    isSlim: true,
    hat: 'hood',
    prop: 'bow'
  },
  pet_keeper: {
    // Pip / Pet Sanctuary Keeper: warm russet handler coat, cream scarf, flower hairband & cozy pet basket!
    coat: sw('#9c6838', '#cf965d', '#613c1b', '#2e1a09'),
    under: sw('#e6dec8', '#ffffff', '#b8ae95', '#7d7562'),
    trim: GOLD,
    pants: sw('#4d6b3c', '#769e5d', '#2e4223', '#172410'),
    boot: LEATHER_BOOT,
    hair: sw('#a66d40', '#d99a66', '#693f1f', '#331c0b'),
    skin: FAIR,
    eye: '#16a34a',
    isSlim: true,
    blush: true,
    hat: 'flower',
    prop: 'pet_basket'
  },
  librarian: {
    // Royal Archivist: scholar indigo velvet gown, silver spectacles, velvet cap & illuminated tome!
    coat: sw('#45386e', '#7360ad', '#281f42', '#130e21'),
    under: IVORY,
    trim: GOLD,
    pants: sw('#281f42', '#45386e', '#130e21', '#090612'),
    boot: LEATHER_BOOT,
    hair: sw('#cbd5e1', '#ffffff', '#8c9eb3', '#526173'),
    skin: PALE,
    eye: '#2563eb',
    isSlim: true,
    gown: true,
    glasses: true,
    hat: 'scholar',
    prop: 'book'
  },
  sea_captain: {
    // Captain Vance (Dawnrunner): navy gold-braided captain coat, tricorn hat, rugged beard & brass cutlass!
    coat: sw('#1d3b61', '#3b679e', '#0f223b', '#07111f'),
    under: IVORY,
    trim: GOLD,
    pants: DARK_SLATE,
    boot: LEATHER_BOOT,
    cape: sw('#132842', '#294e7a', '#091526', '#040a14'),
    hair: sw('#2e374a', '#53617d', '#181d29', '#090b12'),
    skin: TAN,
    eye: '#2563eb',
    beard: 'full',
    hat: 'captain',
    prop: 'cutlass'
  }
};

function drawNpcProp96(
  ctx: CanvasRenderingContext2D,
  prop: NonNullable<NpcDesign['prop']>,
  hx: number,
  hy: number,
  isWorkLift: boolean
): void {
  const dy = isWorkLift ? -4 : 0;
  if (prop === 'lantern') {
    // Warm glowing brass quartermaster lantern!
    px(ctx, hx - 1, hy + dy - 2, '#925e0e', 4, 3);
    px(ctx, hx - 3, hy + dy + 1, '#eab308', 8, 2);
    px(ctx, hx - 4, hy + dy + 3, '#b45309', 10, 9);
    px(ctx, hx - 2, hy + dy + 4, '#f59e0b', 6, 7);
    px(ctx, hx - 1, hy + dy + 5, '#fef08a', 4, 5);
    px(ctx, hx, hy + dy + 6, '#ffffff', 2, 2);
    px(ctx, hx - 3, hy + dy + 12, '#78350f', 8, 2);
  } else if (prop === 'hammer') {
    px(ctx, hx - 1, hy + dy - 18, '#7c4b26', 4, 24);
    px(ctx, hx, hy + dy - 18, '#b07443', 1, 22);
    shadedPiece(ctx, hx - 7, hy + dy - 23, 16, 9, SILVER, 2);
  } else if (prop === 'shears') {
    px(ctx, hx - 1, hy + dy - 15, '#e2e8f0', 3, 16);
    px(ctx, hx + 2, hy + dy - 13, '#94a3b8', 3, 14);
    px(ctx, hx, hy + dy - 15, '#ffffff', 1, 10);
    shadedPiece(ctx, hx - 2, hy + dy + 1, 8, 5, GOLD, 2);
  } else if (prop === 'scales') {
    px(ctx, hx, hy + dy - 17, '#d4a635', 3, 20);
    px(ctx, hx - 8, hy + dy - 17, '#fef08a', 19, 3);
    px(ctx, hx - 7, hy + dy - 14, '#eab308', 1, 8);
    px(ctx, hx + 9, hy + dy - 14, '#eab308', 1, 8);
    shadedPiece(ctx, hx - 10, hy + dy - 6, 7, 4, GOLD, 1);
    shadedPiece(ctx, hx + 6, hy + dy - 6, 7, 4, GOLD, 1);
  } else if (prop === 'rod') {
    px(ctx, hx + 1, hy + dy - 28, '#925420', 3, 34);
    px(ctx, hx + 2, hy + dy - 28, '#cf884a', 1, 30);
    px(ctx, hx + 4, hy + dy - 26, '#bae6fd', 1, 24);
    px(ctx, hx + 3, hy + dy - 2, '#ef4444', 3, 3);
  } else if (prop === 'axe') {
    px(ctx, hx - 1, hy + dy - 22, '#7c4b26', 4, 30);
    shadedPiece(ctx, hx + 2, hy + dy - 21, 10, 11, SILVER, 2);
    px(ctx, hx + 10, hy + dy - 19, '#ffffff', 2, 7);
  } else if (prop === 'pick') {
    px(ctx, hx - 1, hy + dy - 18, '#7c4b26', 4, 26);
    shadedPiece(ctx, hx - 8, hy + dy - 21, 19, 5, SILVER, 2);
    px(ctx, hx - 9, hy + dy - 18, '#94a3b8', 3, 3);
    px(ctx, hx + 9, hy + dy - 18, '#94a3b8', 3, 3);
  } else if (prop === 'heal_staff' || prop === 'mage_staff') {
    px(ctx, hx - 1, hy + dy - 24, '#784421', 4, 42);
    px(ctx, hx, hy + dy - 24, '#b57445', 1, 40);
    const orbCol =
      prop === 'heal_staff'
        ? sw('#34d399', '#ecfdf5', '#059669', '#064e3b')
        : sw('#38bdf8', '#ffffff', '#0284c7', '#1e3a8a');
    shadedPiece(ctx, hx - 5, hy + dy - 33, 12, 12, orbCol, 5);
    px(ctx, hx - 2, hy + dy - 30, '#ffffff', 3, 3);
  } else if (prop === 'sword' || prop === 'cutlass') {
    px(ctx, hx - 1, hy + dy - 25, '#cbd5e1', 4, 25);
    px(ctx, hx, hy + dy - 25, '#ffffff', 1, 23);
    px(ctx, hx - 5, hy + dy, '#eab308', 12, 4);
    px(ctx, hx - 1, hy + dy + 4, '#6b3b1b', 4, 6);
  } else if (prop === 'bow') {
    px(ctx, hx + 2, hy + dy - 20, '#784421', 4, 34);
    px(ctx, hx + 4, hy + dy - 16, '#a66b38', 2, 26);
    px(ctx, hx, hy + dy - 19, '#e2e8f0', 1, 32);
  } else if (prop === 'book' || prop === 'ledger') {
    const cover =
      prop === 'ledger'
        ? sw('#1e3a8a', '#3b82f6', '#172554', '#0b1129')
        : sw('#7c2d12', '#b45309', '#431407', '#1c0a04');
    shadedPiece(ctx, hx - 4, hy + dy - 8, 13, 14, cover, 2);
    px(ctx, hx - 1, hy + dy - 5, '#fef9c3', 8, 8);
    px(ctx, hx + 1, hy + dy - 3, '#b45309', 4, 1);
    px(ctx, hx + 1, hy + dy - 1, '#b45309', 4, 1);
  } else if (prop === 'pet_basket') {
    shadedPiece(ctx, hx - 6, hy + dy - 2, 14, 11, BRONZE, 3);
    px(ctx, hx - 4, hy + dy - 6, '#925420', 10, 2);
    px(ctx, hx - 4, hy + dy - 5, '#925420', 2, 4);
    px(ctx, hx + 4, hy + dy - 5, '#925420', 2, 4);
    // Cute golden puppy ears peeking out!
    px(ctx, hx - 3, hy + dy - 4, '#f59e0b', 6, 4);
    px(ctx, hx - 1, hy + dy - 3, '#1e293b', 1, 1);
    px(ctx, hx + 1, hy + dy - 3, '#1e293b', 1, 1);
  }
}

export function drawNpc96(role: NpcSpriteRole, pose: NpcPose = 'idle0'): HTMLCanvasElement {
  const d = NPC_DESIGNS[role] ?? NPC_DESIGNS.merchant;
  const stride = pose === 'walkL' ? -3 : pose === 'walkR' ? 3 : 0;
  const breatheDy = pose === 'idle1' || pose === 'work1' ? 1 : pose === 'work0' ? -1 : 0;
  const isWorkLift = pose === 'work0';
  const blink = pose === 'blink';

  const cx = 48;
  const feetY = 87; // exact 87/96 === 43.5/48 alignment!
  const torsoTop = 37 + breatheDy;
  const headW = d.isSlim ? 24 : 26;
  const headH = 24;
  const headY = torsoTop - headH + 1;
  const shoulderW = d.isSlim ? 24 : 28;
  const waistW = d.isSlim ? 18 : 22;

  const raw = makeCanvas(96, 96, (ctx) => {
    // 1. Optional Flowing Cloak / Cape behind shoulders
    if (d.cape) {
      for (let r = 0; r < 38; r++) {
        const w = Math.round(shoulderW + 4 + (r / 37) * 10);
        const x = Math.round(cx - w / 2);
        px(ctx, x, torsoTop + 4 + r, d.cape.sh, w, 1);
        if (w > 2) px(ctx, x + 1, torsoTop + 4 + r, d.cape.mid, w - 2, 1);
        if (r === 35) px(ctx, x + 2, torsoTop + 4 + r, d.trim.mid, w - 4, 2);
      }
    }

    // 2. Grounded Legs & Laced Boots OR Tailored Velvet Gown
    if (d.gown) {
      const gownTop = torsoTop + 19;
      const gownH = feetY - gownTop - 1;
      for (let r = 0; r < gownH; r++) {
        const f = r / Math.max(1, gownH - 1);
        const w = Math.round(waistW + 3 + f * 15);
        const x = Math.round(cx - w / 2);
        px(ctx, x, gownTop + r, d.coat.sh, w, 1);
        px(ctx, x + 1, gownTop + r, d.coat.mid, w - 2, 1);
        // Sculpted gown pleats & sunlit left fold
        px(ctx, x + 3, gownTop + r, d.coat.hi, Math.max(2, Math.floor(w * 0.2)), 1);
        px(ctx, cx - 2, gownTop + r, d.coat.deep, 2, 1);
        px(ctx, cx + 4, gownTop + r, d.coat.sh, 2, 1);
        if (r === gownH - 4 || r === gownH - 3) {
          px(ctx, x + 2, gownTop + r, d.trim.hi, w - 4, 1);
        }
      }
      // Subtle boot tips peeking beneath gown hem
      shadedPiece(ctx, cx - 9, feetY - 5, 7, 5, d.boot, 2);
      shadedPiece(ctx, cx + 2, feetY - 5, 7, 5, d.boot, 2);
    } else {
      const lLift = stride > 0 ? 2 : 0;
      const rLift = stride < 0 ? 2 : 0;
      shadedPiece(ctx, cx - 10, torsoTop + 21, 9, 17 - lLift, d.pants, 2);
      shadedPiece(ctx, cx + 1, torsoTop + 21, 9, 17 - rLift, d.pants, 2);
      shadedPiece(ctx, cx - 11, feetY - 14 - lLift, 10, 14, d.boot, 3);
      shadedPiece(ctx, cx + 1, feetY - 14 - rLift, 10, 14, d.boot, 3);
      // Boot cuff trim
      px(ctx, cx - 10, feetY - 13 - lLift, d.boot.hi, 8, 2);
      px(ctx, cx + 2, feetY - 13 - rLift, d.boot.hi, 8, 2);
    }

    // 3. Arms & Cuffed Sleeves (Expressive pose motion!)
    const lArmX = cx - Math.round(shoulderW / 2) - 6;
    const rArmX = cx + Math.round(shoulderW / 2) - 1;
    const lArmY = torsoTop + 3 + Math.round(stride * 0.7);
    const rArmY = torsoTop + 3 - Math.round(stride * 0.7) + (isWorkLift ? -5 : pose === 'work1' ? 2 : 0);

    shadedPiece(ctx, lArmX, lArmY, 8, 17, d.coat, 3);
    px(ctx, lArmX + 1, lArmY + 13, d.trim.mid, 6, 3);
    shadedPiece(ctx, lArmX + 1, lArmY + 16, 6, 6, d.skin, 2);

    shadedPiece(ctx, rArmX, rArmY, 8, 17, d.coat, 3);
    px(ctx, rArmX + 1, rArmY + 13, d.trim.mid, 6, 3);
    shadedPiece(ctx, rArmX + 1, rArmY + 16, 6, 6, d.skin, 2);

    // 4. Sculpted Layered Torso, Lapels, Apron & Belted Waist
    shadedPiece(ctx, cx - Math.round(shoulderW / 2), torsoTop, shoulderW, 16, d.coat, 4);
    shadedPiece(ctx, cx - Math.round(waistW / 2), torsoTop + 12, waistW, 13, d.coat, 3);

    // Inner V-collar shirt & lapel detail
    px(ctx, cx - 4, torsoTop + 1, d.under.mid, 8, 12);
    px(ctx, cx - 3, torsoTop + 2, d.under.hi, 4, 8);
    px(ctx, cx - 6, torsoTop + 2, d.trim.mid, 2, 11);
    px(ctx, cx + 4, torsoTop + 2, d.trim.mid, 2, 11);

    // Optional Craftsman Apron (Orin the Blacksmith, Miner)
    if (d.apron) {
      shadedPiece(ctx, cx - 8, torsoTop + 6, 16, 23, d.apron, 2);
      px(ctx, cx - 6, torsoTop + 2, d.apron.sh, 2, 5);
      px(ctx, cx + 4, torsoTop + 2, d.apron.sh, 2, 5);
    }

    // Stitched Leather Belt & Brass Buckle
    px(ctx, cx - Math.round(waistW / 2) + 1, torsoTop + 17, '#2e1a0d', waistW - 2, 4);
    px(ctx, cx - 4, torsoTop + 16, d.trim.sh, 8, 6);
    px(ctx, cx - 3, torsoTop + 17, d.trim.hi, 6, 4);
    px(ctx, cx - 1, torsoTop + 18, '#2e1a0d', 2, 2);

    // 5. Detailed Trade Tool / Prop Held in Right Hand
    if (d.prop) {
      drawNpcProp96(ctx, d.prop, rArmX + 6, rArmY + 18, isWorkLift);
    }

    // 6. Neck & Sculpted 96px Oval Head
    px(ctx, cx - 4, torsoTop - 4, d.skin.sh, 8, 6);
    px(ctx, cx - 3, torsoTop - 4, d.skin.mid, 6, 4);

    // Long hair back layer behind face for female/slim NPCs
    if (d.isSlim) {
      shadedPiece(ctx, cx - Math.round(headW / 2) - 3, headY + 4, headW + 6, headH + 4, d.hair, 5);
    }

    drawHead96(ctx, cx, headY, headW, headH, d.skin, Boolean(d.isSlim));

    // Expressive Shaded Eyes with Catchlights, Eyebrows & Blink!
    const eyeY = headY + 10;
    for (const ex of [cx - 8, cx + 3]) {
      if (blink) {
        px(ctx, ex, eyeY + 2, d.skin.deep, 5, 2);
      } else {
        px(ctx, ex, eyeY, '#f8fafc', 5, 4);
        px(ctx, ex + 1, eyeY, d.eye, 3, 4);
        px(ctx, ex + 1, eyeY + 1, '#0f172a', 2, 3);
        px(ctx, ex + 1, eyeY, '#ffffff', 1, 1);
        px(ctx, ex, eyeY - 3, d.hair.sh, 5, 2);
      }
    }
    if (d.blush) {
      px(ctx, cx - 10, eyeY + 4, '#f48fb1', 3, 2);
      px(ctx, cx + 7, eyeY + 4, '#f48fb1', 3, 2);
    }
    if (d.glasses) {
      px(ctx, cx - 9, eyeY - 1, '#eab308', 7, 1);
      px(ctx, cx - 9, eyeY + 4, '#eab308', 7, 1);
      px(ctx, cx + 2, eyeY - 1, '#eab308', 7, 1);
      px(ctx, cx + 2, eyeY + 4, '#eab308', 7, 1);
      px(ctx, cx - 2, eyeY + 1, '#eab308', 4, 1);
    }
    // Subtle nose & friendly smile
    px(ctx, cx - 1, eyeY + 4, d.skin.sh, 2, 2);
    px(ctx, cx - 2, eyeY + 7, d.skin.deep, 5, 1);

    // Sculpted Beard / Mustache
    if (d.beard === 'full') {
      shadedPiece(ctx, cx - Math.round(headW / 2) + 1, headY + 16, headW - 2, 12, d.hair, 4);
      px(ctx, cx - 3, headY + 18, d.skin.mid, 6, 2);
    } else if (d.beard === 'short') {
      shadedPiece(ctx, cx - Math.round(headW / 2) + 2, headY + 17, headW - 4, 8, d.hair, 3);
      px(ctx, cx - 3, headY + 18, d.skin.mid, 6, 2);
    } else if (d.beard === 'mustache') {
      px(ctx, cx - 6, headY + 16, d.hair.mid, 12, 3);
      px(ctx, cx - 4, headY + 16, d.hair.hi, 8, 1);
    }

    // 7. Layered Hair Crown & Bangs
    const hx = cx - Math.round(headW / 2);
    shadedPiece(ctx, hx - 2, headY - 4, headW + 4, 11, d.hair, 4);
    px(ctx, hx + 4, headY - 2, d.hair.hi, headW - 8, 3);
    px(ctx, hx - 2, headY + 6, d.hair.mid, 4, d.isSlim ? 16 : 9);
    px(ctx, hx + headW - 2, headY + 6, d.hair.mid, 4, d.isSlim ? 16 : 9);
    // Textured forehead hair locks
    px(ctx, hx + 4, headY + 5, d.hair.mid, 4, 4);
    px(ctx, cx - 1, headY + 5, d.hair.sh, 5, 3);

    // 8. Distinctive Iconic Hats, Helms, Hoods & Wreaths!
    if (d.hat === 'merchant_brim') {
      // Bram's wide-brimmed leather traveler hat with gold feather band!
      shadedPiece(ctx, hx - 8, headY, headW + 16, 6, d.coat, 2);
      shadedPiece(ctx, hx - 1, headY - 9, headW + 2, 11, d.coat, 4);
      px(ctx, hx, headY - 1, GOLD.hi, headW, 2);
      px(ctx, hx + headW - 4, headY - 12, '#dc2626', 4, 8);
    } else if (d.hat === 'beret') {
      shadedPiece(ctx, hx - 4, headY - 8, headW + 8, 10, d.coat, 4);
      px(ctx, hx + 1, headY, GOLD.hi, headW - 2, 2);
    } else if (d.hat === 'wizard') {
      shadedPiece(ctx, hx - 8, headY, headW + 16, 6, d.coat, 3);
      for (let r = 0; r < 17; r++) {
        const w = Math.max(4, Math.round((r / 16) * (headW + 2)));
        px(ctx, Math.round(cx - w / 2 + (16 - r) * 0.25), headY - 16 + r, d.coat.mid, w, 1);
      }
      px(ctx, hx, headY - 1, GOLD.hi, headW, 3);
    } else if (d.hat === 'captain') {
      // Navy gold-rimmed tricorn captain hat
      shadedPiece(ctx, hx - 8, headY - 2, headW + 16, 7, d.coat, 3);
      shadedPiece(ctx, hx - 3, headY - 11, headW + 6, 11, d.coat, 4);
      px(ctx, hx - 2, headY - 10, GOLD.hi, headW + 4, 2);
      px(ctx, cx - 3, headY - 7, GOLD.hi, 6, 5);
    } else if (d.hat === 'straw') {
      const straw = sw('#d9a74a', '#fef08a', '#9c6e18', '#5c3e08');
      shadedPiece(ctx, hx - 9, headY, headW + 18, 5, straw, 2);
      shadedPiece(ctx, hx, headY - 8, headW, 9, straw, 3);
      px(ctx, hx + 1, headY - 1, '#1d4ed8', headW - 2, 2);
    } else if (d.hat === 'helm') {
      shadedPiece(ctx, hx - 2, headY - 6, headW + 4, 13, SILVER, 4);
      px(ctx, hx - 1, headY + 4, GOLD.hi, headW + 2, 3);
      // Crimson-gold crest plume
      shadedPiece(ctx, cx - 3, headY - 13, 6, 8, sw('#dc2626', '#f87171', '#991b1b', '#450a0a'), 2);
    } else if (d.hat === 'miner_helm') {
      shadedPiece(ctx, hx - 3, headY - 6, headW + 6, 11, BRONZE, 4);
      fillPixelEllipse(ctx, cx, headY - 2, 4, 4, '#f59e0b');
      px(ctx, cx - 1, headY - 3, '#ffffff', 2, 2);
    } else if (d.hat === 'hood') {
      shadedPiece(ctx, hx - 4, headY - 6, headW + 8, 13, d.coat, 4);
      shadedPiece(ctx, hx - 4, headY + 5, 6, 16, d.coat, 2);
      shadedPiece(ctx, hx + headW - 2, headY + 5, 6, 16, d.coat, 2);
    } else if (d.hat === 'flower') {
      px(ctx, hx, headY + 1, '#22c55e', headW, 4);
      fillPixelEllipse(ctx, hx + 4, headY + 2, 3, 3, '#f472b6');
      fillPixelEllipse(ctx, cx, headY + 1, 3, 3, '#fde047');
      fillPixelEllipse(ctx, hx + headW - 4, headY + 2, 3, 3, '#fb7185');
    } else if (d.hat === 'headband') {
      px(ctx, hx, headY + 2, d.trim.mid, headW, 4);
      px(ctx, hx + 3, headY + 2, d.trim.hi, headW - 6, 2);
    } else if (d.hat === 'scholar') {
      shadedPiece(ctx, hx - 3, headY - 7, headW + 6, 9, d.coat, 3);
      px(ctx, hx - 1, headY, GOLD.hi, headW + 2, 2);
    }
  });

  return applyPixelOutline(raw, '#1c140f');
}
