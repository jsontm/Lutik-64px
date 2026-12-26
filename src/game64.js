// Lutik 64px Vertical Slice — Full Playable Game Engine (Combat, Gathering, Shop, Cooking, Inventory, Wardrobe & Minimap)

import {
  BODY_OPTIONS,
  BOOT_OPTIONS,
  BOTTOM_OPTIONS,
  byId,
  CAPE_OPTIONS,
  COOKING_RECIPES,
  DYE_SWATCHES,
  EYE_COLORS,
  EYEWEAR_OPTIONS,
  FACIAL_HAIR_OPTIONS,
  HAIR_COLORS,
  HAIR_STYLES,
  HAT_OPTIONS,
  ITEMS,
  OUTFIT_PRESETS,
  SHOP_STOCK_IDS,
  SKIN_TONES,
  TOP_OPTIONS,
  TRIM_SWATCHES,
  WEAPON_OPTIONS
} from './palettes.js';
import {
  CHAR_FEET_Y,
  CHAR_ORIGIN_X,
  drawHeroPortrait64,
  getCharacter64Sprite
} from './character64.js';
import { drawTile64, drawTownPlazaMedallion, TILE } from './tiles64.js';
import { getPropSprites } from './buildings64.js';
import {
  drawCompanionPup64,
  drawFishingShoal64,
  drawLootBag64,
  drawMonster64,
  getResourceSprites
} from './entities64.js';
import {
  createInitialMonsters,
  createInitialResources,
  getAreaName,
  isPositionBlocked,
  MAP_COLS,
  MAP_GRID,
  MAP_ROWS,
  TOWN_NPCS,
  WORLD_H,
  WORLD_PROPS,
  WORLD_W
} from './zone64.js';
import { sfx } from './sfx.js';

const STORAGE_KEY = 'lutik_64px_slice_save_v1';
const LIGHTING_MODES = ['day', 'golden', 'dusk', 'night'];
const ZOOM_LEVELS = [0.85, 1.0, 1.25, 1.5];

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function vecToDir8(dx, dy, fallback = 'S') {
  if (Math.hypot(dx, dy) < 0.05) return fallback;
  const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
  if (deg >= -22.5 && deg < 22.5) return 'E';
  if (deg >= 22.5 && deg < 67.5) return 'SE';
  if (deg >= 67.5 && deg < 112.5) return 'S';
  if (deg >= 112.5 && deg < 157.5) return 'SW';
  if (deg >= 157.5 || deg < -157.5) return 'W';
  if (deg >= -157.5 && deg < -112.5) return 'NW';
  if (deg >= -112.5 && deg < -67.5) return 'N';
  return 'NE';
}

function dir8ToVec(dir) {
  const map = {
    N: [0, -1], NE: [0.707, -0.707], E: [1, 0], SE: [0.707, 0.707],
    S: [0, 1],  SW: [-0.707, 0.707], W: [-1, 0], NW: [-0.707, -0.707]
  };
  return map[dir] || [0, 1];
}

// =========================================================================
// GAME STATE
// =========================================================================
function loadAppearance() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...OUTFIT_PRESETS[0].appearance, ...parsed };
    }
  } catch { /* ignore */ }
  return { ...OUTFIT_PRESETS[0].appearance };
}

function saveAppearance(app) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(app));
  } catch { /* ignore */ }
}

const player = {
  name: 'Rowan',
  x: 11.5 * TILE,
  y: 8.6 * TILE,
  dir: 'S',
  level: 1,
  xp: 0,
  xpNext: 100,
  hp: 145,
  maxHp: 145,
  mp: 85,
  maxMp: 85,
  gold: 140,
  baseAtk: 14,
  baseDef: 5,
  bonusAtk: 0,
  bonusDef: 0,
  bonusHp: 0,
  bonusMp: 0,
  foodBuffAtk: 0,
  foodBuffTimer: 0,
  speed: 225,
  walkPhase: 0,
  moving: false,
  dashTimer: 0,
  dashCooldown: 0,
  dashDir: [0, 1],
  atkAnimTimer: 0,
  atkCooldown: 0,
  skill1Cd: 0,
  skill2Cd: 0,
  hurtFlash: 0,
  invulnTimer: 0,
  sheathed: false,
  appearance: loadAppearance(),
  equippedGear: new Set(),
  bag: {
    hp_potion: 3,
    mp_potion: 2,
    raw_trout: 1,
    oak_log: 2,
    sunleaf_herb: 2
  },
  skills: {
    mining: 1,
    woodcutting: 1,
    fishing: 1,
    herbalism: 1,
    cooking: 1
  },
  bounties: {
    gathered: 0,
    cooked: 0,
    slain: 0,
    wardenSlain: 0,
    claimed: {}
  }
};

const pup = {
  x: player.x - 42,
  y: player.y + 18,
  dir: 'S',
  moving: false
};

const state = {
  time: 0,
  lightingIdx: 0,
  zoomIdx: 1,
  resources: createInitialResources(),
  monsters: createInitialMonsters(),
  lootBags: [],
  projectiles: [],
  vfx: [],
  floatTexts: [],
  particles: [],
  ambientMotes: Array.from({ length: 28 }, (_, i) => ({
    x: (i * 113) % WORLD_W,
    y: (i * 89) % WORLD_H,
    phase: i * 0.7,
    speed: 12 + (i % 5) * 4
  })),
  selectedMonsterId: null,
  moveTarget: null,
  pendingInteract: null, // { type: 'resource'|'npc'|'station'|'loot', target }
  gatherAction: null,    // { node, elapsed, duration, nextSound }
  activeModal: null,     // null | 'shop' | 'cooking' | 'bag' | 'tavern' | 'bounty'
  shopTab: 'buy',
  wardrobeOpen: false,
  wardrobeTab: 'presets',
  previewSpin: false,
  previewWalk: false,
  camX: player.x,
  camY: player.y,
  fps: 60,
  fpsFrames: 0,
  fpsAccum: 0,
  lootCounter: 1,
  logs: []
};

// =========================================================================
// DOM & CANVAS REFERENCES
// =========================================================================
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const minimapCanvas = document.getElementById('minimap-canvas');
const mmCtx = minimapCanvas.getContext('2d');
const portraitCanvas = document.getElementById('hud-portrait');
const portraitCtx = portraitCanvas.getContext('2d');

const els = {
  areaBadge: document.getElementById('area-badge'),
  levelBadge: document.getElementById('hud-level'),
  hpFill: document.getElementById('hp-fill'),
  hpText: document.getElementById('hp-text'),
  mpFill: document.getElementById('mp-fill'),
  mpText: document.getElementById('mp-text'),
  xpFill: document.getElementById('xp-fill'),
  goldText: document.getElementById('hud-gold'),
  fpsPill: document.getElementById('fps-pill'),
  btnLighting: document.getElementById('btn-lighting'),
  btnZoom: document.getElementById('btn-zoom'),
  btnMute: document.getElementById('btn-mute'),
  btnBag: document.getElementById('btn-bag'),
  btnWardrobe: document.getElementById('btn-wardrobe'),
  btnInteract: document.getElementById('btn-interact'),
  btnAtk: document.getElementById('btn-atk'),
  btnS1: document.getElementById('btn-s1'),
  btnS2: document.getElementById('btn-s2'),
  btnDash: document.getElementById('btn-dash'),
  btnHeal: document.getElementById('btn-heal'),
  s1Label: document.getElementById('s1-label'),
  s2Label: document.getElementById('s2-label'),
  healCount: document.getElementById('heal-count'),
  logList: document.getElementById('combat-log'),
  interactHint: document.getElementById('interact-hint'),
  modalBackdrop: document.getElementById('modal-backdrop'),
  modalTitle: document.getElementById('modal-title'),
  modalSubtitle: document.getElementById('modal-subtitle'),
  modalBody: document.getElementById('modal-body'),
  modalClose: document.getElementById('modal-close'),
  wardrobeDrawer: document.getElementById('wardrobe-drawer'),
  wardrobeContent: document.getElementById('wardrobe-content'),
  wardrobeClose: document.getElementById('wardrobe-close'),
  wardrobeTabs: document.querySelectorAll('.wtab'),
  btnSpin: document.getElementById('btn-preview-spin'),
  btnWalk: document.getElementById('btn-preview-walk'),
  btnRandomize: document.getElementById('btn-randomize'),
  joystickWrap: document.getElementById('joystick-wrap'),
  joystickKnob: document.getElementById('joystick-knob')
};

// =========================================================================
// HELPERS: STATS, LOGGING, FLOAT TEXTS, INVENTORY
// =========================================================================
function getWeaponSpec() {
  return byId(WEAPON_OPTIONS, player.appearance.weapon);
}

function getTotalAtk() {
  return player.baseAtk + getWeaponSpec().atk + player.bonusAtk + player.foodBuffAtk;
}

function getTotalDef() {
  return player.baseDef + player.bonusDef;
}

function recalcMaxStats() {
  const prevMaxHp = player.maxHp;
  const prevMaxMp = player.maxMp;
  player.maxHp = 145 + (player.level - 1) * 22 + player.bonusHp;
  player.maxMp = 85 + (player.level - 1) * 12 + player.bonusMp;
  if (player.maxHp > prevMaxHp) player.hp += player.maxHp - prevMaxHp;
  if (player.maxMp > prevMaxMp) player.mp += player.maxMp - prevMaxMp;
  player.hp = clamp(player.hp, 0, player.maxHp);
  player.mp = clamp(player.mp, 0, player.maxMp);
}

function addItem(itemId, qty = 1) {
  player.bag[itemId] = (player.bag[itemId] || 0) + qty;
  syncHud();
}

function removeItem(itemId, qty = 1) {
  const cur = player.bag[itemId] || 0;
  if (cur < qty) return false;
  player.bag[itemId] = cur - qty;
  if (player.bag[itemId] <= 0) delete player.bag[itemId];
  syncHud();
  return true;
}

function countHealItems() {
  let total = 0;
  for (const [id, qty] of Object.entries(player.bag)) {
    const it = ITEMS[id];
    if (it && it.cat === 'food' && (it.healHp || 0) > 0) total += qty;
  }
  return total;
}

function renderLogs() {
  els.logList.innerHTML = state.logs
    .map((l) => `<div class="log-line tone-${l.tone}">${l.msg}</div>`)
    .join('');
}

function pushLog(msg, tone = 'info') {
  state.logs.unshift({ msg, tone, ts: state.time });
  if (state.logs.length > 2) state.logs.length = 2;
  renderLogs();
}

function spawnFloatText(x, y, text, color = '#fef08a', size = 14) {
  state.floatTexts.push({ x, y, text, color, size, vy: -38, life: 1.05, maxLife: 1.05 });
}

function spawnBurst(x, y, color, count = 8, speed = 70) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const spd = speed * (0.45 + Math.random() * 0.7);
    state.particles.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 16,
      color,
      size: 2 + Math.random() * 3,
      life: 0.35 + Math.random() * 0.3,
      maxLife: 0.65
    });
  }
}

function grantXp(amount, sourceLabel = '') {
  player.xp += amount;
  spawnFloatText(player.x, player.y - 68, `+${amount} XP${sourceLabel ? ' ' + sourceLabel : ''}`, '#a78bfa', 13);
  while (player.xp >= player.xpNext) {
    player.xp -= player.xpNext;
    player.level += 1;
    player.xpNext = Math.round(player.xpNext * 1.38);
    player.baseAtk += 3;
    player.baseDef += 1;
    recalcMaxStats();
    player.hp = player.maxHp;
    player.mp = player.maxMp;
    sfx.playLevelUp();
    spawnBurst(player.x, player.y - 24, '#fde047', 18, 120);
    spawnFloatText(player.x, player.y - 86, `LEVEL UP! Lv.${player.level}`, '#fde047', 18);
    pushLog(`Reached Level ${player.level}! Full HP & MP restored.`, 'gold');
  }
  syncHud();
}

