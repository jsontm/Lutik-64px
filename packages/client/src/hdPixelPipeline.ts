/**
 * Lutik HD Pixel-Art Remaster Pipeline (Test Server 3)
 *
 * Preserves 100% of Server 1's real Lutik art, palettes, silhouettes, smooth 8-frame walk cycle,
 * 60+ combat/skilling poses, 360-degree weapon aiming, NPCs, buildings, monsters, and terrain—
 * while upgrading every pixel cleanly to 2x high-resolution pixel art:
 *   1. Color-aware EPX / Scale2x diagonal contour smoothing (zero blur, crisp curves)
 *   2. Internal 2px ink-line thinning (keeps internal sword/armor/shingle lines razor-sharp 1-HD-px!)
 *   3. Subtle top-left sunlit bevels, bottom-right ambient occlusion & material seam depth
 *   4. Crisp single-HD-pixel exterior outline (half the thickness of retro outlines)
 *   5. Seamless wrap-around 64x64 tile upscaling with delicate material micro-detail
 */

import { applyPixelOutline, hash2d, makeCanvas } from './pixelArt';

function parseHexRgba(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [28, 20, 15];
  return [
    parseInt(clean.slice(0, 2), 16) || 0,
    parseInt(clean.slice(2, 4), 16) || 0,
    parseInt(clean.slice(4, 6), 16) || 0
  ];
}

function colorDistSq(
  r1: number,
  g1: number,
  b1: number,
  a1: number,
  r2: number,
  g2: number,
  b2: number,
  a2: number
): number {
  const da = a1 - a2;
  if (Math.abs(da) > 90) return 999999;
  const dr = r1 - r2;
  const dg = g1 - g2;
  const db = b1 - b2;
  return dr * dr + dg * dg + db * db;
}

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : v | 0;
}

function luminance(r: number, g: number, b: number): number {
  return (r * 77 + g * 150 + b * 29) >> 8;
}

/**
 * Core 2x pixel-art contour smoother (color-aware EPX / Scale2x).
 * When `wrap` is true, samples seamlessly across tile edges so 64x64 tiles tile with zero seams.
 */
export function scale2xSmooth(src: HTMLCanvasElement, wrap = false): HTMLCanvasElement {
  const sw = src.width;
  const sh = src.height;
  const dw = sw * 2;
  const dh = sh * 2;
  const sctx = src.getContext('2d')!;
  const sdata = sctx.getImageData(0, 0, sw, sh).data;

  const out = makeCanvas(dw, dh);
  const dctx = out.getContext('2d')!;
  const dimg = dctx.createImageData(dw, dh);
  const ddata = dimg.data;

  const getIdx = (x: number, y: number): number => {
    let sx = x;
    let sy = y;
    if (wrap) {
      sx = ((x % sw) + sw) % sw;
      sy = ((y % sh) + sh) % sh;
    } else {
      if (sx < 0) sx = 0;
      else if (sx >= sw) sx = sw - 1;
      if (sy < 0) sy = 0;
      else if (sy >= sh) sy = sh - 1;
    }
    return (sy * sw + sx) * 4;
  };

  const similar = (i1: number, i2: number): boolean => {
    const a1 = sdata[i1 + 3];
    const a2 = sdata[i2 + 3];
    if (a1 <= 20 && a2 <= 20) return true;
    if (a1 <= 20 || a2 <= 20) return false;
    return (
      colorDistSq(
        sdata[i1],
        sdata[i1 + 1],
        sdata[i1 + 2],
        a1,
        sdata[i2],
        sdata[i2 + 1],
        sdata[i2 + 2],
        a2
      ) <= 320
    );
  };

  const writePx = (dx: number, dy: number, srcIdx: number): void => {
    const di = (dy * dw + dx) * 4;
    ddata[di] = sdata[srcIdx];
    ddata[di + 1] = sdata[srcIdx + 1];
    ddata[di + 2] = sdata[srcIdx + 2];
    ddata[di + 3] = sdata[srcIdx + 3];
  };

  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const c = (y * sw + x) * 4;
      const up = getIdx(x, y - 1);
      const dn = getIdx(x, y + 1);
      const lf = getIdx(x - 1, y);
      const rt = getIdx(x + 1, y);

      const upDnDiff = !similar(up, dn);
      const lfRtDiff = !similar(lf, rt);
      const smoothOk = upDnDiff && lfRtDiff;

      // Protect tiny 1px accents AND crisp 2x2 character/NPC eyes (dark pupils touching white catchlights!)
      const cOpaque = sdata[c + 3] > 20;
      const cLum = cOpaque ? luminance(sdata[c], sdata[c + 1], sdata[c + 2]) : 0;
      const isTinyAccent =
        cOpaque &&
        (cLum > 240 || cLum < 26) &&
        !similar(c, up) &&
        !similar(c, dn) &&
        !similar(c, lf) &&
        !similar(c, rt);
      let nearEyeCatchlight = false;
      if (cOpaque && (cLum > 240 || cLum < 45)) {
        for (let oy = -1; oy <= 1 && !nearEyeCatchlight; oy++) {
          for (let ox = -1; ox <= 1; ox++) {
            const ni = getIdx(x + ox, y + oy);
            if (sdata[ni + 3] > 20 && luminance(sdata[ni], sdata[ni + 1], sdata[ni + 2]) > 244) {
              // White catchlight pixel inside an eye: protect both the catchlight and its surrounding 2x2 pupil!
              const oppDark =
                cLum < 45 ||
                luminance(sdata[up], sdata[up + 1], sdata[up + 2]) < 45 ||
                luminance(sdata[dn], sdata[dn + 1], sdata[dn + 2]) < 45 ||
                luminance(sdata[lf], sdata[lf + 1], sdata[lf + 2]) < 45 ||
                luminance(sdata[rt], sdata[rt + 1], sdata[rt + 2]) < 45;
              if (oppDark) {
                nearEyeCatchlight = true;
                break;
              }
            }
          }
        }
      }

      let p0 = c;
      let p1 = c;
      let p2 = c;
      let p3 = c;

      if (smoothOk && !isTinyAccent && !nearEyeCatchlight) {
        if (similar(up, lf)) p0 = up;
        if (similar(up, rt)) p1 = up;
        if (similar(dn, lf)) p2 = dn;
        if (similar(dn, rt)) p3 = dn;
      }

      const dx = x * 2;
      const dy = y * 2;
      writePx(dx, dy, p0);
      writePx(dx + 1, dy, p1);
      writePx(dx, dy + 1, p2);
      writePx(dx + 1, dy + 1, p3);
    }
  }

  dctx.putImageData(dimg, 0, 0);
  return out;
}

