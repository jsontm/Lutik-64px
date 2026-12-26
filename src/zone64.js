// Lutik 64px Vertical Slice — Handcrafted 44x32 Zone: "Sunbrook Hamlet & Briar Hollow"
// 4 Seamless Regions:
//   NW: Sunbrook Hamlet (Golden Hearth Tavern, Bramble's Shop, Outdoor Cooking Hearth, Smithy Forge, Fountain, Notice Board)
//   NE: Copper Quarry & Timber Clearing (Copper/Iron Veins, Oak/Birch Timber, Sunleaf Herbs, Waterfall Stream Fishing)
//   SE: Briar Hollow & Ruin Glade (Meadow Slimes, Timber Wolves, Mossback Boars, Hollow Briar Warden Mini-Boss)
//   SW: Sunbrook Meadows & Coastal Cove (Wildflower Trails, Oak Pier, Bobbing Valenhold Sailboat, Bay Fishing)

import { TILE } from './tiles64.js';

export const MAP_COLS = 44;
export const MAP_ROWS = 32;
export const WORLD_W = MAP_COLS * TILE;
export const WORLD_H = MAP_ROWS * TILE;

function buildMapGrid() {
  // Start with sunlit meadow grass
  const g = Array.from({ length: MAP_ROWS }, () => Array(MAP_COLS).fill('G'));
  const fillRect = (x0, y0, x1, y1, ch) => {
    for (let y = Math.max(0, y0); y <= Math.min(MAP_ROWS - 1, y1); y++) {
      for (let x = Math.max(0, x0); x <= Math.min(MAP_COLS - 1, x1); x++) {
        g[y][x] = ch;
      }
    }
  };

  // 1. Northern limestone mountain ridge (ONLY top 2 rows — zero artificial vertical cliff stripes!)
  fillRect(0, 0, MAP_COLS - 1, 1, 'M');
  fillRect(25, 2, 39, 2, 'M'); // Slightly deeper cliff alcove framing Copper Quarry

  // 2. SE Briar Hollow deeper emerald forest turf (organic rounded transition)
  fillRect(24, 15, 43, 31, 'B');
  fillRect(26, 14, 43, 15, 'B');
  // Ancient Mossy Ruin Shrine Floor in deep SE glade
  fillRect(34, 22, 40, 27, 'R');

  // 3. NE Copper Quarry stone basin
  fillRect(26, 3, 38, 8, 'Q');
  fillRect(28, 9, 36, 9, 'Q');

  // 4. NW Sunbrook Hamlet weathered cobblestone plaza
  fillRect(4, 3, 18, 13, 'C');
  fillRect(5, 14, 17, 14, 'C');

  // 5. Country dirt trade roads linking Town <-> Quarry <-> Briar Hollow <-> Coastal Pier
  fillRect(19, 10, 26, 11, 'D'); // East Trade Road out of town across North Bridge
  fillRect(27, 9, 29, 17, 'D');  // Road branching N to Quarry & S to Briar Hollow
  fillRect(29, 17, 34, 18, 'D'); // Trail into Briar Hollow
  fillRect(34, 18, 36, 21, 'D'); // Shrine approach road
  fillRect(10, 14, 12, 22, 'D'); // South Pier Road from Town Fountain to Harbor
  fillRect(13, 21, 25, 22, 'D'); // South Meadow Trail across South Bridge into Briar Hollow

  // 6. Sunbrook Stream flowing south from cliff waterfall (x=21..22) into Valenhold Bay
  fillRect(21, 0, 22, 24, 'W');
  fillRect(22, 13, 23, 20, 'W'); // Gentle meander bend in mid-stream
  fillRect(20, 23, 23, 25, 'W'); // Stream mouth widening into coastal bay

  // 7. SW Coastal Golden Beach & Valenhold Bay
  fillRect(0, 22, 20, 25, 'S');
  fillRect(0, 25, 23, 31, 'W');
  fillRect(1, 24, 5, 25, 'W');   // Natural curved western bay shoreline
  fillRect(14, 24, 19, 25, 'S'); // Gentle sandy cove point
  fillRect(23, 26, 24, 31, 'S'); // Sand spit bordering Briar Hollow coast
  fillRect(24, 29, 27, 31, 'W'); // Southern tidepool bay edge

  // 8. Two Sturdy Wooden Bridges spanning Sunbrook Stream!
  fillRect(21, 10, 22, 11, 'H'); // North Trade Bridge (Town <-> Quarry/Woods)
  fillRect(20, 21, 23, 22, 'H'); // South Briar Crossing (Meadow <-> Briar Hollow)

  // 9. Oak Harbor Fishing Pier jutting cleanly into SW Valenhold Bay!
  fillRect(10, 24, 11, 27, 'K');

  return g;
}