// =========================================================================
// MINIMAP BASE TERRAIN PRE-BAKE (Crisp 138x100 overview!)
// =========================================================================
const MM_W = 138;
const MM_H = 100;
minimapCanvas.width = MM_W;
minimapCanvas.height = MM_H;
const mmBaseCanvas = document.createElement('canvas');
mmBaseCanvas.width = MM_W;
mmBaseCanvas.height = MM_H;
(function bakeMinimapBase() {
  const bctx = mmBaseCanvas.getContext('2d');
  const sx = MM_W / MAP_COLS;
  const sy = MM_H / MAP_ROWS;
  const palette = {
    G: '#5ba04f', B: '#3b6d3e', C: '#bdb5a4', D: '#b58d5e',
    Q: '#888e96', R: '#737d75', S: '#e5cc9c', W: '#288ab5',
    H: '#8f5d34', V: '#8f5d34', K: '#99693d', M: '#5c5750'
  };
  for (let ty = 0; ty < MAP_ROWS; ty++) {
    for (let tx = 0; tx < MAP_COLS; tx++) {
      bctx.fillStyle = palette[MAP_GRID[ty][tx]] || '#5ba04f';
      bctx.fillRect(Math.floor(tx * sx), Math.floor(ty * sy), Math.ceil(sx) + 1, Math.ceil(sy) + 1);
    }
  }
  // Landmark footprints on minimap
  bctx.fillStyle = '#e09f3e';
  for (const p of WORLD_PROPS) {
    if (p.kind === 'tavern' || p.kind === 'shop' || p.kind === 'cooking_station' || p.kind === 'forge') {
      const mx = (p.x / WORLD_W) * MM_W;
      const my = (p.y / WORLD_H) * MM_H;
      bctx.fillRect(Math.round(mx - 3), Math.round(my - 2), 6, 4);
    }
  }
})();

function renderMinimap() {
  mmCtx.drawImage(mmBaseCanvas, 0, 0);
  // Active resource nodes (soft emerald / sky dots)
  for (const r of state.resources) {
    if (r.depleted) continue;
    const mx = (r.x / WORLD_W) * MM_W;
    const my = (r.y / WORLD_H) * MM_H;
    mmCtx.fillStyle = r.skill === 'mine' ? '#fdba74' : r.skill === 'fish' ? '#7dd3fc' : '#86efac';
    mmCtx.fillRect(Math.round(mx - 1), Math.round(my - 1), 2, 2);
  }
  // Living monsters (crimson dots + pulsing golden star for Hollow Briar Warden!)
  for (const m of state.monsters) {
    if (m.state === 'dead') continue;
    const mx = (m.x / WORLD_W) * MM_W;
    const my = (m.y / WORLD_H) * MM_H;
    if (m.isBoss) {
      mmCtx.fillStyle = '#facc15';
      mmCtx.fillRect(Math.round(mx - 2.5), Math.round(my - 2.5), 5, 5);
      mmCtx.fillStyle = '#dc2626';
      mmCtx.fillRect(Math.round(mx - 1), Math.round(my - 1), 2, 2);
    } else {
      mmCtx.fillStyle = '#ef4444';
      mmCtx.fillRect(Math.round(mx - 1.5), Math.round(my - 1.5), 3, 3);
    }
  }
  // Waypoint marker
  if (state.moveTarget) {
    const wx = (state.moveTarget.x / WORLD_W) * MM_W;
    const wy = (state.moveTarget.y / WORLD_H) * MM_H;
    mmCtx.strokeStyle = '#fde047';
    mmCtx.lineWidth = 1.5;
    mmCtx.beginPath();
    mmCtx.arc(wx, wy, 3.5, 0, Math.PI * 2);
    mmCtx.stroke();
  }
  // Hero crisp white-and-gold dot
  const px = (player.x / WORLD_W) * MM_W;
  const py = (player.y / WORLD_H) * MM_H;
  mmCtx.fillStyle = '#0f172a';
  mmCtx.beginPath();
  mmCtx.arc(px, py, 3.6, 0, Math.PI * 2);
  mmCtx.fill();
  mmCtx.fillStyle = '#ffffff';
  mmCtx.beginPath();
  mmCtx.arc(px, py, 2.2, 0, Math.PI * 2);
  mmCtx.fill();
}

// Click/tap anywhere on Minimap to walk directly to that region!
minimapCanvas.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  const rect = minimapCanvas.getBoundingClientRect();
  const nx = clamp((e.clientX - rect.left) / rect.width, 0.04, 0.96);
  const ny = clamp((e.clientY - rect.top) / rect.height, 0.08, 0.94);
  state.gatherAction = null;
  state.pendingInteract = null;
  state.moveTarget = { x: nx * WORLD_W, y: ny * WORLD_H };
});

// =========================================================================
// COMBAT: BASIC ATTACK, SKILLS 1 & 2, DASH, HEAL, MONSTER AI
// =========================================================================
function findNearestMonster(maxDist = 360) {
  let best = null;
  let bestD = maxDist;
  for (const m of state.monsters) {
    if (m.state === 'dead') continue;
    const d = Math.hypot(m.x - player.x, m.y - player.y);
    if (d < bestD) {
      bestD = d;
      best = m;
    }
  }
  return best;
}

function damageMonster(mon, rawDmg, isCrit = false, color = '#fef08a') {
  if (mon.state === 'dead') return;
  const dmg = Math.max(4, Math.round(rawDmg * (isCrit ? 1.55 : 1)));
  mon.hp = Math.max(0, mon.hp - dmg);
  mon.hitFlash = 0.14;
  mon.state = mon.state === 'telegraph' ? 'telegraph' : 'chase';
  state.selectedMonsterId = mon.id;
  sfx.playHit(isCrit);
  spawnBurst(mon.x, mon.y - 22, isCrit ? '#facc15' : '#f8fafc', isCrit ? 10 : 6, 85);
  spawnFloatText(mon.x + (Math.random() - 0.5) * 18, mon.y - (mon.isBoss ? 86 : 56), isCrit ? `${dmg}!` : `${dmg}`, isCrit ? '#fde047' : color, isCrit ? 17 : 14);

  if (mon.hp <= 0) {
    mon.state = 'dead';
    mon.respawnTimer = mon.isBoss ? 34 : 16;
    if (state.selectedMonsterId === mon.id) state.selectedMonsterId = null;
    const goldGain = mon.gold[0] + Math.floor(Math.random() * (mon.gold[1] - mon.gold[0] + 1));
    player.gold += goldGain;
    player.bounties.slain += 1;
    if (mon.isBoss) player.bounties.wardenSlain += 1;
    spawnBurst(mon.x, mon.y - 20, mon.isBoss ? '#f59e0b' : '#4ade80', mon.isBoss ? 22 : 14, 120);
    grantXp(mon.xp);
    // Drop a glowing Loot Bag!
    state.lootBags.push({
      id: state.lootCounter++,
      x: mon.x + (Math.random() - 0.5) * 20,
      y: mon.y + (Math.random() - 0.5) * 12,
      itemId: mon.dropId,
      qty: mon.isBoss ? 2 : 1,
      rarity: mon.dropRarity,
      life: 60
    });
    pushLog(`Defeated ${mon.name} (+${goldGain}g, +${mon.xp} XP)!`, mon.isBoss ? 'epic' : 'loot');
    syncHud();
  }
}

function performBasicAttack() {
  if (player.atkCooldown > 0 || state.activeModal) return;
  state.gatherAction = null;
  player.sheathed = false;
  const spec = getWeaponSpec();
  const target = (state.selectedMonsterId && state.monsters.find((m) => m.id === state.selectedMonsterId && m.state !== 'dead')) || findNearestMonster(spec.style === 'bow' || spec.style === 'cast' ? 320 : 120);
  if (target) {
    player.dir = vecToDir8(target.x - player.x, target.y - player.y, player.dir);
  }
  const [fx, fy] = dir8ToVec(player.dir);
  player.atkAnimTimer = 0.28;
  player.atkCooldown = spec.style === 'heavy' ? 0.52 : 0.36;

  const base = getTotalAtk() * (0.9 + Math.random() * 0.22);
  const crit = Math.random() < 0.18;

  if (spec.style === 'bow' || spec.style === 'cast') {
    if (spec.style === 'bow') sfx.playBow(); else sfx.playCast();
    const ang = target ? Math.atan2(target.y - 18 - (player.y - 22), target.x - player.x) : Math.atan2(fy, fx);
    state.projectiles.push({
      x: player.x + fx * 18,
      y: player.y - 22 + fy * 12,
      vx: Math.cos(ang) * (spec.style === 'bow' ? 540 : 440),
      vy: Math.sin(ang) * (spec.style === 'bow' ? 540 : 440),
      kind: spec.style === 'bow' ? 'arrow' : 'arcane',
      dmg: base,
      crit,
      life: 0.85
    });
  } else {
    sfx.playSlash();
    const hitX = player.x + fx * 44;
    const hitY = player.y - 12 + fy * 34;
    state.vfx.push({ kind: 'slash', x: hitX, y: hitY, ang: Math.atan2(fy, fx), r: spec.style === 'heavy' ? 60 : 48, color: '#fef08a', life: 0.22, maxLife: 0.22 });
    for (const m of state.monsters) {
      if (m.state === 'dead') continue;
      if (Math.hypot(m.x - hitX, m.y - 12 - hitY) <= (spec.style === 'heavy' ? 78 : 64) + (m.isBoss ? 24 : 0)) {
        damageMonster(m, base, crit);
      }
    }
  }
}

function performSkill(slot) {
  if (state.activeModal) return;
  const cdKey = slot === 1 ? 'skill1Cd' : 'skill2Cd';
  const mpCost = slot === 1 ? 14 : 22;
  if (player[cdKey] > 0) return;
  if (player.mp < mpCost) {
    spawnFloatText(player.x, player.y - 60, 'Low MP!', '#38bdf8', 13);
    return;
  }

  state.gatherAction = null;
  player.sheathed = false;
  player.mp -= mpCost;
  player[cdKey] = slot === 1 ? 3.2 : 5.5;
  player.atkAnimTimer = 0.34;
  const spec = getWeaponSpec();
  const target = findNearestMonster(340);
  if (target) player.dir = vecToDir8(target.x - player.x, target.y - player.y, player.dir);
  const [fx, fy] = dir8ToVec(player.dir);
  const baseAng = target ? Math.atan2(target.y - 18 - (player.y - 22), target.x - player.x) : Math.atan2(fy, fx);
  const atk = getTotalAtk();

  if (spec.style === 'bow') {
    sfx.playBow();
    const spread = slot === 1 ? [-0.22, 0, 0.22] : [-0.12, 0.12];
    for (const off of spread) {
      state.projectiles.push({
        x: player.x + fx * 16,
        y: player.y - 22 + fy * 12,
        vx: Math.cos(baseAng + off) * 580,
        vy: Math.sin(baseAng + off) * 580,
        kind: slot === 1 ? 'arrow_gold' : 'snare',
        dmg: atk * (slot === 1 ? 1.15 : 1.55),
        crit: slot === 2,
        life: 0.9
      });
    }
    spawnFloatText(player.x, player.y - 66, slot === 1 ? spec.skill1 : spec.skill2, '#4ade80', 13);
  } else if (spec.style === 'cast') {
    sfx.playCast();
    if (slot === 2 && spec.id === 'lantern_tome') {
      // Mend Light heals hero + hits nearby foes!
      const heal = 55;
      player.hp = Math.min(player.maxHp, player.hp + heal);
      sfx.playHeal();
      spawnFloatText(player.x, player.y - 68, `+${heal} HP`, '#4ade80', 15);
      state.vfx.push({ kind: 'ring', x: player.x, y: player.y - 10, r: 95, color: '#fde047', life: 0.4, maxLife: 0.4 });
    } else {
      const cx = target ? target.x : player.x + fx * 120;
      const cy = target ? target.y : player.y + fy * 120;
      state.vfx.push({ kind: 'ring', x: cx, y: cy, r: slot === 1 ? 105 : 85, color: slot === 1 ? '#38bdf8' : '#c084fc', life: 0.42, maxLife: 0.42 });
      spawnBurst(cx, cy - 12, slot === 1 ? '#7dd3fc' : '#e879f9', 14, 110);
      for (const m of state.monsters) {
        if (m.state === 'dead') continue;
        if (Math.hypot(m.x - cx, m.y - cy) <= (slot === 1 ? 115 : 95) + (m.isBoss ? 26 : 0)) {
          damageMonster(m, atk * (slot === 1 ? 1.65 : 1.95), slot === 2, '#7dd3fc');
        }
      }
      spawnFloatText(player.x, player.y - 66, slot === 1 ? spec.skill1 : spec.skill2, '#7dd3fc', 13);
    }
  } else {
    // Melee Heroic Cleave (Slot 1) or 360° Whirlwind Spin (Slot 2)!
    sfx.playSlash();
    if (slot === 1) {
      const hitX = player.x + fx * 52;
      const hitY = player.y - 10 + fy * 42;
      state.vfx.push({ kind: 'slash', x: hitX, y: hitY, ang: Math.atan2(fy, fx), r: 76, color: '#fbbf24', life: 0.3, maxLife: 0.3 });
      for (const m of state.monsters) {
        if (m.state === 'dead') continue;
        if (Math.hypot(m.x - hitX, m.y - 10 - hitY) <= 92 + (m.isBoss ? 24 : 0)) {
          damageMonster(m, atk * 1.75, true);
        }
      }
    } else {
      state.vfx.push({ kind: 'ring', x: player.x, y: player.y - 10, r: 108, color: '#f59e0b', life: 0.36, maxLife: 0.36 });
      spawnBurst(player.x, player.y - 16, '#fde047', 16, 125);
      for (const m of state.monsters) {
        if (m.state === 'dead') continue;
        if (Math.hypot(m.x - player.x, m.y - player.y) <= 118 + (m.isBoss ? 26 : 0)) {
          damageMonster(m, atk * 2.05, true);
        }
      }
    }
    spawnFloatText(player.x, player.y - 66, slot === 1 ? spec.skill1 : spec.skill2, '#fbbf24', 13);
  }
  syncHud();
}