/**
 * Thins 2x-doubled dark internal ink strokes (e.g. 2px thick dark outlines inside a sprite or building)
 * down to crisp 1-HD-pixel lines on the bottom-right shadow side while letting the adjacent
 * sunlit material color fill the top-left pixel. Keeps eyes/pupils and intentional dark armor intact.
 */
function thinDoubledInkLines(
  data: Uint8ClampedArray,
  w: number,
  h: number,
  inkHex: string
): void {
  const [ir, ig, ib] = parseHexRgba(inkHex);
  const isInk = (x: number, y: number): boolean => {
    if (x < 0 || y < 0 || x >= w || y >= h) return false;
    const i = (y * w + x) * 4;
    if (data[i + 3] <= 20) return false;
    const dr = data[i] - ir;
    const dg = data[i + 1] - ig;
    const db = data[i + 2] - ib;
    // Tight tolerance so cool eye pupils (#18141c) are NEVER confused with warm espresso outline (#1c140f)!
    return dr * dr + dg * dg + db * db <= 110;
  };
  const isNonInkOpaque = (x: number, y: number): boolean => {
    if (x < 0 || y < 0 || x >= w || y >= h) return false;
    const i = (y * w + x) * 4;
    return data[i + 3] > 20 && !isInk(x, y);
  };

  // Snapshot read-only copy so edits don't cascade across neighboring pixels
  const orig = new Uint8ClampedArray(data);
  const origIsInk = (x: number, y: number): boolean => {
    if (x < 0 || y < 0 || x >= w || y >= h) return false;
    const i = (y * w + x) * 4;
    if (orig[i + 3] <= 20) return false;
    const dr = orig[i] - ir;
    const dg = orig[i + 1] - ig;
    const db = orig[i + 2] - ib;
    return dr * dr + dg * dg + db * db <= 110;
  };
  const origIsTransparent = (x: number, y: number): boolean => {
    if (x < 0 || y < 0 || x >= w || y >= h) return true;
    return orig[(y * w + x) * 4 + 3] <= 20;
  };
  const nearCatchlight = (x: number, y: number): boolean => {
    for (let oy = -2; oy <= 2; oy++) {
      for (let ox = -2; ox <= 2; ox++) {
        const nx = x + ox;
        const ny = y + oy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const ni = (ny * w + nx) * 4;
        if (orig[ni + 3] > 20 && luminance(orig[ni], orig[ni + 1], orig[ni + 2]) > 245) {
          return true;
        }
      }
    }
    return false;
  };

  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      if (!origIsInk(x, y)) continue;
      // Never erode dark pixels belonging to an eye/pupil cluster next to a white catchlight!
      if (nearCatchlight(x, y)) continue;
      // Only thin pixels that are part of a 2px-thick ink stroke (ink neighbor to right or below)
      // AND border a lighter material on the top or left (so 1px shadow side remains!)
      const inkRight = origIsInk(x + 1, y);
      const inkDown = origIsInk(x, y + 1);
      if (!inkRight && !inkDown) continue;

      // Never erode an exterior pixel directly touching transparency (preserve crisp outer silhouette!)
      if (
        origIsTransparent(x - 1, y) ||
        origIsTransparent(x + 1, y) ||
        origIsTransparent(x, y - 1) ||
        origIsTransparent(x, y + 1)
      ) {
        continue;
      }

      // Check for bright material on the sunlit top/left side to replace this doubled half of the stroke
      let donorIdx = -1;
      if (inkDown && !origIsInk(x, y - 1) && isNonInkOpaque(x, y - 1)) {
        donorIdx = ((y - 1) * w + x) * 4;
      } else if (inkRight && !origIsInk(x - 1, y) && isNonInkOpaque(x - 1, y)) {
        donorIdx = (y * w + (x - 1)) * 4;
      }
      if (donorIdx >= 0) {
        const di = (y * w + x) * 4;
        // Tint donor slightly darker (0.76x) so the material seam stays razor-crisp without heavy 2px black bands!
        data[di] = clampByte(orig[donorIdx] * 0.76);
        data[di + 1] = clampByte(orig[donorIdx + 1] * 0.76);
        data[di + 2] = clampByte(orig[donorIdx + 2] * 0.76);
        data[di + 3] = orig[donorIdx + 3];
      }
    }
  }
}