export const MAP_GRID = buildMapGrid();

export function getAreaName(worldX, worldY) {
  const tx = worldX / TILE;
  const ty = worldY / TILE;
  if (tx < 21 && ty < 15.5) return 'Sunbrook Hamlet';
  if (tx >= 21 && ty < 14.5) return 'Copper Quarry & Timber Woods';
  if (tx >= 23.5 && ty >= 14.5) {
    if (tx >= 33 && ty >= 21) return 'Ancient Briar Shrine';
    return 'Briar Hollow';
  }
  if (ty >= 22) return 'Sunbrook Cove & Pier';
  return 'Sunbrook Meadows';
}

export function isWaterTile(tx, ty) {
  if (tx < 0 || ty < 0 || tx >= MAP_COLS || ty >= MAP_ROWS) return true;
  return MAP_GRID[ty][tx] === 'W';
}

export function isTileWalkable(tx, ty) {
  if (tx < 1 || ty < 2 || tx >= MAP_COLS - 1 || ty >= MAP_ROWS - 1) return false;
  const ch = MAP_GRID[ty][tx];
  return ch !== 'W' && ch !== 'M';
}

// =========================================================================
// HAND-PLACED BUILDINGS, INTERACTIVE STATIONS, LIGHTS & SCENIC PROPS
// =========================================================================
// anchor (x, y) is the world-space bottom-center base coordinate (for crisp Y-depth sorting!)
export const WORLD_PROPS = [
  // --- SUNBROOK HAMLET LANDMARKS ---
  {
    id: 'bldg_tavern', kind: 'tavern', x: 7.5 * TILE, y: 7.3 * TILE,
    label: 'The Golden Hearth Tavern', interactive: 'tavern', interactRadius: 120,
    solid: { x: 4.7 * TILE, y: 3.3 * TILE, w: 5.6 * TILE, h: 3.9 * TILE },
    chimney: { x: 9.8 * TILE, y: 3.1 * TILE },
    light: { x: 7.5 * TILE, y: 6.1 * TILE, r: 170 }
  },
  {
    id: 'bldg_shop', kind: 'shop', x: 15.3 * TILE, y: 7.3 * TILE,
    label: "Bramble's Outfitters & Shop", interactive: 'shop', interactRadius: 120,
    solid: { x: 13.0 * TILE, y: 3.6 * TILE, w: 4.6 * TILE, h: 3.6 * TILE },
    light: { x: 15.3 * TILE, y: 6.1 * TILE, r: 150 }
  },
  {
    id: 'station_cooking', kind: 'cooking_station', x: 6.2 * TILE, y: 12.9 * TILE,
    label: 'Stone Hearth Cooking Station', interactive: 'cooking', interactRadius: 112,
    solid: { x: 4.9 * TILE, y: 11.1 * TILE, w: 2.6 * TILE, h: 1.7 * TILE },
    hearthFire: { x: 6.2 * TILE, y: 12.2 * TILE },
    light: { x: 6.2 * TILE, y: 12.1 * TILE, r: 155 }
  },
  {
    id: 'station_forge', kind: 'forge', x: 16.4 * TILE, y: 12.9 * TILE,
    label: 'Sunbrook Smithy Forge', interactive: 'forge', interactRadius: 112,
    solid: { x: 15.1 * TILE, y: 11.2 * TILE, w: 2.6 * TILE, h: 1.6 * TILE },
    hearthFire: { x: 15.7 * TILE, y: 12.0 * TILE },
    light: { x: 15.8 * TILE, y: 12.0 * TILE, r: 145 }
  },
  {
    id: 'prop_fountain', kind: 'fountain', x: 11.5 * TILE, y: 11.0 * TILE,
    label: 'Sunbrook Fountain', interactive: 'fountain', interactRadius: 96,
    solid: { x: 10.65 * TILE, y: 9.75 * TILE, w: 1.7 * TILE, h: 1.2 * TILE },
    fountainWater: true
  },
  {
    id: 'prop_notice', kind: 'notice_board', x: 18.6 * TILE, y: 9.2 * TILE,
    label: 'Hamlet Bounty Board', interactive: 'bounty', interactRadius: 90,
    solid: { x: 18.05 * TILE, y: 8.5 * TILE, w: 1.1 * TILE, h: 0.65 * TILE }
  },

  // --- TOWN DETAILING: STREETLAMPS, FLOWER BEDS, BENCHES, CRATES ---
  { id: 'lamp_1', kind: 'streetlamp', x: 9.6 * TILE,  y: 8.5 * TILE,  solid: { x: 9.45 * TILE, y: 8.2 * TILE, w: 20, h: 18 }, light: { x: 9.7 * TILE, y: 7.5 * TILE, r: 135 } },
  { id: 'lamp_2', kind: 'streetlamp', x: 13.4 * TILE, y: 8.5 * TILE,  solid: { x: 13.25 * TILE, y: 8.2 * TILE, w: 20, h: 18 }, light: { x: 13.5 * TILE, y: 7.5 * TILE, r: 135 } },
  { id: 'lamp_3', kind: 'streetlamp', x: 9.6 * TILE,  y: 13.5 * TILE, solid: { x: 9.45 * TILE, y: 13.2 * TILE, w: 20, h: 18 }, light: { x: 9.7 * TILE, y: 12.5 * TILE, r: 135 } },
  { id: 'lamp_4', kind: 'streetlamp', x: 13.4 * TILE, y: 13.5 * TILE, solid: { x: 13.25 * TILE, y: 13.2 * TILE, w: 20, h: 18 }, light: { x: 13.5 * TILE, y: 12.5 * TILE, r: 135 } },
  { id: 'lamp_5', kind: 'streetlamp', x: 19.6 * TILE, y: 10.0 * TILE, solid: { x: 19.45 * TILE, y: 9.7 * TILE, w: 20, h: 18 }, light: { x: 19.7 * TILE, y: 9.0 * TILE, r: 125 } },
  { id: 'lamp_6', kind: 'streetlamp', x: 9.7 * TILE,  y: 23.6 * TILE, solid: { x: 9.55 * TILE, y: 23.3 * TILE, w: 20, h: 18 }, light: { x: 9.8 * TILE, y: 22.6 * TILE, r: 140 } },

  { id: 'bench_1', kind: 'bench', x: 9.3 * TILE,  y: 11.1 * TILE, solid: { x: 8.75 * TILE, y: 10.65 * TILE, w: 1.1 * TILE, h: 0.4 * TILE } },
  { id: 'bench_2', kind: 'bench', x: 13.7 * TILE, y: 11.1 * TILE, solid: { x: 13.15 * TILE, y: 10.65 * TILE, w: 1.1 * TILE, h: 0.4 * TILE } },
  { id: 'flw_1',   kind: 'flower_bed', x: 4.5 * TILE,  y: 9.5 * TILE, solid: { x: 4.0 * TILE, y: 9.05 * TILE, w: 1.0 * TILE, h: 0.45 * TILE } },
  { id: 'flw_2',   kind: 'flower_bed', x: 11.5 * TILE, y: 6.4 * TILE, solid: { x: 11.0 * TILE, y: 5.95 * TILE, w: 1.0 * TILE, h: 0.45 * TILE } },
  { id: 'crate_1', kind: 'crates', x: 18.2 * TILE, y: 7.4 * TILE, solid: { x: 17.75 * TILE, y: 6.85 * TILE, w: 0.9 * TILE, h: 0.55 * TILE } },
  { id: 'crate_2', kind: 'crates', x: 12.4 * TILE, y: 23.4 * TILE, solid: { x: 11.95 * TILE, y: 22.85 * TILE, w: 0.9 * TILE, h: 0.55 * TILE } },

  // --- CROSSROADS SIGNPOSTS ---
  { id: 'sign_1', kind: 'signpost', x: 13.1 * TILE, y: 15.8 * TILE, label: 'E: Briar Hollow • S: Sunbrook Pier', solid: { x: 12.9 * TILE, y: 15.45 * TILE, w: 22, h: 20 } },
  { id: 'sign_2', kind: 'signpost', x: 25.4 * TILE, y: 10.0 * TILE, label: 'N: Copper Quarry • S: Briar Hollow', solid: { x: 25.2 * TILE, y: 9.65 * TILE, w: 22, h: 20 } },

  // --- ANCIENT BRIAR RUIN SHRINE (SE BOSS GLADE) ---
  { id: 'ruin_arch', kind: 'ruin_arch', x: 37.3 * TILE, y: 22.4 * TILE, solid: { x: 36.1 * TILE, y: 21.4 * TILE, w: 0.55 * TILE, h: 0.9 * TILE } },
  { id: 'ruin_p1', kind: 'ruin_pillar', x: 34.6 * TILE, y: 24.4 * TILE, solid: { x: 34.25 * TILE, y: 23.85 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 'ruin_p2', kind: 'ruin_pillar', x: 40.0 * TILE, y: 24.4 * TILE, solid: { x: 39.65 * TILE, y: 23.85 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 'ruin_p3', kind: 'ruin_pillar', x: 34.6 * TILE, y: 27.6 * TILE, solid: { x: 34.25 * TILE, y: 27.05 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 'ruin_p4', kind: 'ruin_pillar', x: 40.0 * TILE, y: 27.6 * TILE, solid: { x: 39.65 * TILE, y: 27.05 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },

  // --- BOBBING VALENHOLD SAILBOAT MOORED BESIDE PIER ---
  { id: 'boat_1', kind: 'sailboat', x: 7.4 * TILE, y: 27.6 * TILE, bobbing: true },

  // --- SCENIC PERIMETER & STORYBOOK TREES (Framing town, meadows & woods naturally!) ---
  { id: 't_blos1', kind: 'tree_blossom', x: 2.8 * TILE,  y: 5.5 * TILE,  solid: { x: 2.45 * TILE, y: 4.95 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_blos2', kind: 'tree_blossom', x: 19.6 * TILE, y: 5.2 * TILE,  solid: { x: 19.25 * TILE, y: 4.65 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_blos3', kind: 'tree_blossom', x: 3.1 * TILE,  y: 13.8 * TILE, solid: { x: 2.75 * TILE, y: 13.25 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_oak1',  kind: 'tree_oak',     x: 2.4 * TILE,  y: 9.8 * TILE,  solid: { x: 2.05 * TILE, y: 9.25 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_oak2',  kind: 'tree_oak',     x: 3.2 * TILE,  y: 18.2 * TILE, solid: { x: 2.85 * TILE, y: 17.65 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_oak3',  kind: 'tree_oak',     x: 6.8 * TILE,  y: 19.4 * TILE, solid: { x: 6.45 * TILE, y: 18.85 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_bir1',  kind: 'tree_birch',   x: 19.4 * TILE, y: 16.0 * TILE, solid: { x: 19.05 * TILE, y: 15.45 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_pine1', kind: 'tree_pine',    x: 41.2 * TILE, y: 5.0 * TILE,  solid: { x: 40.85 * TILE, y: 4.45 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_pine2', kind: 'tree_pine',    x: 41.8 * TILE, y: 9.4 * TILE,  solid: { x: 41.45 * TILE, y: 8.85 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_pine3', kind: 'tree_pine',    x: 41.6 * TILE, y: 14.5 * TILE, solid: { x: 41.25 * TILE, y: 13.95 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_pine4', kind: 'tree_pine',    x: 42.0 * TILE, y: 20.0 * TILE, solid: { x: 41.65 * TILE, y: 19.45 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_pine5', kind: 'tree_pine',    x: 41.8 * TILE, y: 28.8 * TILE, solid: { x: 41.45 * TILE, y: 28.25 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_oak4',  kind: 'tree_oak',     x: 32.5 * TILE, y: 29.4 * TILE, solid: { x: 32.15 * TILE, y: 28.85 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } },
  { id: 't_pine6', kind: 'tree_pine',    x: 26.2 * TILE, y: 28.6 * TILE, solid: { x: 25.85 * TILE, y: 28.05 * TILE, w: 0.7 * TILE, h: 0.55 * TILE } }
];

// =========================================================================
// LIVING 64PX TOWN NPCs (Bespoke outfits built directly with character64.js!)
// =========================================================================
export const TOWN_NPCS = [
  {
    id: 'npc_maeve', name: 'Innkeeper Maeve', role: 'Tavern & Rest', action: 'tavern',
    x: 9.0 * TILE, y: 8.1 * TILE, dir: 'S',
    greeting: 'Welcome to The Golden Hearth! Pull up a chair — warm cider & a full rest are always on the house for Valenhold travelers.',
    appearance: {
      body: 'fem', skin: 'fair', hairStyle: 'bun', hairColor: 'chestnut', facialHair: 'none', eyeColor: 'amber',
      hat: 'none', eyewear: 'none', top: 'tavern_vest', bottom: 'pleated_skirt', cape: 'none', boots: 'leather_boots',
      weapon: 'unarmed', primaryDye: 'crimson', trimDye: 'gold', cloakDye: 'crimson'
    }
  },
  {
    id: 'npc_bramble', name: 'Merchant Bramble', role: 'Outfitters & Goods', action: 'shop',
    x: 14.3 * TILE, y: 8.1 * TILE, dir: 'S',
    greeting: 'Step right up! Fresh Valenhold cloaks, Sunforged steel, potions — and I buy every copper seam & wolf haunch you haul back!',
    appearance: {
      body: 'masc', skin: 'tan', hairStyle: 'crop', hairColor: 'silver', facialHair: 'mustache', eyeColor: 'emerald',
      hat: 'feathered_cap', eyewear: 'spectacles', top: 'noble_doublet', bottom: 'adventurer_trousers', cape: 'royal_cape', boots: 'riding_boots',
      weapon: 'unarmed', primaryDye: 'forest', trimDye: 'gold', cloakDye: 'sun_gold'
    }
  },
  {
    id: 'npc_pip', name: 'Chef Pip', role: 'Cooking Hearth', action: 'cooking',
    x: 8.1 * TILE, y: 12.9 * TILE, dir: 'S',
    greeting: 'Hear that cauldron bubble? Bring me brook trout, oak logs, sunleaf herbs, or wild venison and we’ll cook real adventuring fare!',
    appearance: {
      body: 'fem', skin: 'porcelain', hairStyle: 'braids', hairColor: 'gold', facialHair: 'none', eyeColor: 'sapphire',
      hat: 'bandana', eyewear: 'none', top: 'tavern_vest', bottom: 'pleated_skirt', cape: 'none', boots: 'leather_boots',
      weapon: 'unarmed', primaryDye: 'ivory', trimDye: 'bronze', cloakDye: 'crimson'
    }
  },
  {
    id: 'npc_mira', name: 'Mira the Stylist', role: '64px Wardrobe Studio', action: 'wardrobe',
    x: 4.7 * TILE, y: 8.1 * TILE, dir: 'SE',
    greeting: 'Want to test out every new 64px hairstyle, tunic, gown, hat, wing mantle, and dye combo? My mirror studio is right open!',
    appearance: {
      body: 'fem', skin: 'moonlit', hairStyle: 'long', hairColor: 'amethyst', facialHair: 'none', eyeColor: 'violet',
      hat: 'flower_crown', eyewear: 'none', top: 'festival_bodice', bottom: 'festival_gown', cape: 'none', boots: 'gilded_slippers',
      weapon: 'unarmed', primaryDye: 'rose', trimDye: 'gold', cloakDye: 'amethyst'
    }
  },
  {
    id: 'npc_gareth', name: 'Captain Gareth', role: 'Briar Watch Captain', action: 'bounty',
    x: 18.2 * TILE, y: 11.4 * TILE, dir: 'E',
    greeting: 'Cross the East Bridge for Copper Quarry & Timber Woods — or head southeast into Briar Hollow if you’re ready to challenge the Hollow Warden!',
    appearance: {
      body: 'masc', skin: 'olive', hairStyle: 'spiky', hairColor: 'raven', facialHair: 'beard', eyeColor: 'amber',
      hat: 'steel_helm', eyewear: 'none', top: 'vanguard_plate', bottom: 'plate_greaves', cape: 'royal_cape', boots: 'steel_sabatons',
      weapon: 'sword_shield', primaryDye: 'valen_blue', trimDye: 'gold', cloakDye: 'crimson'
    }
  }
];

// =========================================================================
// INITIAL RESOURCE NODES (Strictly on natural ground — ZERO floating in water!)
// =========================================================================
export function createInitialResources() {
  const specs = [
    // NE Copper Quarry Ore Veins
    { kind: 'copper_ore',   skill: 'mine',   itemId: 'copper_ore',   label: 'Copper Vein',      xp: 22, duration: 1.5, x: 27.6, y: 4.5 },
    { kind: 'copper_ore',   skill: 'mine',   itemId: 'copper_ore',   label: 'Copper Vein',      xp: 22, duration: 1.5, x: 30.2, y: 5.4 },
    { kind: 'copper_ore',   skill: 'mine',   itemId: 'copper_ore',   label: 'Copper Vein',      xp: 22, duration: 1.5, x: 28.4, y: 7.4 },
    { kind: 'copper_ore',   skill: 'mine',   itemId: 'copper_ore',   label: 'Copper Vein',      xp: 22, duration: 1.5, x: 33.4, y: 7.8 },
    { kind: 'iron_ore',     skill: 'mine',   itemId: 'iron_ore',     label: 'Iron Ore Seam',    xp: 34, duration: 1.9, x: 33.8, y: 4.5 },
    { kind: 'iron_ore',     skill: 'mine',   itemId: 'iron_ore',     label: 'Iron Ore Seam',    xp: 34, duration: 1.9, x: 36.8, y: 5.6 },
    { kind: 'iron_ore',     skill: 'mine',   itemId: 'iron_ore',     label: 'Iron Ore Seam',    xp: 34, duration: 1.9, x: 36.5, y: 7.8 },

    // NE Timber Clearing (Harvestable Oak & Birch trees -> chop to ringed stump!)
    { kind: 'timber_oak',   skill: 'chop',   itemId: 'oak_log',      label: 'Heartwood Oak',    xp: 20, duration: 1.6, x: 31.4, y: 11.2 },
    { kind: 'timber_birch', skill: 'chop',   itemId: 'oak_log',      label: 'Silver Birch',     xp: 20, duration: 1.6, x: 34.8, y: 10.6 },
    { kind: 'timber_oak',   skill: 'chop',   itemId: 'oak_log',      label: 'Heartwood Oak',    xp: 20, duration: 1.6, x: 38.2, y: 11.4 },
    { kind: 'timber_birch', skill: 'chop',   itemId: 'oak_log',      label: 'Silver Birch',     xp: 20, duration: 1.6, x: 32.5, y: 13.8 },
    { kind: 'timber_oak',   skill: 'chop',   itemId: 'oak_log',      label: 'Heartwood Oak',    xp: 20, duration: 1.6, x: 37.0, y: 13.9 },

    // Sunlit Meadow & Streamside Sunleaf Herb Patches
    { kind: 'sunleaf_herb', skill: 'forage', itemId: 'sunleaf_herb', label: 'Sunleaf Patch',    xp: 18, duration: 1.2, x: 25.4, y: 12.8 },
    { kind: 'sunleaf_herb', skill: 'forage', itemId: 'sunleaf_herb', label: 'Sunleaf Patch',    xp: 18, duration: 1.2, x: 29.8, y: 14.5 },
    { kind: 'sunleaf_herb', skill: 'forage', itemId: 'sunleaf_herb', label: 'Sunleaf Patch',    xp: 18, duration: 1.2, x: 7.6,  y: 16.4 },
    { kind: 'sunleaf_herb', skill: 'forage', itemId: 'sunleaf_herb', label: 'Sunleaf Patch',    xp: 18, duration: 1.2, x: 14.8, y: 17.5 },

    // Sparkling Fishing Shoals (Strictly IN water, with dry standPoint right on bank or pier!)
    { kind: 'fishing_shoal', skill: 'fish', itemId: 'raw_trout', label: 'Brook Trout Shoal', xp: 24, duration: 1.8, x: 22.3, y: 6.6,  standX: 23.6, standY: 6.6 },
    { kind: 'fishing_shoal', skill: 'fish', itemId: 'raw_trout', label: 'Brook Trout Shoal', xp: 24, duration: 1.8, x: 23.2, y: 14.2, standX: 24.5, standY: 14.2 },
    { kind: 'fishing_shoal', skill: 'fish', itemId: 'raw_trout', label: 'Harbor Trout Shoal',xp: 24, duration: 1.8, x: 12.6, y: 26.6, standX: 11.4, standY: 26.6 },
    { kind: 'fishing_shoal', skill: 'fish', itemId: 'raw_trout', label: 'Harbor Trout Shoal',xp: 24, duration: 1.8, x: 12.5, y: 27.5, standX: 11.4, standY: 27.4 }
  ];

  return specs.map((s, idx) => ({
    id: `res_${idx}`,
    ...s,
    x: s.x * TILE,
    y: s.y * TILE,
    standX: s.standX ? s.standX * TILE : null,
    standY: s.standY ? s.standY * TILE : null,
    depleted: false,
    respawnTimer: 0
  }));
}

// =========================================================================
// INITIAL 64PX MONSTER SPAWNS (SE Briar Hollow + SW Starter Meadow Fringe)
// =========================================================================
export function createInitialMonsters() {
  const templates = {
    slime:  { name: 'Emerald Meadow Slime', level: 2, maxHp: 68,  atk: 8,  xp: 26, gold: [7, 14],  speed: 78,  aggroR: 210, atkRange: 54, telegraphR: 54, dropId: 'slime_gel',    dropRarity: 'common' },
    wolf:   { name: 'Briar Timber Wolf',    level: 4, maxHp: 115, atk: 14, xp: 46, gold: [14, 24], speed: 126, aggroR: 250, atkRange: 60, telegraphR: 62, dropId: 'wolf_venison', dropRarity: 'uncommon' },
    boar:   { name: 'Mossback Tusk Boar',   level: 5, maxHp: 145, atk: 17, xp: 58, gold: [18, 30], speed: 108, aggroR: 240, atkRange: 64, telegraphR: 74, dropId: 'wolf_venison', dropRarity: 'uncommon' },
    warden: { name: 'Hollow Briar Warden',  level: 8, maxHp: 420, atk: 24, xp: 185, gold: [65, 95], speed: 92, aggroR: 290, atkRange: 84, telegraphR: 108, dropId: 'briar_heart', dropRarity: 'epic', isBoss: true }
  };

  const spawns = [
    // Quick starter Meadow Slimes just SE of town crossroads
    { kind: 'slime',  x: 16.5, y: 18.2 },
    { kind: 'slime',  x: 18.6, y: 19.6 },
    // Briar Hollow Outskirts Slimes
    { kind: 'slime',  x: 26.8, y: 16.8 },
    { kind: 'slime',  x: 30.2, y: 17.6 },
    { kind: 'slime',  x: 26.4, y: 20.6 },
    // Briar Timber Wolves prowling mid-hollow (cleanly spaced west of the Shrine)
    { kind: 'wolf',   x: 29.2, y: 21.6 },
    { kind: 'wolf',   x: 31.6, y: 19.2 },
    { kind: 'wolf',   x: 28.4, y: 24.8 },
    // Mossback Tusk Boars in southern brambles
    { kind: 'boar',   x: 27.4, y: 26.8 },
    { kind: 'boar',   x: 31.6, y: 27.0 },
    // Ancient Ruin Shrine Mini-Boss (framed cleanly in open shrine center below archway!)
    { kind: 'warden', x: 37.3, y: 25.9 }
  ];

  return spawns.map((sp, idx) => {
    const t = templates[sp.kind];
    return {
      id: `mon_${idx}`,
      kind: sp.kind,
      ...t,
      hp: t.maxHp,
      x: sp.x * TILE,
      y: sp.y * TILE,
      homeX: sp.x * TILE,
      homeY: sp.y * TILE,
      vx: 0,
      vy: 0,
      state: 'idle', // idle | chase | telegraph | dead
      wanderTimer: 1 + (idx % 3),
      wanderAngle: idx * 1.3,
      atkCooldown: 0.6,
      telegraphTimer: 0,
      telegraphDuration: t.isBoss ? 1.15 : 0.78,
      telegraphX: sp.x * TILE,
      telegraphY: sp.y * TILE,
      attackAnimTimer: 0,
      hitFlash: 0,
      respawnTimer: 0,
      seed: idx * 1.73,
      facingFlip: 1
    };
  });
}

// Fast circle-vs-world collision check (tiles + solid building/prop footprints)
export function isPositionBlocked(x, y, radius = 16) {
  const sampleOffsets = [
    [-radius, -radius * 0.5],
    [radius, -radius * 0.5],
    [-radius, radius * 0.5],
    [radius, radius * 0.5]
  ];
  for (const [ox, oy] of sampleOffsets) {
    const tx = Math.floor((x + ox) / TILE);
    const ty = Math.floor((y + oy) / TILE);
    if (!isTileWalkable(tx, ty)) return true;
  }
  for (const prop of WORLD_PROPS) {
    const s = prop.solid;
    if (!s) continue;
    if (x + radius > s.x && x - radius < s.x + s.w && y + radius * 0.5 > s.y && y - radius * 0.5 < s.y + s.h) {
      return true;
    }
  }
  return false;
}