function performDash() {
  if (player.dashCooldown > 0 || state.activeModal) return;
  state.gatherAction = null;
  state.moveTarget = null;
  const [dx, dy] = dir8ToVec(player.dir);
  player.dashDir = [dx, dy];
  player.dashTimer = 0.2;
  player.dashCooldown = 1.6;
  player.invulnTimer = 0.34;
  sfx.playDash();
  spawnBurst(player.x, player.y - 8, '#e0f2fe', 7, 55);
}

function useConsumable(itemId) {
  const it = ITEMS[itemId];
  if (!it || it.cat !== 'food') return false;
  if (!removeItem(itemId, 1)) return false;
  if (it.healHp) player.hp = Math.min(player.maxHp, player.hp + it.healHp);
  if (it.healMp) player.mp = Math.min(player.maxMp, player.mp + it.healMp);
  if (it.buffAtk) {
    player.foodBuffAtk = it.buffAtk;
    player.foodBuffTimer = 90;
    pushLog(`${it.name}: +${it.buffAtk} ATK for 90s!`, 'gold');
  }
  sfx.playHeal();
  spawnBurst(player.x, player.y - 20, '#4ade80', 10, 70);
  spawnFloatText(player.x, player.y - 64, `+${it.healHp || 0} HP${it.healMp ? ` +${it.healMp} MP` : ''}`, '#4ade80', 14);
  syncHud();
  return true;
}

function performQuickHeal() {
  // Prioritize cooked hearty food, then Crimson Tonic!
  const order = ['hunter_stew', 'roasted_trout', 'hearth_tart', 'hp_potion', 'mp_potion'];
  for (const id of order) {
    if ((player.bag[id] || 0) > 0) {
      useConsumable(id);
      return;
    }
  }
  pushLog('No food or potions left — rest at The Golden Hearth or visit Bramble!', 'warn');
}

function equipGearItem(itemId) {
  const it = ITEMS[itemId];
  if (!it || it.cat !== 'gear') return;
  if (!player.equippedGear.has(itemId)) {
    player.equippedGear.add(itemId);
    if (it.atkBonus) player.bonusAtk += it.atkBonus;
    if (it.defBonus) player.bonusDef += it.defBonus;
    if (it.hpBonus) player.bonusHp += it.hpBonus;
    if (it.mpBonus) player.bonusMp += it.mpBonus;
    recalcMaxStats();
  }
  if (it.appearancePatch) {
    Object.assign(player.appearance, it.appearancePatch);
    saveAppearance(player.appearance);
    renderPortrait();
  }
  sfx.playCoin();
  spawnBurst(player.x, player.y - 24, '#fde047', 12, 85);
  pushLog(`Equipped ${it.name}! Your 64px sprite updated live.`, 'gold');
  syncHud();
}

// =========================================================================
// CONTEXTUAL INTERACTION & APPROACH-TO-GATHER SKILLING
// =========================================================================
function findNearestInteractable(maxDist = 118) {
  // 1. Loot Bags
  for (const b of state.lootBags) {
    const d = Math.hypot(b.x - player.x, b.y - player.y);
    if (d < 90) return { type: 'loot', target: b, label: `Loot ${ITEMS[b.itemId]?.name || 'Pouch'}`, dist: d };
  }
  // 2. Town NPCs
  let best = null;
  for (const npc of TOWN_NPCS) {
    const d = Math.hypot(npc.x - player.x, npc.y - player.y);
    if (d < maxDist && (!best || d < best.dist)) {
      best = { type: 'npc', target: npc, label: `Talk: ${npc.name}`, dist: d };
    }
  }
  // 3. Interactive Buildings & Stations
  for (const p of WORLD_PROPS) {
    if (!p.interactive) continue;
    const d = Math.hypot(p.x - player.x, p.y - player.y);
    const rad = p.interactRadius || maxDist;
    if (d < rad && (!best || d < best.dist)) {
      best = { type: 'station', target: p, label: p.label, dist: d };
    }
  }
  // 4. Resource Nodes
  for (const r of state.resources) {
    if (r.depleted) continue;
    const ax = r.standX || r.x;
    const ay = r.standY || r.y;
    const d = Math.hypot(ax - player.x, ay - player.y);
    if (d < maxDist + 14 && (!best || d < best.dist)) {
      const verb = r.skill === 'mine' ? 'Mine' : r.skill === 'chop' ? 'Chop' : r.skill === 'fish' ? 'Fish' : 'Forage';
      best = { type: 'resource', target: r, label: `${verb} ${r.label}`, dist: d };
    }
  }
  return best;
}

function executeInteraction(entry) {
  if (!entry) return;
  if (entry.type === 'loot') {
    pickupLootBag(entry.target);
    return;
  }
  if (entry.type === 'npc') {
    const npc = entry.target;
    player.dir = vecToDir8(npc.x - player.x, npc.y - player.y, player.dir);
    openStationAction(npc.action, npc);
    return;
  }
  if (entry.type === 'station') {
    const st = entry.target;
    if (st.interactive === 'fountain') {
      player.hp = player.maxHp;
      player.mp = player.maxMp;
      sfx.playHeal();
      spawnBurst(player.x, player.y - 20, '#38bdf8', 12, 80);
      spawnFloatText(player.x, player.y - 64, 'Refreshed!', '#7dd3fc', 15);
      pushLog('Drank crisp spring water from Sunbrook Fountain (100% HP/MP).', 'info');
      syncHud();
      return;
    }
    if (st.interactive === 'forge') {
      pushLog('Smithy Forge glows hot — sell Copper & Iron Ore to Bramble or equip Sunforged steel!', 'gold');
      openModal('shop');
      return;
    }
    openStationAction(st.interactive, null);
    return;
  }
  if (entry.type === 'resource') {
    const node = entry.target;
    if (node.depleted) return;
    // Must stand directly next to node (or on dry bank/pier for fishing)!
    const goalX = node.standX || node.x;
    const goalY = node.standY || (node.y + 38);
    const dist = Math.hypot(goalX - player.x, goalY - player.y);
    if (dist > 44) {
      state.moveTarget = { x: goalX, y: goalY };
      state.pendingInteract = entry;
      return;
    }
    // Begin animated gathering!
    state.moveTarget = null;
    player.dir = vecToDir8(node.x - player.x, node.y - player.y, player.dir);
    state.gatherAction = {
      node,
      elapsed: 0,
      duration: node.duration,
      nextSound: 0.12
    };
  }
}

function pickupLootBag(bag) {
  const idx = state.lootBags.indexOf(bag);
  if (idx === -1) return;
  state.lootBags.splice(idx, 1);
  addItem(bag.itemId, bag.qty);
  sfx.playCoin();
  const it = ITEMS[bag.itemId];
  spawnFloatText(bag.x, bag.y - 28, `+${bag.qty} ${it?.name || bag.itemId}`, '#4ade80', 13);
  pushLog(`Looted ${bag.qty}× ${it?.name || bag.itemId}.`, 'loot');
}

function openStationAction(action, npc) {
  if (action === 'wardrobe') {
    toggleWardrobe(true);
    return;
  }
  if (action === 'shop') {
    openModal('shop', npc);
    return;
  }
  if (action === 'cooking') {
    openModal('cooking', npc);
    return;
  }
  if (action === 'tavern') {
    openModal('tavern', npc);
    return;
  }
  if (action === 'bounty') {
    openModal('bounty', npc);
    return;
  }
}

// =========================================================================
// MODALS: SHOP, COOKING HEARTH, BAG & GEAR, TAVERN REST, BOUNTY BOARD
// =========================================================================
function closeModal() {
  state.activeModal = null;
  els.modalBackdrop.classList.add('hidden');
}

function openModal(kind, npc = null) {
  toggleWardrobe(false);
  state.activeModal = kind;
  els.modalBackdrop.classList.remove('hidden');
  renderModal(kind, npc);
}