/**
 * Adds subtle 1-HD-pixel sculptural top-left sunlit highlights, bottom-right ambient occlusion,
 * and gentle material-seam depth to a 2x un-outlined sprite without mutating palette identity.
 */
function applySculptedPixelRelief(
  data: Uint8ClampedArray,
  w: number,
  h: number,
  strength = 1.0
): void {
  const orig = new Uint8ClampedArray(data);

  const alphaAt = (x: number, y: number): number => {
    if (x < 0 || y < 0 || x >= w || y >= h) return 0;
    return orig[(y * w + x) * 4 + 3];
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const a = orig[i + 3];
      if (a <= 20) continue;

      const r = orig[i];
      const g = orig[i + 1];
      const b = orig[i + 2];
      const lum = luminance(r, g, b);
      // Leave dark ink outlines, eye pupils, and bright specular catchlights untouched!
      if (lum < 38 || lum > 244) continue;

      const aUp = alphaAt(x, y - 1);
      const aDn = alphaAt(x, y + 1);
      const aLf = alphaAt(x - 1, y);
      const aRt = alphaAt(x + 1, y);

      let delta = 0;
      let warmShift = 0;

      // 1. Sunlit top-left silhouette rim catchlight (1 HD px)
      if (aUp <= 20 && aDn > 20) {
        delta += 14 * strength;
        warmShift += 4 * strength;
      } else if (aLf <= 20 && aRt > 20) {
        delta += 9 * strength;
        warmShift += 2 * strength;
      }

      // 2. Bottom-right silhouette ambient-occlusion grounding shade (1 HD px)
      if (aDn <= 20 && aUp > 20) {
        delta -= 15 * strength;
      } else if (aRt <= 20 && aLf > 20) {
        delta -= 9 * strength;
      }

      // 3. Internal material-seam depth (e.g., hair over forehead, trim over armor, belt over tunic)
      if (delta === 0 && aUp > 20 && aDn > 20) {
        const ui = ((y - 1) * w + x) * 4;
        const di = ((y + 1) * w + x) * 4;
        const distUp = colorDistSq(r, g, b, a, orig[ui], orig[ui + 1], orig[ui + 2], aUp);
        const distDn = colorDistSq(r, g, b, a, orig[di], orig[di + 1], orig[di + 2], aDn);
        const lumUp = luminance(orig[ui], orig[ui + 1], orig[ui + 2]);
        const lumDn = luminance(orig[di], orig[di + 1], orig[di + 2]);

        if (distUp > 1800 && distDn <= 320 && lumUp > 46) {
          // Subtle cast shadow right beneath an upper overlapping material
          delta -= 8 * strength;
        } else if (distDn > 1800 && distUp <= 320 && lumDn < lum - 15) {
          // Subtle crisp lip highlight just above a darker seam
          delta += 7 * strength;
          warmShift += 2 * strength;
        }
      }

      if (delta !== 0) {
        data[i] = clampByte(r + delta + warmShift);
        data[i + 1] = clampByte(g + delta + Math.round(warmShift * 0.6));
        data[i + 2] = clampByte(b + delta - Math.round(warmShift * 0.4));
      }
    }
  }
}