function renderModal(kind, npc = null) {
  if (kind === 'shop') {
    els.modalTitle.textContent = "Bramble's Outfitters & Goods";
    els.modalSubtitle.textContent = npc ? npc.greeting : `Purse: ${player.gold} Gold • Buy gear, outfits & potions or sell gathered resources.`;
    const buyActive = state.shopTab === 'buy';
    let html = `
      <div class="modal-tabs">
        <button class="mtab ${buyActive ? 'active' : ''}" data-shoptab="buy">Buy Gear & Supplies</button>
        <button class="mtab ${!buyActive ? 'active' : ''}" data-shoptab="sell">Sell Loot & Resources</button>
        <span class="gold-chip">🪙 ${player.gold}g</span>
      </div>
    `;
    if (buyActive) {
      html += `<div class="item-grid">`;
      for (const id of SHOP_STOCK_IDS) {
        const it = ITEMS[id];
        const ownedGear = it.cat === 'gear' && (player.equippedGear.has(id) || (player.bag[id] || 0) > 0);
        const equipped = player.equippedGear.has(id);
        const canAfford = player.gold >= it.price;
        html += `
          <div class="item-card rarity-${it.rarity}">
            <div class="item-top">
              <span class="item-ico">${it.icon}</span>
              <div>
                <div class="item-name">${it.name}</div>
                <div class="item-meta">${it.stats || it.desc}</div>
              </div>
            </div>
            <div class="item-foot">
              <span class="price-tag">🪙 ${it.price}g</span>
              ${
                equipped
                  ? `<button class="btn-sm btn-muted" data-equip="${id}">Equipped</button>`
                  : ownedGear
                    ? `<button class="btn-sm btn-gold" data-equip="${id}">Equip Now</button>`
                    : `<button class="btn-sm ${canAfford ? 'btn-gold' : 'btn-disabled'}" data-buy="${id}" ${canAfford ? '' : 'disabled'}>Buy</button>`
              }
            </div>
          </div>`;
      }
      html += `</div>`;
    } else {
      const sellables = Object.entries(player.bag).filter(([id, qty]) => qty > 0 && ITEMS[id] && ITEMS[id].cat !== 'gear');
      if (sellables.length === 0) {
        html += `<div class="empty-msg">No resources or drops in your bag yet! Mine Copper/Iron in the NE Quarry, chop Timber, fish the stream, or fight monsters in Briar Hollow.</div>`;
      } else {
        let totalVal = 0;
        html += `<div class="sell-bar"><button class="btn-sm btn-gold" data-sellall="1">Sell All Resources</button></div><div class="item-grid">`;
        for (const [id, qty] of sellables) {
          const it = ITEMS[id];
          const unit = Math.max(4, Math.floor(it.price * 0.7));
          if (it.cat === 'resource') totalVal += unit * qty;
          html += `
            <div class="item-card rarity-${it.rarity}">
              <div class="item-top">
                <span class="item-ico">${it.icon}</span>
                <div>
                  <div class="item-name">${it.name} <span class="qty-pill">×${qty}</span></div>
                  <div class="item-meta">${it.desc}</div>
                </div>
              </div>
              <div class="item-foot">
                <span class="price-tag">+${unit}g ea</span>
                <button class="btn-sm btn-gold" data-sell="${id}">Sell 1</button>
              </div>
            </div>`;
        }
        html += `</div>`;
        html = html.replace('Sell All Resources', `Sell All Resources (+${totalVal}g)`);
      }
    }
    els.modalBody.innerHTML = html;
  } else if (kind === 'cooking') {
    els.modalTitle.textContent = 'Sunbrook Stone Hearth — Cooking';
    els.modalSubtitle.textContent = npc ? npc.greeting : `Cooking Lv.${player.skills.cooking} • Sizzle fresh trout, herbs & venison into hearty buffs.`;
    let html = `<div class="recipe-list">`;
    for (const rec of COOKING_RECIPES) {
      const out = ITEMS[rec.resultId];
      const canCook = rec.ingredients.every((ing) => (player.bag[ing.id] || 0) >= ing.qty);
      const ingHtml = rec.ingredients.map((ing) => {
        const have = player.bag[ing.id] || 0;
        const ok = have >= ing.qty;
        return `<span class="ing-pill ${ok ? 'ok' : 'low'}">${ITEMS[ing.id].icon} ${ITEMS[ing.id].name} ${have}/${ing.qty}</span>`;
      }).join('');
      html += `
        <div class="recipe-card rarity-${out.rarity}">
          <div class="recipe-head">
            <span class="item-ico">${out.icon}</span>
            <div style="flex:1">
              <div class="item-name">${out.name} <span class="qty-pill">Owned: ${player.bag[out.id] || 0}</span></div>
              <div class="item-meta">${out.desc}</div>
            </div>
            <button class="btn-sm ${canCook ? 'btn-gold' : 'btn-disabled'}" data-cook="${rec.id}" ${canCook ? '' : 'disabled'}>Cook (+${rec.xp} XP)</button>
          </div>
          <div class="ing-row">${ingHtml}</div>
        </div>`;
    }
    html += `</div>`;
    els.modalBody.innerHTML = html;
  } else if (kind === 'bag') {
    els.modalTitle.textContent = `Adventurer Pack & Character Stats`;
    els.modalSubtitle.textContent = `Lv.${player.level} • ATK ${getTotalAtk()} • DEF ${getTotalDef()} • Gold ${player.gold}g • Skills: Mine ${player.skills.mining} / Wood ${player.skills.woodcutting} / Fish ${player.skills.fishing} / Herb ${player.skills.herbalism} / Cook ${player.skills.cooking}`;
    const entries = Object.entries(player.bag).filter(([, q]) => q > 0);
    const gearIds = Array.from(player.equippedGear);
    let html = `<div class="item-grid">`;
    for (const [id, qty] of entries) {
      const it = ITEMS[id];
      if (!it) continue;
      const actionBtn =
        it.cat === 'food'
          ? `<button class="btn-sm btn-gold" data-eat="${id}">Use / Eat</button>`
          : it.cat === 'gear'
            ? `<button class="btn-sm btn-gold" data-equip="${id}">Equip</button>`
            : `<span class="muted-tag">Resource</span>`;
      html += `
        <div class="item-card rarity-${it.rarity}">
          <div class="item-top">
            <span class="item-ico">${it.icon}</span>
            <div>
              <div class="item-name">${it.name} <span class="qty-pill">×${qty}</span></div>
              <div class="item-meta">${it.stats || it.desc}</div>
            </div>
          </div>
          <div class="item-foot">
            <span class="price-tag">${it.price}g val</span>
            ${actionBtn}
          </div>
        </div>`;
    }
    for (const id of gearIds) {
      const it = ITEMS[id];
      if (!it) continue;
      html += `
        <div class="item-card rarity-${it.rarity}">
          <div class="item-top">
            <span class="item-ico">${it.icon}</span>
            <div>
              <div class="item-name">${it.name} <span class="qty-pill">Equipped</span></div>
              <div class="item-meta">${it.stats}</div>
            </div>
          </div>
          <div class="item-foot">
            <span class="price-tag">Active Bonus</span>
            <button class="btn-sm btn-gold" data-equip="${id}">Wear Style</button>
          </div>
        </div>`;
    }
    html += `</div>`;
    if (entries.length === 0 && gearIds.length === 0) {
      html = `<div class="empty-msg">Your pack is empty!</div>`;
    }
    els.modalBody.innerHTML = html;
  } else if (kind === 'tavern') {
    els.modalTitle.textContent = 'The Golden Hearth Tavern & Inn';
    els.modalSubtitle.textContent = npc ? `${npc.name} — Innkeeper` : 'Warm hearthlight, roasted cider & safe harbor.';
    els.modalBody.innerHTML = `
      <div class="tavern-box">
        <p class="dialogue-copy">“${TOWN_NPCS[0].greeting}”</p>
        <div class="tavern-actions">
          <button class="btn-sm btn-gold" data-rest="1">🍺 Rest by the Hearth (Restore 100% HP & MP)</button>
          <button class="btn-sm btn-muted" data-open-wardrobe="1">🪞 Visit Mira's 64px Wardrobe Studio</button>
        </div>
      </div>`;
  } else if (kind === 'bounty') {
    els.modalTitle.textContent = 'Sunbrook Bounty Board';
    els.modalSubtitle.textContent = npc ? npc.greeting : 'Complete live zone milestones to test the full 64px Lutik loop!';
    const tasks = [
      { id: 'b_gather', title: 'Gather 3 Zone Resources (Ore, Timber, Herbs, or Trout)', cur: player.bounties.gathered, req: 3, rewardGold: 45, rewardXp: 50 },
      { id: 'b_cook',   title: 'Cook a Meal at the Stone Hearth Cooking Station',        cur: player.bounties.cooked,   req: 1, rewardGold: 40, rewardXp: 45 },
      { id: 'b_slay',   title: 'Defeat 4 Monsters in Sunbrook Meadows or Briar Hollow',  cur: player.bounties.slain,    req: 4, rewardGold: 75, rewardXp: 85 },
      { id: 'b_boss',   title: 'Vanquish the Hollow Briar Warden (SE Ruin Shrine)',      cur: player.bounties.wardenSlain, req: 1, rewardGold: 160, rewardXp: 160 }
    ];
    els.modalBody.innerHTML = `<div class="recipe-list">${tasks.map((t) => {
      const done = t.cur >= t.req;
      const claimed = Boolean(player.bounties.claimed[t.id]);
      return `
        <div class="recipe-card">
          <div class="recipe-head">
            <div style="flex:1">
              <div class="item-name">${t.title}</div>
              <div class="item-meta">Progress: ${Math.min(t.cur, t.req)} / ${t.req} • Reward: 🪙 ${t.rewardGold}g & ${t.rewardXp} XP</div>
            </div>
            ${
              claimed
                ? `<button class="btn-sm btn-muted" disabled>Claimed ✓</button>`
                : done
                  ? `<button class="btn-sm btn-gold" data-claim="${t.id}" data-rg="${t.rewardGold}" data-rx="${t.rewardXp}">Claim Reward</button>`
                  : `<span class="muted-tag">In Progress</span>`
            }
          </div>
        </div>`;
    }).join('')}</div>`;
  }
}

els.modalBody.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  if (btn.dataset.shoptab) {
    state.shopTab = btn.dataset.shoptab;
    renderModal('shop');
    return;
  }
  if (btn.dataset.buy) {
    const id = btn.dataset.buy;
    const it = ITEMS[id];
    if (!it || player.gold < it.price) return;
    player.gold -= it.price;
    if (it.cat === 'gear') {
      equipGearItem(id);
    } else {
      addItem(id, 1);
      sfx.playCoin();
      pushLog(`Bought ${it.name} for ${it.price}g.`, 'gold');
    }
    syncHud();
    renderModal('shop');
    return;
  }
  if (btn.dataset.equip) {
    equipGearItem(btn.dataset.equip);
    renderModal(state.activeModal);
    return;
  }
  if (btn.dataset.sell) {
    const id = btn.dataset.sell;
    const it = ITEMS[id];
    if (it && removeItem(id, 1)) {
      const gain = Math.max(4, Math.floor(it.price * 0.7));
      player.gold += gain;
      sfx.playCoin();
      pushLog(`Sold ${it.name} for +${gain}g.`, 'gold');
      syncHud();
      renderModal('shop');
    }
    return;
  }
  if (btn.dataset.sellall) {
    let gained = 0;
    for (const [id, qty] of Object.entries({ ...player.bag })) {
      const it = ITEMS[id];
      if (it && it.cat === 'resource' && qty > 0) {
        gained += Math.max(4, Math.floor(it.price * 0.7)) * qty;
        delete player.bag[id];
      }
    }
    if (gained > 0) {
      player.gold += gained;
      sfx.playCoin();
      pushLog(`Sold all gathered resources for +${gained}g!`, 'gold');
      syncHud();
      renderModal('shop');
    }
    return;
  }
  if (btn.dataset.cook) {
    const rec = COOKING_RECIPES.find((r) => r.id === btn.dataset.cook);
    if (!rec) return;
    if (!rec.ingredients.every((ing) => (player.bag[ing.id] || 0) >= ing.qty)) return;
    for (const ing of rec.ingredients) removeItem(ing.id, ing.qty);
    addItem(rec.resultId, 1);
    player.skills.cooking += 1;
    player.bounties.cooked += 1;
    sfx.playCook();
    spawnBurst(player.x, player.y - 26, '#fb923c', 12, 85);
    grantXp(rec.xp, 'Cooking');
    pushLog(`Cooked ${ITEMS[rec.resultId].name}!`, 'gold');
    renderModal('cooking');
    return;
  }
  if (btn.dataset.eat) {
    useConsumable(btn.dataset.eat);
    renderModal('bag');
    return;
  }
  if (btn.dataset.rest) {
    player.hp = player.maxHp;
    player.mp = player.maxMp;
    sfx.playHeal();
    spawnBurst(player.x, player.y - 22, '#fde047', 14, 90);
    spawnFloatText(player.x, player.y - 66, 'Rested! 100% HP/MP', '#fde047', 15);
    pushLog('Rested at The Golden Hearth Tavern. HP & MP fully restored!', 'gold');
    syncHud();
    closeModal();
    return;
  }
  if (btn.dataset.openWardrobe) {
    closeModal();
    toggleWardrobe(true);
    return;
  }
  if (btn.dataset.claim) {
    const id = btn.dataset.claim;
    if (player.bounties.claimed[id]) return;
    player.bounties.claimed[id] = true;
    const rg = parseInt(btn.dataset.rg, 10) || 40;
    const rx = parseInt(btn.dataset.rx, 10) || 40;
    player.gold += rg;
    sfx.playLevelUp();
    grantXp(rx);
    pushLog(`Claimed Bounty Reward: +${rg}g & +${rx} XP!`, 'epic');
    syncHud();
    renderModal('bounty');
  }
});

// =========================================================================
// LIVE SPLIT-VIEW 64PX WARDROBE STUDIO
// =========================================================================
function toggleWardrobe(force) {
  const next = typeof force === 'boolean' ? force : !state.wardrobeOpen;
  if (next) closeModal();
  state.wardrobeOpen = next;
  els.wardrobeDrawer.classList.toggle('open', next);
  els.wardrobeDrawer.toggleAttribute('inert', !next);
  els.wardrobeDrawer.setAttribute('aria-hidden', next ? 'false' : 'true');
  if (next) renderWardrobePanel();
}

function renderWardrobePanel() {
  const app = player.appearance;
  const chipGroup = (title, field, list) => `
    <div class="w-sec">
      <div class="w-label">${title}</div>
      <div class="w-chips">
        ${list.map((o) => `<button class="w-chip ${app[field] === o.id ? 'active' : ''}" data-field="${field}" data-val="${o.id}">${o.label}</button>`).join('')}
      </div>
    </div>`;

  const swatchGroup = (title, field, list, key = 'mid') => `
    <div class="w-sec">
      <div class="w-label">${title}</div>
      <div class="w-swatches">
        ${list.map((o) => `<button class="w-swatch ${app[field] === o.id ? 'active' : ''}" title="${o.label}" style="background:${o[key] || o.hex}" data-field="${field}" data-val="${o.id}"></button>`).join('')}
      </div>
    </div>`;

  let html = '';
  if (state.wardrobeTab === 'presets') {
    html = `
      <div class="w-sec">
        <div class="w-label">Curated 64px Archetypes</div>
        <div class="w-chips">
          ${OUTFIT_PRESETS.map((p) => `<button class="w-chip preset-chip" data-preset="${p.id}">${p.label}</button>`).join('')}
        </div>
      </div>
      ${chipGroup('Weapon Style (Live Combat Skills)', 'weapon', WEAPON_OPTIONS)}
      ${chipGroup('Body Build', 'body', BODY_OPTIONS)}
    `;
  } else if (state.wardrobeTab === 'body') {
    html = `
      ${chipGroup('Body Build', 'body', BODY_OPTIONS)}
      ${swatchGroup('Skin Tone', 'skin', SKIN_TONES)}
      ${chipGroup('Hairstyle', 'hairStyle', HAIR_STYLES)}
      ${swatchGroup('Hair Color', 'hairColor', HAIR_COLORS)}
      ${swatchGroup('Eye Color', 'eyeColor', EYE_COLORS, 'hex')}
      ${chipGroup('Facial Hair', 'facialHair', FACIAL_HAIR_OPTIONS)}
    `;
  } else if (state.wardrobeTab === 'clothes') {
    html = `
      ${chipGroup('Tops / Tunics / Armor', 'top', TOP_OPTIONS)}
      ${chipGroup('Bottoms / Skirts / Gowns', 'bottom', BOTTOM_OPTIONS)}
      ${chipGroup('Headgear & Hats', 'hat', HAT_OPTIONS)}
      ${chipGroup('Capes, Wings & Packs', 'cape', CAPE_OPTIONS)}
      ${chipGroup('Boots & Footwear', 'boots', BOOT_OPTIONS)}
      ${chipGroup('Eyewear & Masks', 'eyewear', EYEWEAR_OPTIONS)}
    `;
  } else {
    html = `
      ${swatchGroup('Primary Fabric Dye', 'primaryDye', DYE_SWATCHES)}
      ${swatchGroup('Metallic Trim Dye', 'trimDye', TRIM_SWATCHES)}
      ${swatchGroup('Cloak / Accent Dye', 'cloakDye', DYE_SWATCHES)}
      ${chipGroup('Weapon Loadout', 'weapon', WEAPON_OPTIONS)}
    `;
  }
  els.wardrobeContent.innerHTML = html;
}

els.wardrobeContent.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.dataset.preset) {
    const p = OUTFIT_PRESETS.find((x) => x.id === btn.dataset.preset);
    if (p) {
      player.appearance = { ...p.appearance };
      saveAppearance(player.appearance);
      renderPortrait();
      syncHud();
      renderWardrobePanel();
    }
    return;
  }
  if (btn.dataset.field) {
    player.appearance[btn.dataset.field] = btn.dataset.val;
    saveAppearance(player.appearance);
    renderPortrait();
    syncHud();
    renderWardrobePanel();
  }
});

els.wardrobeTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    state.wardrobeTab = tab.dataset.tab;
    els.wardrobeTabs.forEach((t) => t.classList.toggle('active', t === tab));
    renderWardrobePanel();
  });
});

// =========================================================================
// INPUT: KEYBOARD, CLICK/TAP-TO-ACT, VIRTUAL JOYSTICK & BUTTONS
// =========================================================================
const keys = new Set();
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'escape') {
    closeModal();
    toggleWardrobe(false);
    return;
  }
  if (state.activeModal) return;
  keys.add(k);
  if (k === ' ' || k === 'j') { e.preventDefault(); performBasicAttack(); }
  else if (k === '1' || k === 'k') performSkill(1);
  else if (k === '2' || k === 'l') performSkill(2);
  else if (k === 'shift') performDash();
  else if (k === 'q') performQuickHeal();
  else if (k === 'e' || k === 'f') {
    const near = findNearestInteractable(140);
    if (near) executeInteraction(near);
  } else if (k === 'b') openModal('bag');
  else if (k === 'c') toggleWardrobe();
});
window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

// Virtual Mobile Joystick (left bottom zone)
const joy = { active: false, id: null, cx: 0, cy: 0, dx: 0, dy: 0 };
els.joystickWrap.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  const rect = els.joystickWrap.getBoundingClientRect();
  joy.active = true;
  joy.id = e.pointerId;
  joy.cx = rect.left + rect.width * 0.5;
  joy.cy = rect.top + rect.height * 0.5;
  els.joystickWrap.setPointerCapture(e.pointerId);
  updateJoy(e.clientX, e.clientY);
});
els.joystickWrap.addEventListener('pointermove', (e) => {
  if (!joy.active || e.pointerId !== joy.id) return;
  updateJoy(e.clientX, e.clientY);
});
const endJoy = (e) => {
  if (!joy.active || e.pointerId !== joy.id) return;
  joy.active = false;
  joy.dx = 0;
  joy.dy = 0;
  els.joystickKnob.style.transform = 'translate(0px, 0px)';
};
els.joystickWrap.addEventListener('pointerup', endJoy);
els.joystickWrap.addEventListener('pointercancel', endJoy);

function updateJoy(x, y) {
  const maxR = 34;
  let dx = x - joy.cx;
  let dy = y - joy.cy;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
  joy.dx = dx / maxR;
  joy.dy = dy / maxR;
  els.joystickKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  if (dist > 6) {
    state.moveTarget = null;
    state.pendingInteract = null;
    state.gatherAction = null;
  }
}

// Canvas Click / Tap to Walk, Target Monster, Gather Resource, or Talk to NPC!
canvas.addEventListener('pointerdown', (e) => {
  if (state.activeModal) return;
  const rect = canvas.getBoundingClientRect();
  const zoom = ZOOM_LEVELS[state.zoomIdx];
  const worldX = state.camX + (e.clientX - rect.left - rect.width * 0.5) / zoom;
  const worldY = state.camY + (e.clientY - rect.top - rect.height * 0.5) / zoom;

  // 1. Tap Monster -> select & attack (or walk into range!)
  for (const m of state.monsters) {
    if (m.state === 'dead') continue;
    const hitR = m.isBoss ? 58 : 38;
    if (Math.hypot(worldX - m.x, worldY - (m.y - 24)) <= hitR) {
      state.selectedMonsterId = m.id;
      const spec = getWeaponSpec();
      const range = spec.style === 'bow' || spec.style === 'cast' ? 280 : 88;
      if (Math.hypot(m.x - player.x, m.y - player.y) <= range) {
        performBasicAttack();
      } else {
        state.moveTarget = { x: m.x, y: m.y };
        state.pendingInteract = null;
      }
      return;
    }
  }
  // 2. Tap Loot Bag
  for (const b of state.lootBags) {
    if (Math.hypot(worldX - b.x, worldY - b.y) <= 34) {
      state.moveTarget = { x: b.x, y: b.y };
      state.pendingInteract = { type: 'loot', target: b };
      return;
    }
  }
  // 3. Tap Town NPC
  for (const npc of TOWN_NPCS) {
    if (Math.hypot(worldX - npc.x, worldY - (npc.y - 24)) <= 40) {
      if (Math.hypot(npc.x - player.x, npc.y - player.y) < 110) {
        executeInteraction({ type: 'npc', target: npc });
      } else {
        state.moveTarget = { x: npc.x, y: npc.y + 34 };
        state.pendingInteract = { type: 'npc', target: npc };
      }
      return;
    }
  }
  // 4. Tap Interactive Station (Tavern, Shop, Cooking Hearth, Forge, Fountain, Bounty Board)
  for (const p of WORLD_PROPS) {
    if (!p.interactive) continue;
    if (Math.hypot(worldX - p.x, worldY - (p.y - 45)) <= 78) {
      const standY = p.y + 28;
      if (Math.hypot(p.x - player.x, standY - player.y) < (p.interactRadius || 115)) {
        executeInteraction({ type: 'station', target: p });
      } else {
        state.moveTarget = { x: p.x, y: standY };
        state.pendingInteract = { type: 'station', target: p };
      }
      return;
    }
  }
  // 5. Tap Resource Node (Ore, Timber Tree, Sunleaf Herb, Fishing Shoal!)
  for (const r of state.resources) {
    if (r.depleted) continue;
    if (Math.hypot(worldX - r.x, worldY - (r.y - 20)) <= 46) {
      executeInteraction({ type: 'resource', target: r });
      return;
    }
  }
  // 6. Plain ground tap -> walk smoothly there!
  state.gatherAction = null;
  state.pendingInteract = null;
  state.moveTarget = { x: clamp(worldX, TILE * 1.2, WORLD_W - TILE * 1.2), y: clamp(worldY, TILE * 2.2, WORLD_H - TILE * 1.2) };
});

// HUD Button Bindings
els.btnLighting.addEventListener('click', () => {
  state.lightingIdx = (state.lightingIdx + 1) % LIGHTING_MODES.length;
  const labels = { day: '☀️ Day', golden: '🌇 Golden', dusk: '🌆 Dusk', night: '🌙 Night' };
  els.btnLighting.textContent = labels[LIGHTING_MODES[state.lightingIdx]];
});
els.btnZoom.addEventListener('click', () => {
  state.zoomIdx = (state.zoomIdx + 1) % ZOOM_LEVELS.length;
  els.btnZoom.textContent = `${ZOOM_LEVELS[state.zoomIdx].toFixed(2).replace(/\.00$/, '.0')}×`;
});
els.btnMute.addEventListener('click', () => {
  const m = sfx.toggleMute();
  els.btnMute.textContent = m ? '🔇' : '🔊';
});
els.btnBag.addEventListener('click', () => openModal('bag'));
els.btnWardrobe.addEventListener('click', () => toggleWardrobe());
els.wardrobeClose.addEventListener('click', () => toggleWardrobe(false));
els.modalClose.addEventListener('click', closeModal);
els.modalBackdrop.addEventListener('click', (e) => { if (e.target === els.modalBackdrop) closeModal(); });

els.btnAtk.addEventListener('pointerdown', (e) => { e.stopPropagation(); performBasicAttack(); });
els.btnS1.addEventListener('pointerdown', (e) => { e.stopPropagation(); performSkill(1); });
els.btnS2.addEventListener('pointerdown', (e) => { e.stopPropagation(); performSkill(2); });
els.btnDash.addEventListener('pointerdown', (e) => { e.stopPropagation(); performDash(); });
els.btnHeal.addEventListener('pointerdown', (e) => { e.stopPropagation(); performQuickHeal(); });
els.btnInteract.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  const near = findNearestInteractable(155);
  if (near) executeInteraction(near);
  else pushLog('Move closer to an NPC, shop, hearth, ore vein, tree, herb, or fishing shoal!', 'info');
});