/**
 * Full 2x HD remaster for an UN-OUTLINED Server 1 sprite (Heroes, NPCs, Monsters, Trees, Pets, Mounts):
 *   Scale2x contour smoothing -> thin doubled internal ink lines -> sculpted pixel relief -> fine 1-HD-px outline.
 */
export function upgradeSpriteHD(
  rawCanvas: HTMLCanvasElement,
  outlineColor = '#1c140f',
  skipBottomRow = false,
  reliefStrength = 0.85
): HTMLCanvasElement {
  const hd = scale2xSmooth(rawCanvas, false);
  const ctx = hd.getContext('2d')!;
  const img = ctx.getImageData(0, 0, hd.width, hd.height);
  thinDoubledInkLines(img.data, hd.width, hd.height, outlineColor);
  if (reliefStrength > 0) {
    applySculptedPixelRelief(img.data, hd.width, hd.height, reliefStrength);
  }
  ctx.putImageData(img, 0, 0);
  return applyPixelOutline(hd, outlineColor, skipBottomRow);
}

/**
 * 2x HD remaster for an ALREADY-OUTLINED Server 1 sprite (Buildings, World Props, Objects, Directional Monsters):
 *   Strips outer 1px outline (if matching dark ink) OR smooths + thins doubled ink strokes cleanly,
 *   applies sculpted micro-bevels, and keeps crisp 1-HD-px exterior edges with ZERO blur!
 */
export function upgradeOutlinedSpriteHD(
  outlinedCanvas: HTMLCanvasElement,
  inkColor = '#1c140f',
  reliefStrength = 0.72
): HTMLCanvasElement {
  const w = outlinedCanvas.width;
  const h = outlinedCanvas.height;
  const sctx = outlinedCanvas.getContext('2d')!;
  const simg = sctx.getImageData(0, 0, w, h);
  const sdata = simg.data;

  // Strip ONLY the outermost 1px dark exterior border (touching transparency) before Scale2x,
  // then re-apply a razor-sharp 1-HD-pixel exterior outline at 2x resolution!
  // That turns chunky 2x borders on buildings/props/monsters into ultra-crisp 1-HD-px ink lines!
  const stripped = makeCanvas(w, h);
  const stCtx = stripped.getContext('2d')!;
  const stImg = stCtx.createImageData(w, h);
  const stData = stImg.data;
  stData.set(sdata);

  const isTransparent = (x: number, y: number): boolean => {
    if (x < 0 || y < 0 || x >= w || y >= h) return true;
    return sdata[(y * w + x) * 4 + 3] <= 20;
  };

  let strippedAny = false;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (sdata[i + 3] <= 20) continue;
      const lum = luminance(sdata[i], sdata[i + 1], sdata[i + 2]);
      if (lum > 46) continue;
      // Touching exterior transparency AND bordering at least one lighter interior pixel
      if (
        isTransparent(x - 1, y) ||
        isTransparent(x + 1, y) ||
        isTransparent(x, y - 1) ||
        isTransparent(x, y + 1)
      ) {
        let hasInterior = false;
        for (const [nx, ny] of [
          [x - 1, y],
          [x + 1, y],
          [x, y - 1],
          [x, y + 1]
        ]) {
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const ni = (ny * w + nx) * 4;
          if (sdata[ni + 3] > 20 && luminance(sdata[ni], sdata[ni + 1], sdata[ni + 2]) > 46) {
            hasInterior = true;
            break;
          }
        }
        if (hasInterior) {
          stData[i + 3] = 0;
          strippedAny = true;
        }
      }
    }
  }
  stCtx.putImageData(stImg, 0, 0);

  const hd = scale2xSmooth(strippedAny ? stripped : outlinedCanvas, false);
  const hctx = hd.getContext('2d')!;
  const himg = hctx.getImageData(0, 0, hd.width, hd.height);
  thinDoubledInkLines(himg.data, hd.width, hd.height, inkColor);
  if (reliefStrength > 0) {
    applySculptedPixelRelief(himg.data, hd.width, hd.height, reliefStrength);
  }
  hctx.putImageData(himg, 0, 0);

  return strippedAny ? applyPixelOutline(hd, inkColor) : hd;
}