els.btnSpin.addEventListener('click', () => {
  state.previewSpin = !state.previewSpin;
  els.btnSpin.classList.toggle('active', state.previewSpin);
});
els.btnWalk.addEventListener('click', () => {
  state.previewWalk = !state.previewWalk;
  els.btnWalk.classList.toggle('active', state.previewWalk);
});
els.btnRandomize.addEventListener('click', () => {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
  player.appearance = {
    body: pick(BODY_OPTIONS), skin: pick(SKIN_TONES), hairStyle: pick(HAIR_STYLES),
    hairColor: pick(HAIR_COLORS), facialHair: Math.random() < 0.25 ? pick(FACIAL_HAIR_OPTIONS) : 'none',
    eyeColor: pick(EYE_COLORS), hat: Math.random() < 0.7 ? pick(HAT_OPTIONS) : 'none',
    eyewear: Math.random() < 0.25 ? pick(EYEWEAR_OPTIONS) : 'none',
    top: pick(TOP_OPTIONS), bottom: pick(BOTTOM_OPTIONS), cape: pick(CAPE_OPTIONS),
    boots: pick(BOOT_OPTIONS), weapon: pick(WEAPON_OPTIONS),
    primaryDye: pick(DYE_SWATCHES), trimDye: pick(TRIM_SWATCHES), cloakDye: pick(DYE_SWATCHES)
  };
  saveAppearance(player.appearance);
  renderPortrait();
  syncHud();
  renderWardrobePanel();
});

// =========================================================================
// HUD SYNC & PORTRAIT RENDER
// =========================================================================
function renderPortrait() {
  drawHeroPortrait64(portraitCtx, player.appearance, portraitCanvas.width, portraitCanvas.height, false);
}

function syncHud() {
  els.levelBadge.textContent = `Lv.${player.level}`;
  els.hpFill.style.width = `${clamp((player.hp / player.maxHp) * 100, 0, 100)}%`;
  els.hpText.textContent = `${Math.ceil(player.hp)}/${player.maxHp}`;
  els.mpFill.style.width = `${clamp((player.mp / player.maxMp) * 100, 0, 100)}%`;
  els.mpText.textContent = `${Math.ceil(player.mp)}/${player.maxMp}`;
  els.xpFill.style.width = `${clamp((player.xp / player.xpNext) * 100, 0, 100)}%`;
  els.goldText.textContent = `${player.gold}g`;

  const spec = getWeaponSpec();
  els.s1Label.textContent = player.skill1Cd > 0 ? `${Math.max(0.1, player.skill1Cd).toFixed(1)}s` : spec.skill1.split(' ')[0];
  els.s2Label.textContent = player.skill2Cd > 0 ? `${Math.max(0.1, player.skill2Cd).toFixed(1)}s` : spec.skill2.split(' ')[0];
  els.btnS1.classList.toggle('on-cd', player.skill1Cd > 0);
  els.btnS2.classList.toggle('on-cd', player.skill2Cd > 0);
  els.btnDash.classList.toggle('on-cd', player.dashCooldown > 0);
  els.healCount.textContent = `${countHealItems()}`;
}

// =========================================================================
// MAIN UPDATE STEP
// =========================================================================
function update(dt) {
  state.time += dt;

  // Cooldowns & gentle out-of-combat mana regen
  player.atkCooldown = Math.max(0, player.atkCooldown - dt);
  player.atkAnimTimer = Math.max(0, player.atkAnimTimer - dt);
  player.skill1Cd = Math.max(0, player.skill1Cd - dt);
  player.skill2Cd = Math.max(0, player.skill2Cd - dt);
  player.dashCooldown = Math.max(0, player.dashCooldown - dt);
  player.hurtFlash = Math.max(0, player.hurtFlash - dt);
  player.invulnTimer = Math.max(0, player.invulnTimer - dt);
  if (player.foodBuffTimer > 0) {
    player.foodBuffTimer = Math.max(0, player.foodBuffTimer - dt);
    if (player.foodBuffTimer === 0) player.foodBuffAtk = 0;
  }
  player.mp = Math.min(player.maxMp, player.mp + dt * 3.8);

  // Movement Input (Keyboard + Virtual Joystick + Tap-to-Walk)
  let ix = 0, iy = 0;
  if (!state.activeModal) {
    if (keys.has('w') || keys.has('arrowup')) iy -= 1;
    if (keys.has('s') || keys.has('arrowdown')) iy += 1;
    if (keys.has('a') || keys.has('arrowleft')) ix -= 1;
    if (keys.has('d') || keys.has('arrowright')) ix += 1;
    if (joy.active && Math.hypot(joy.dx, joy.dy) > 0.14) {
      ix = joy.dx;
      iy = joy.dy;
    }
  }

  if (Math.hypot(ix, iy) > 0.05) {
    state.moveTarget = null;
    state.pendingInteract = null;
    state.gatherAction = null;
  } else if (state.moveTarget && !state.activeModal) {
    const mdx = state.moveTarget.x - player.x;
    const mdy = state.moveTarget.y - player.y;
    const mdist = Math.hypot(mdx, mdy);
    if (mdist < 22) {
      state.moveTarget = null;
      if (state.pendingInteract) {
        const pi = state.pendingInteract;
        state.pendingInteract = null;
        executeInteraction(pi);
      }
    } else {
      ix = mdx / mdist;
      iy = mdy / mdist;
    }
  }

  // Apply Dash or Normal Stride with smooth wall sliding
  if (player.dashTimer > 0) {
    player.dashTimer = Math.max(0, player.dashTimer - dt);
    const step = 540 * dt;
    const nx = player.x + player.dashDir[0] * step;
    const ny = player.y + player.dashDir[1] * step;
    if (!isPositionBlocked(nx, player.y)) player.x = nx;
    if (!isPositionBlocked(player.x, ny)) player.y = ny;
    player.moving = true;
  } else if (Math.hypot(ix, iy) > 0.05) {
    const len = Math.hypot(ix, iy);
    const vx = (ix / len) * player.speed;
    const vy = (iy / len) * player.speed;
    const nx = player.x + vx * dt;
    const ny = player.y + vy * dt;
    const movedX = !isPositionBlocked(nx, player.y);
    const movedY = !isPositionBlocked(player.x, ny);
    if (movedX) player.x = nx;
    if (movedY) player.y = ny;
    if (!movedX && !movedY && state.moveTarget) {
      // Blocked along waypoint — release cleanly
      state.moveTarget = null;
    }
    player.dir = vecToDir8(vx, vy, player.dir);
    player.walkPhase = (player.walkPhase + dt * 11) % 8;
    player.moving = true;
  } else {
    player.moving = false;
    if (state.wardrobeOpen && state.previewWalk) {
      player.walkPhase = (player.walkPhase + dt * 10) % 8;
    }
    if (state.wardrobeOpen && state.previewSpin) {
      const dirs = ['S', 'SW', 'W', 'NW', 'N', 'NE', 'E', 'SE'];
      player.dir = dirs[Math.floor(state.time * 1.4) % 8];
    }
  }

  // Update Gathering Action (Pickaxe / Axe / Fishing Rod / Foraging progress!)
  if (state.gatherAction) {
    const g = state.gatherAction;
    g.elapsed += dt;
    g.nextSound -= dt;
    if (g.nextSound <= 0) {
      g.nextSound = 0.55;
      if (g.node.skill === 'mine') { sfx.playMine(); spawnBurst(g.node.x, g.node.y - 16, '#fdba74', 5, 65); }
      else if (g.node.skill === 'chop') { sfx.playChop(); spawnBurst(g.node.x, g.node.y - 20, '#d6a463', 5, 60); }
      else if (g.node.skill === 'fish') { sfx.playSplash(); spawnBurst(g.node.x, g.node.y, '#bae6fd', 5, 45); }
      else { sfx.playForage(); spawnBurst(g.node.x, g.node.y - 14, '#86efac', 5, 50); }
    }
    if (g.elapsed >= g.duration) {
      const node = g.node;
      state.gatherAction = null;
      node.depleted = true;
      node.respawnTimer = 18;
      const qty = Math.random() < 0.28 ? 2 : 1;
      addItem(node.itemId, qty);
      const skillMap = { mine: 'mining', chop: 'woodcutting', fish: 'fishing', forage: 'herbalism' };
      const sk = skillMap[node.skill] || 'mining';
      player.skills[sk] += 1;
      player.bounties.gathered += 1;
      sfx.playCoin();
      spawnBurst(node.x, node.y - 18, '#fde047', 10, 85);
      const it = ITEMS[node.itemId];
      spawnFloatText(node.x, node.y - 46, `+${qty} ${it.name}`, '#86efac', 14);
      grantXp(node.xp);
      pushLog(`Gathered ${qty}× ${it.name} (${sk} Lv.${player.skills[sk]}).`, 'loot');
    }
  }

  // Respawn depleted resource nodes
  for (const r of state.resources) {
    if (r.depleted) {
      r.respawnTimer -= dt;
      if (r.respawnTimer <= 0) {
        r.depleted = false;
        spawnBurst(r.x, r.y - 16, '#bbf7d0', 6, 40);
      }
    }
  }

  // Update 8-Way Golden Companion Pup (smooth trailing follow without overlapping!)
  const pdx = player.x - pup.x;
  const pdy = player.y + 8 - pup.y;
  const pdist = Math.hypot(pdx, pdy);
  if (pdist > 54) {
    const spd = Math.min(player.speed * 1.04, (pdist - 42) * 4.4);
    pup.x += (pdx / pdist) * spd * dt;
    pup.y += (pdy / pdist) * spd * dt;
    pup.dir = vecToDir8(pdx, pdy, pup.dir);
    pup.moving = true;
  } else {
    pup.moving = false;
  }

  // Auto-pickup Loot Bags when walking nearby!
  for (let i = state.lootBags.length - 1; i >= 0; i--) {
    const b = state.lootBags[i];
    b.life -= dt;
    if (b.life <= 0) { state.lootBags.splice(i, 1); continue; }
    if (Math.hypot(b.x - player.x, b.y - player.y) < 42) {
      pickupLootBag(b);
    }
  }

  // Update Projectiles
  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const p = state.projectiles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    let hit = false;
    for (const m of state.monsters) {
      if (m.state === 'dead') continue;
      if (Math.hypot(m.x - p.x, m.y - 22 - p.y) < (m.isBoss ? 44 : 30)) {
        damageMonster(m, p.dmg, p.crit, p.kind === 'arcane' ? '#7dd3fc' : '#fef08a');
        hit = true;
        break;
      }
    }
    if (hit || p.life <= 0) state.projectiles.splice(i, 1);
  }

  // Update Monsters AI & Telegraphed Attacks
  for (const m of state.monsters) {
    m.hitFlash = Math.max(0, m.hitFlash - dt);
    m.attackAnimTimer = Math.max(0, m.attackAnimTimer - dt);
    if (m.state === 'dead') {
      m.respawnTimer -= dt;
      if (m.respawnTimer <= 0) {
        m.state = 'idle';
        m.hp = m.maxHp;
        m.x = m.homeX;
        m.y = m.homeY;
      }
      continue;
    }

    const dPlayer = Math.hypot(player.x - m.x, player.y - m.y);
    const dHome = Math.hypot(m.homeX - m.x, m.homeY - m.y);
    m.atkCooldown = Math.max(0, m.atkCooldown - dt);

    if (m.state === 'telegraph') {
      m.vx = 0; m.vy = 0;
      m.telegraphTimer += dt;
      if (m.telegraphTimer >= m.telegraphDuration) {
        m.state = 'chase';
        m.telegraphTimer = 0;
        m.atkCooldown = m.isBoss ? 1.85 : 1.45;
        m.attackAnimTimer = 0.34;
        state.vfx.push({ kind: 'ring', x: m.telegraphX, y: m.telegraphY, r: m.telegraphR, color: '#ef4444', life: 0.28, maxLife: 0.28 });
        // Check if hero didn't Dash out of the crimson telegraph circle!
        if (Math.hypot(player.x - m.telegraphX, player.y - m.telegraphY) <= m.telegraphR + 12) {
          if (player.invulnTimer > 0) {
            spawnFloatText(player.x, player.y - 62, 'DODGED!', '#7dd3fc', 15);
          } else {
            const taken = Math.max(3, m.atk - Math.floor(getTotalDef() * 0.65));
            player.hp = Math.max(0, player.hp - taken);
            player.hurtFlash = 0.22;
            sfx.playHit(false);
            spawnFloatText(player.x, player.y - 58, `-${taken}`, '#f87171', 15);
            if (player.hp <= 0) {
              // Gentle Tavern Respawn
              player.x = 7.6 * TILE;
              player.y = 8.4 * TILE;
              player.hp = player.maxHp;
              player.mp = player.maxMp;
              state.moveTarget = null;
              m.state = 'idle';
              pushLog('Knocked out! Awakened safely at The Golden Hearth Tavern.', 'warn');
            }
            syncHud();
          }
        }
      }
      continue;
    }

    if (dPlayer < m.aggroR && dHome < 390) {
      m.state = 'chase';
      if (dPlayer <= m.atkRange + 14 && m.atkCooldown <= 0) {
        m.state = 'telegraph';
        m.telegraphTimer = 0;
        m.telegraphX = m.isBoss ? m.x : player.x;
        m.telegraphY = m.isBoss ? m.y : player.y;
      } else if (dPlayer > m.atkRange * 0.72) {
        const vx = ((player.x - m.x) / dPlayer) * m.speed;
        const vy = ((player.y - m.y) / dPlayer) * m.speed;
        m.vx = vx; m.vy = vy;
        const nx = m.x + vx * dt;
        const ny = m.y + vy * dt;
        if (!isPositionBlocked(nx, m.y, 18)) m.x = nx;
        if (!isPositionBlocked(m.x, ny, 18)) m.y = ny;
      } else {
        m.vx = 0; m.vy = 0;
      }
    } else {
      m.state = 'idle';
      if (dHome > 45) {
        const vx = ((m.homeX - m.x) / dHome) * m.speed * 0.7;
        const vy = ((m.homeY - m.y) / dHome) * m.speed * 0.7;
        m.vx = vx; m.vy = vy;
        m.x += vx * dt;
        m.y += vy * dt;
        m.hp = Math.min(m.maxHp, m.hp + dt * 12);
      } else {
        m.wanderTimer -= dt;
        if (m.wanderTimer <= 0) {
          m.wanderTimer = 1.6 + Math.random() * 2.2;
          m.wanderAngle = Math.random() * Math.PI * 2;
        }
        const spd = m.wanderTimer > 0.9 ? m.speed * 0.25 : 0;
        m.vx = Math.cos(m.wanderAngle) * spd;
        m.vy = Math.sin(m.wanderAngle) * spd;
        const nx = m.x + m.vx * dt;
        const ny = m.y + m.vy * dt;
        if (!isPositionBlocked(nx, ny, 18) && Math.hypot(nx - m.homeX, ny - m.homeY) < 68) {
          m.x = nx; m.y = ny;
        }
      }
    }
  }

  // Update VFX, Particles & Floating Combat Texts
  for (let i = state.vfx.length - 1; i >= 0; i--) {
    state.vfx[i].life -= dt;
    if (state.vfx[i].life <= 0) state.vfx.splice(i, 1);
  }
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 120 * dt;
    p.life -= dt;
    if (p.life <= 0) state.particles.splice(i, 1);
  }
  for (let i = state.floatTexts.length - 1; i >= 0; i--) {
    const f = state.floatTexts[i];
    f.y += f.vy * dt;
    f.life -= dt;
    if (f.life <= 0) state.floatTexts.splice(i, 1);
  }

  // Smooth Clamped Camera (Zero outer dark void ever!)
  const zoom = ZOOM_LEVELS[state.zoomIdx];
  const halfW = (canvas.width / (window.devicePixelRatio || 1)) * 0.5 / zoom;
  const halfH = (canvas.height / (window.devicePixelRatio || 1)) * 0.5 / zoom;
  const offsetX = state.wardrobeOpen ? halfW * 0.42 : 0; // Frame hero neatly in left split when Wardrobe is open!
  const targetX = clamp(player.x + offsetX, halfW, Math.max(halfW, WORLD_W - halfW));
  const targetY = clamp(player.y - 16, halfH, Math.max(halfH, WORLD_H - halfH));
  state.camX += (targetX - state.camX) * Math.min(1, dt * 8.5);
  state.camY += (targetY - state.camY) * Math.min(1, dt * 8.5);

  // Update Context Area & Interact Hint
  els.areaBadge.textContent = getAreaName(player.x, player.y);
  const near = findNearestInteractable(128);
  if (near && !state.activeModal) {
    els.interactHint.textContent = `[E] ${near.label}`;
    els.interactHint.classList.remove('hidden');
  } else {
    els.interactHint.classList.add('hidden');
  }

  // Auto-fade old toast lines after 4.2s so mobile screen stays uncluttered
  if (state.logs.length > 0 && state.time - state.logs[state.logs.length - 1].ts > 4.2) {
    state.logs = state.logs.filter((l) => state.time - l.ts <= 4.2);
    renderLogs();
  }

  // Keep HUD cooldown labels fresh (including the exact frame cooldowns finish so 0.0s never sticks!)
  const cdActive = player.skill1Cd > 0 || player.skill2Cd > 0 || player.dashCooldown > 0;
  if (cdActive || state.wasCdActive) {
    syncHud();
    state.wasCdActive = cdActive;
  }
}

// =========================================================================
// RENDER PIPELINE (64px Tiles -> Ground VFX -> Y-Sorted World -> Lighting -> Minimap)
// =========================================================================
function resizeCanvas() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
}
window.addEventListener('resize', resizeCanvas);

function render() {
  const viewW = window.innerWidth;
  const viewH = window.innerHeight;
  const zoom = ZOOM_LEVELS[state.zoomIdx];
  const animFrame = Math.floor(state.time * 2.6) % 4;

  ctx.save();
  ctx.fillStyle = '#1b3b4b';
  ctx.fillRect(0, 0, viewW, viewH);

  ctx.translate(Math.round(viewW * 0.5), Math.round(viewH * 0.5));
  ctx.scale(zoom, zoom);
  ctx.translate(-Math.round(state.camX), -Math.round(state.camY));
  ctx.imageSmoothingEnabled = false;

  // 1. Visible 64x64 Autotiled Ground Layer
  const minTx = Math.max(0, Math.floor((state.camX - viewW * 0.55 / zoom) / TILE) - 1);
  const maxTx = Math.min(MAP_COLS - 1, Math.ceil((state.camX + viewW * 0.55 / zoom) / TILE) + 1);
  const minTy = Math.max(0, Math.floor((state.camY - viewH * 0.55 / zoom) / TILE) - 1);
  const maxTy = Math.min(MAP_ROWS - 1, Math.ceil((state.camY + viewH * 0.55 / zoom) / TILE) + 1);

  for (let ty = minTy; ty <= maxTy; ty++) {
    for (let tx = minTx; tx <= maxTx; tx++) {
      drawTile64(ctx, MAP_GRID[ty][tx], tx, ty, MAP_GRID, animFrame);
    }
  }

  // Sculpted Sunbrook Town Square Compass Medallion surrounding the Fountain!
  drawTownPlazaMedallion(ctx, 11.5 * TILE, 10.7 * TILE);

  // Animated Waterfall Cascade tumbling down North Cliff into Sunbrook Stream (tx=21..22, ty=0..2)!
  drawWaterfall64(ctx, 21 * TILE, 0, state.time);

  // Tap-to-walk destination ring
  if (state.moveTarget) {
    const pulse = 0.6 + Math.sin(state.time * 7) * 0.3;
    ctx.strokeStyle = `rgba(254, 240, 138, ${pulse})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(state.moveTarget.x, state.moveTarget.y, 14, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Monster Crimson Attack Telegraph Rings (drawn cleanly on ground BEFORE entities!)
  for (const m of state.monsters) {
    if (m.state !== 'telegraph') continue;
    const pct = clamp(m.telegraphTimer / m.telegraphDuration, 0, 1);
    ctx.fillStyle = `rgba(239, 68, 68, ${0.18 + pct * 0.22})`;
    ctx.beginPath();
    ctx.arc(m.telegraphX, m.telegraphY, m.telegraphR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(239, 68, 68, 0.34)';
    ctx.beginPath();
    ctx.arc(m.telegraphX, m.telegraphY, m.telegraphR * pct, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fca5a5';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(m.telegraphX, m.telegraphY, m.telegraphR, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Fishing Shoals on water surface
  for (const r of state.resources) {
    if (r.kind === 'fishing_shoal') drawFishingShoal64(ctx, r.x, r.y, state.time, r.depleted);
  }

  // 2. Y-Depth Sorted Draw List (Buildings, Trees, Resources, NPCs, Monsters, Loot, Hero & Pup!)
  const props = getPropSprites();
  const resSprites = getResourceSprites();
  const drawList = [];

  for (const p of WORLD_PROPS) {
    drawList.push({
      y: p.y,
      draw: () => {
        const img = props[p.kind];
        if (!img) return;
        const bob = p.bobbing ? Math.sin(state.time * 2.1) * 3 : 0;
        const dx = Math.round(p.x - img.width * 0.5);
        const dy = Math.round(p.y - img.height + 14 + bob);
        ctx.drawImage(img, dx, dy);

        // Live animated accents on Tavern Chimney, Cooking Hearth, Forge & Fountain!
        if (p.chimney) {
          for (let s = 0; s < 3; s++) {
            const ph = (state.time * 0.55 + s * 0.33) % 1;
            ctx.fillStyle = `rgba(241, 245, 249, ${(1 - ph) * 0.36})`;
            ctx.beginPath();
            ctx.arc(p.chimney.x + Math.sin(state.time * 2 + s) * 6 + ph * 12, p.chimney.y - ph * 46, 5 + ph * 9, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        if (p.hearthFire) {
          const fl = Math.sin(state.time * 14) * 2;
          ctx.fillStyle = 'rgba(251, 146, 60, 0.35)';
          ctx.beginPath();
          ctx.arc(p.hearthFire.x, p.hearthFire.y, 16 + fl, 0, Math.PI * 2);
          ctx.fill();
          // Rising stew steam puffs
          if (p.kind === 'cooking_station') {
            for (let s = 0; s < 2; s++) {
              const ph = (state.time * 0.8 + s * 0.5) % 1;
              ctx.fillStyle = `rgba(255, 251, 235, ${(1 - ph) * 0.45})`;
              ctx.beginPath();
              ctx.arc(p.x + 18 + Math.sin(state.time * 3 + s) * 4, p.y - 46 - ph * 26, 4 + ph * 5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        if (p.fountainWater) {
          const sp = Math.sin(state.time * 7) * 2;
          ctx.fillStyle = 'rgba(224, 242, 254, 0.78)';
          ctx.fillRect(Math.round(p.x - 14), Math.round(p.y - 68 + sp), 4, 26);
          ctx.fillRect(Math.round(p.x + 10), Math.round(p.y - 68 - sp), 4, 26);
        }
        // Subtle floating landmark title banner when player is near
        if (p.label && Math.hypot(p.x - player.x, p.y - player.y) < 190) {
          drawNameplate(ctx, p.x, dy - 6, p.label, '#fef3c7', 'rgba(20, 16, 14, 0.74)');
        }
      }
    });
  }

  // Resource Nodes (Ore, Timber Trees, Sunleaf Herbs)
  for (const r of state.resources) {
    if (r.kind === 'fishing_shoal') continue;
    drawList.push({
      y: r.y,
      draw: () => {
        const entry = resSprites[r.kind];
        if (!entry) return;
        const img = r.depleted ? entry.depleted : entry.active;
        const dx = Math.round(r.x - img.width * 0.5);
        const dy = Math.round(r.y - img.height + 14);
        ctx.drawImage(img, dx, dy);
        const isGatheringThis = state.gatherAction && state.gatherAction.node === r;
        if (!r.depleted && !isGatheringThis && Math.hypot(r.x - player.x, r.y - player.y) < 135) {
          drawNameplate(ctx, r.x, dy - 4, r.label, '#bbf7d0', 'rgba(12, 28, 16, 0.72)');
        }
      }
    });
  }

  // Loot Bags
  for (const b of state.lootBags) {
    drawList.push({ y: b.y, draw: () => drawLootBag64(ctx, b, state.time) });
  }

  // Living 64px Town NPCs
  for (const npc of TOWN_NPCS) {
    drawList.push({
      y: npc.y,
      draw: () => {
        const blink = (Math.floor(state.time * 0.7 + npc.x) % 7) === 0 && (state.time % 1) < 0.14;
        const idlePose = Math.floor(state.time * 1.8 + npc.x) % 2 === 0 ? 'idle0' : 'idle1';
        const { canvas: spr, flip } = getCharacter64Sprite(npc.appearance, npc.dir, idlePose, blink, true);
        ctx.save();
        ctx.translate(Math.round(npc.x), Math.round(npc.y));
        ctx.fillStyle = 'rgba(15, 22, 18, 0.28)';
        ctx.beginPath();
        ctx.ellipse(0, 2, 16, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.scale(flip, 1);
        ctx.drawImage(spr, -CHAR_ORIGIN_X, -CHAR_FEET_Y);
        ctx.restore();
        if (Math.hypot(npc.x - player.x, npc.y - player.y) < 260) {
          drawNameplate(ctx, npc.x, npc.y - 68, `${npc.name}`, '#fde68a', 'rgba(22, 18, 14, 0.78)');
        }
      }
    });
  }

  // Living 64px/96px Monsters (decluttered: full nameplate text for Boss or primary target only!)
  const nearestMon = findNearestMonster(220);
  for (const m of state.monsters) {
    if (m.state === 'dead') continue;
    drawList.push({
      y: m.y,
      draw: () => {
        // Selected target ring
        if (state.selectedMonsterId === m.id) {
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(m.x, m.y + 2, m.isBoss ? 44 : 26, m.isBoss ? 15 : 9, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        drawMonster64(ctx, m, state.time);
        // Monster HP Bar + selective Nameplate (zero overlapping label stacks!)
        const barW = m.isBoss ? 86 : 44;
        const barY = m.y - (m.isBoss ? 108 : 62);
        const showBar = m.hp < m.maxHp || m.isBoss || state.selectedMonsterId === m.id || Math.hypot(m.x - player.x, m.y - player.y) < 185;
        const showText = m.isBoss || state.selectedMonsterId === m.id || (nearestMon === m && !state.selectedMonsterId);
        if (showBar) {
          if (showText) {
            drawNameplate(ctx, m.x, barY - 10, `Lv.${m.level} ${m.name}`, m.isBoss ? '#fde047' : '#fecaca', 'rgba(24, 12, 12, 0.78)');
          }
          ctx.fillStyle = 'rgba(15, 12, 14, 0.82)';
          ctx.fillRect(Math.round(m.x - barW * 0.5 - 1), Math.round(barY - 1), barW + 2, 7);
          ctx.fillStyle = m.isBoss ? '#f59e0b' : '#ef4444';
          ctx.fillRect(Math.round(m.x - barW * 0.5), Math.round(barY), Math.round(barW * (m.hp / m.maxHp)), 5);
        }
      }
    });
  }

  // 8-Way Golden Companion Pup
  drawList.push({
    y: pup.y,
    draw: () => drawCompanionPup64(ctx, pup, state.time)
  });

  // 64px Player Hero!
  drawList.push({
    y: player.y,
    draw: () => {
      let pose = 'idle0';
      if (state.gatherAction) {
        const p = Math.floor(state.time * 4.5) % 2;
        pose = `${state.gatherAction.node.skill}${p}`;
      } else if (player.dashTimer > 0) {
        pose = 'dash';
      } else if (player.atkAnimTimer > 0) {
        pose = player.atkAnimTimer > 0.18 ? 'action0' : player.atkAnimTimer > 0.08 ? 'action1' : 'action2';
      } else if (player.moving || (state.wardrobeOpen && state.previewWalk)) {
        pose = `walk${Math.floor(player.walkPhase) % 8}`;
      } else {
        pose = Math.floor(state.time * 2.2) % 2 === 0 ? 'idle0' : 'idle1';
      }
      const blink = (Math.floor(state.time * 0.65) % 6) === 0 && (state.time % 1) < 0.14;
      const { canvas: spr, flip } = getCharacter64Sprite(player.appearance, player.dir, pose, blink, player.sheathed);

      ctx.save();
      ctx.translate(Math.round(player.x), Math.round(player.y));
      ctx.fillStyle = 'rgba(15, 22, 18, 0.32)';
      ctx.beginPath();
      ctx.ellipse(0, 2, 17, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      if (player.hurtFlash > 0) ctx.filter = 'brightness(1.8) sepia(0.8) hue-rotate(-30deg)';
      ctx.scale(flip, 1);
      ctx.drawImage(spr, -CHAR_ORIGIN_X, -CHAR_FEET_Y);
      ctx.restore();

      // Gathering Circular Progress Ring overhead!
      if (state.gatherAction) {
        const pct = clamp(state.gatherAction.elapsed / state.gatherAction.duration, 0, 1);
        const gx = Math.round(player.x);
        const gy = Math.round(player.y - 76);
        ctx.fillStyle = 'rgba(15, 16, 22, 0.78)';
        ctx.beginPath();
        ctx.arc(gx, gy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(gx, gy, 11, -Math.PI * 0.5, -Math.PI * 0.5 + pct * Math.PI * 2);
        ctx.stroke();
      }
    }
  });

  drawList.sort((a, b) => a.y - b.y);
  for (const item of drawList) item.draw();

  // 3. Projectiles & Combat VFX
  for (const p of state.projectiles) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.atan2(p.vy, p.vx));
    if (p.kind === 'arcane') {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = p.kind === 'snare' ? '#4ade80' : '#fef08a';
      ctx.fillRect(-10, -2, 18, 3);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(6, -3, 5, 5);
    }
    ctx.restore();
  }

  for (const v of state.vfx) {
    const a = clamp(v.life / v.maxLife, 0, 1);
    ctx.save();
    if (v.kind === 'slash') {
      ctx.translate(v.x, v.y);
      ctx.rotate(v.ang);
      ctx.strokeStyle = v.color;
      ctx.globalAlpha = a * 0.9;
      ctx.lineWidth = 7 * a + 2;
      ctx.beginPath();
      ctx.arc(-10, 0, v.r * 0.65, -0.95, 0.95);
      ctx.stroke();
    } else if (v.kind === 'ring') {
      ctx.strokeStyle = v.color;
      ctx.globalAlpha = a * 0.85;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(v.x, v.y, v.r * (1.05 - a * 0.25), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  for (const p of state.particles) {
    ctx.fillStyle = p.color;
    ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }
  ctx.globalAlpha = 1;

  // Ambient drifting meadow petals (Day/Golden) or warm fireflies (Dusk/Night)!
  const mode = LIGHTING_MODES[state.lightingIdx];
  for (const m of state.ambientMotes) {
    const mx = (m.x + state.time * m.speed) % WORLD_W;
    const my = m.y + Math.sin(state.time * 1.4 + m.phase) * 18;
    if (mx < state.camX - viewW / zoom || mx > state.camX + viewW / zoom) continue;
    if (mode === 'night' || mode === 'dusk') {
      const glow = 0.45 + Math.sin(state.time * 4 + m.phase) * 0.35;
      ctx.fillStyle = `rgba(253, 224, 71, ${glow})`;
      ctx.beginPath(); ctx.arc(mx, my, 2.5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(254, 249, 195, 0.6)';
      ctx.fillRect(Math.round(mx), Math.round(my), 3, 2);
    }
  }

  // Floating Damage & Loot Numbers
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.textAlign = 'center';
  for (const f of state.floatTexts) {
    const a = clamp(f.life / f.maxLife, 0, 1);
    ctx.globalAlpha = a;
    ctx.font = `800 ${f.size}px system-ui, sans-serif`;
    ctx.fillStyle = '#0f172a';
    ctx.fillText(f.text, Math.round(f.x) + 1.5, Math.round(f.y) + 1.5);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, Math.round(f.x), Math.round(f.y));
  }
  ctx.globalAlpha = 1;

  // 4. Dynamic 4-Mode Atmospheric Lighting + Warm Lantern/Hearth Pools!
  if (mode !== 'day') {
    const wash =
      mode === 'golden' ? 'rgba(255, 168, 72, 0.16)' :
      mode === 'dusk'   ? 'rgba(54, 38, 92, 0.32)' :
                          'rgba(10, 16, 42, 0.56)';
    ctx.fillStyle = wash;
    ctx.fillRect(state.camX - viewW / zoom, state.camY - viewH / zoom, (viewW * 2) / zoom, (viewH * 2) / zoom);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const intensity = mode === 'night' ? 0.38 : mode === 'dusk' ? 0.24 : 0.14;
    for (const p of WORLD_PROPS) {
      if (!p.light) continue;
      const g = ctx.createRadialGradient(p.light.x, p.light.y, 12, p.light.x, p.light.y, p.light.r);
      g.addColorStop(0, `rgba(255, 200, 96, ${intensity})`);
      g.addColorStop(1, 'rgba(255, 180, 60, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.light.x, p.light.y, p.light.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.restore();
  renderMinimap();
}

function drawWaterfall64(ctx, x, y, time) {
  const shift = Math.floor(time * 75) % 24;
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + 8, y, 112, TILE * 2);
  ctx.fillStyle = '#bae6fd';
  for (let i = 0; i < 6; i++) {
    const sx = x + 16 + i * 18;
    const sy = (shift + i * 11) % (TILE * 2 - 22);
    ctx.fillRect(sx, y + sy, 6, 20);
  }
  // Frothy mist base where waterfall crashes into stream
  const pulse = Math.sin(time * 8) * 3;
  ctx.fillStyle = 'rgba(240, 249, 255, 0.82)';
  ctx.beginPath();
  ctx.ellipse(x + 64, y + TILE * 2 - 4, 58 + pulse, 12, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawNameplate(ctx, x, y, text, color, bg) {
  ctx.save();
  ctx.font = '700 11px system-ui, sans-serif';
  const w = Math.ceil(ctx.measureText(text).width) + 12;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(Math.round(x - w * 0.5), Math.round(y - 12), w, 17, 5);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.fillText(text, Math.round(x), Math.round(y));
  ctx.restore();
}

// =========================================================================
// MAIN 60 FPS RAF LOOP + TEST HOOK
// =========================================================================
let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  state.fpsFrames += 1;
  state.fpsAccum += dt;
  if (state.fpsAccum >= 0.5) {
    state.fps = Math.round(state.fpsFrames / state.fpsAccum);
    els.fpsPill.textContent = `${state.fps} FPS`;
    state.fpsFrames = 0;
    state.fpsAccum = 0;
  }

  update(dt);
  render();
  requestAnimationFrame(loop);
}

// Clean read-only + debug inspection hook for browser verification
window.__LUTIK64__ = {
  getState: () => ({
    area: getAreaName(player.x, player.y),
    x: Math.round(player.x),
    y: Math.round(player.y),
    level: player.level,
    hp: Math.round(player.hp),
    maxHp: player.maxHp,
    mp: Math.round(player.mp),
    gold: player.gold,
    fps: state.fps,
    activeModal: state.activeModal,
    wardrobeOpen: state.wardrobeOpen,
    bag: { ...player.bag },
    skills: { ...player.skills },
    aliveMonsters: state.monsters.filter((m) => m.state !== 'dead').length,
    activeResources: state.resources.filter((r) => !r.depleted).length
  }),
  teleportTo: (region) => {
    const spots = {
      town: [11.5 * TILE, 8.6 * TILE],
      quarry: [29.4 * TILE, 6.2 * TILE],
      woods: [32.0 * TILE, 12.2 * TILE],
      briar: [29.6 * TILE, 20.6 * TILE],
      boss: [37.3 * TILE, 23.6 * TILE],
      pier: [10.8 * TILE, 26.2 * TILE]
    };
    const pt = spots[region];
    if (pt) {
      player.x = pt[0];
      player.y = pt[1];
      pup.x = pt[0] - 36;
      pup.y = pt[1] + 12;
      state.camX = pt[0];
      state.camY = pt[1];
    }
  }
};

// Boot
resizeCanvas();
renderPortrait();
syncHud();
pushLog('Welcome to Sunbrook Hamlet! Visit the Tavern, Bramble’s Shop, Cooking Hearth, NE Quarry, or SE Briar Hollow.', 'gold');
requestAnimationFrame(loop);

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => undefined);
}