export type TileDetailKind = 'grass' | 'stone' | 'path' | 'water' | 'fountain' | 'edge' | 'generic';

/**
 * Seamless wrap-around 32x32 -> 64x64 tile HD remaster for Server 1's real tiles.ts!
 * Preserves 100% of Server 1's exact color harmony and swells while adding crisp 64px material grain.
 */
export function upgradeTileTo64HD(
  src: HTMLCanvasElement,
  kind: TileDetailKind = 'generic',
  seed = 0
): HTMLCanvasElement {
  const wrap = kind !== 'edge' && kind !== 'fountain';
  const hd = scale2xSmooth(src, wrap);
  const w = hd.width;
  const h = hd.height;
  const ctx = hd.getContext('2d')!;
  const img = ctx.getImageData(0, 0, w, h);
  const data = img.data;
  const orig = new Uint8ClampedArray(data);

  if (kind === 'stone') {
    // Crisp 1-HD-px limestone bevels along mortar seams + subtle mineral micro-grain!
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (orig[i + 3] <= 20) continue;
        const r = orig[i];
        const g = orig[i + 1];
        const b = orig[i + 2];
        const lum = luminance(r, g, b);
        const ui = (((y - 1 + h) % h) * w + x) * 4;
        const di = (((y + 1) % h) * w + x) * 4;
        const lumUp = luminance(orig[ui], orig[ui + 1], orig[ui + 2]);
        const lumDn = luminance(orig[di], orig[di + 1], orig[di + 2]);

        let delta = 0;
        if (lum - lumUp > 16) {
          delta += 10; // sunlit top stone bevel right below mortar line
        } else if (lum - lumDn > 16) {
          delta -= 8; // soft shade right above mortar line
        } else {
          const n = hash2d(x, y, 701 + seed) % 19;
          if (n === 0) delta += 5;
          else if (n === 1) delta -= 5;
        }
        if (delta !== 0) {
          data[i] = clampByte(r + delta);
          data[i + 1] = clampByte(g + delta);
          data[i + 2] = clampByte(b + delta);
        }
      }
    }
  } else if (kind === 'grass') {
    // Ultra-delicate 1-HD-px meadow grass blade highlights & soft earth depth (preserves Server 1 calm swells!)
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (orig[i + 3] <= 20) continue;
        const hVal = hash2d(x, y, 503 + seed) % 37;
        if (hVal === 0) {
          // Tiny sunlit grass tip
          data[i] = clampByte(orig[i] + 10);
          data[i + 1] = clampByte(orig[i + 1] + 13);
          data[i + 2] = clampByte(orig[i + 2] + 4);
        } else if (hVal === 1) {
          // Tiny root shade right beneath a blade
          data[i] = clampByte(orig[i] - 8);
          data[i + 1] = clampByte(orig[i + 1] - 9);
          data[i + 2] = clampByte(orig[i + 2] - 4);
        }
      }
    }
  } else if (kind === 'path') {
    // Crisp 64px packed-earth pebble micro-highlights & grit
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (orig[i + 3] <= 20) continue;
        const hVal = hash2d(x, y, 613 + seed) % 29;
        if (hVal === 0) {
          data[i] = clampByte(orig[i] + 11);
          data[i + 1] = clampByte(orig[i + 1] + 9);
          data[i + 2] = clampByte(orig[i + 2] + 6);
        } else if (hVal === 1) {
          data[i] = clampByte(orig[i] - 10);
          data[i + 1] = clampByte(orig[i + 1] - 9);
          data[i + 2] = clampByte(orig[i + 2] - 7);
        }
      }
    }
  } else if (kind === 'water') {
    // Crisp 1-HD-px water shimmer along sunlit ripples
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const lum = luminance(orig[i], orig[i + 1], orig[i + 2]);
        if (lum > 155 && (x + y + seed) % 7 === 0) {
          data[i] = clampByte(orig[i] + 14);
          data[i + 1] = clampByte(orig[i + 1] + 16);
          data[i + 2] = clampByte(orig[i + 2] + 14);
        }
      }
    }
  } else if (kind === 'edge') {
    // Gentle 1-HD-px edge bevel so turf overhanging stone/dirt/water pops sharply!
    applySculptedPixelRelief(data, w, h, 0.55);
  } else if (kind === 'fountain') {
    thinDoubledInkLines(data, w, h, '#1c140f');
    applySculptedPixelRelief(data, w, h, 0.65);
  }

  ctx.putImageData(img, 0, 0);
  return hd;
}
