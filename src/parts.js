// parts.js — Part library + painters + saved-skin storage.
// Each part has a `style` key that picks one of the per-category painters
// below, plus a primary `color` (and optional `accent`). Painters draw into
// the right UV regions of the 64x64 canvas.

import { UV, fillAllFaces, fillRegion } from './skinUV.js';
import GENERATED from './generated/library.json';

// Paint z-order: earlier = painted first (underneath).
export const CATEGORIES = ['skinTone', 'pants', 'shirt', 'eyes', 'hair'];

// Display order in the UI — top-down by body part.
export const UI_ORDER = ['skinTone', 'hair', 'eyes', 'shirt', 'pants'];

export const CATEGORY_LABELS = {
  skinTone: 'SKIN',
  hair: 'HAIR',
  eyes: 'EYES',
  shirt: 'SHIRT',
  pants: 'PANTS',
};

export const NONE_PART = { id: '__none__', name: '— None —', style: 'none', color: null };

export const STARTER_PARTS = {
  skinTone: [
    { id: 'tone-pale',  name: 'Pale',   style: 'plain', color: '#f0d2b0' },
    { id: 'tone-tan',   name: 'Tan',    style: 'plain', color: '#d4a574' },
    { id: 'tone-olive', name: 'Olive',  style: 'plain', color: '#b8895a' },
    { id: 'tone-brown', name: 'Brown',  style: 'plain', color: '#8b5a2b' },
    { id: 'tone-dark',  name: 'Dark',   style: 'plain', color: '#4a2c1a' },
  ],
  hair: [
    NONE_PART,
    { id: 'hair-short-brown',  name: 'Short Brown',  style: 'short',     color: '#3a1f0a' },
    { id: 'hair-short-black',  name: 'Short Black',  style: 'short',     color: '#1a1a1a' },
    { id: 'hair-bowl-auburn',  name: 'Bowl Cut',     style: 'bowl',      color: '#5a2a1a' },
    { id: 'hair-long-blond',   name: 'Long Blonde',  style: 'long',      color: '#e8c878' },
    { id: 'hair-long-pink',    name: 'Long Pink',    style: 'long',      color: '#e8649a' },
    { id: 'hair-mohawk-blue',  name: 'Mohawk',       style: 'mohawk',    color: '#4d96ff' },
    { id: 'hair-side-black',   name: 'Side-swept',   style: 'sideswept', color: '#1a1a1a' },
  ],
  eyes: [
    { id: 'eyes-round-blue',  name: 'Round Blue',  style: 'round',  color: '#4d96ff' },
    { id: 'eyes-round-green', name: 'Round Green', style: 'round',  color: '#6BCB77' },
    { id: 'eyes-round-brown', name: 'Round Brown', style: 'round',  color: '#5a3a1a' },
    { id: 'eyes-round-black', name: 'Round Black', style: 'round',  color: '#1a1a1a' },
    { id: 'eyes-wide-pink',   name: 'Wide Pink',   style: 'wide',   color: '#e8649a' },
    { id: 'eyes-wide-cyan',   name: 'Wide Cyan',   style: 'wide',   color: '#4ad6e0' },
    { id: 'eyes-sleepy',      name: 'Sleepy',      style: 'sleepy', color: '#1a1a1a' },
  ],
  shirt: [
    { id: 'shirt-tee-blue',    name: 'Tee Blue',    style: 'plain',   color: '#4d96ff' },
    { id: 'shirt-tee-pink',    name: 'Tee Pink',    style: 'plain',   color: '#e8649a' },
    { id: 'shirt-tee-black',   name: 'Tee Black',   style: 'plain',   color: '#1a1a1a' },
    { id: 'shirt-tee-white',   name: 'Tee White',   style: 'plain',   color: '#fafafa' },
    { id: 'shirt-stripe-red',  name: 'Stripes Red', style: 'stripes', color: '#ff6b6b', accent: '#fafafa' },
    { id: 'shirt-stripe-blue', name: 'Stripes Blue', style: 'stripes', color: '#4d96ff', accent: '#fafafa' },
    { id: 'shirt-tank-yellow', name: 'Tank Yellow', style: 'tank',    color: '#ffd93d' },
    { id: 'shirt-tank-black',  name: 'Tank Black',  style: 'tank',    color: '#2a2a2a' },
  ],
  pants: [
    { id: 'pants-navy',    name: 'Navy',       style: 'plain',   color: '#2a3858' },
    { id: 'pants-brown',   name: 'Brown',      style: 'plain',   color: '#5a3a25' },
    { id: 'pants-grey',    name: 'Grey',       style: 'plain',   color: '#696969' },
    { id: 'pants-denim',   name: 'Denim',      style: 'plain',   color: '#4d70a8' },
    { id: 'pants-shorts',  name: 'Shorts',     style: 'shorts',  color: '#5a3a25' },
    { id: 'pants-stripe',  name: 'Side Stripe', style: 'stripes', color: '#1a1a1a', accent: '#fafafa' },
  ],
};

// Append AI-generated parts from the library to each category.
for (const cat of Object.keys(GENERATED)) {
  if (!Array.isArray(GENERATED[cat]) || GENERATED[cat].length === 0) continue;
  STARTER_PARTS[cat] = (STARTER_PARTS[cat] || []).concat(GENERATED[cat]);
}

// --- Painters ---
// Per-category style tables. Each style fn takes (ctx, part). The generic
// `recipe` style is shared across categories — see paintRecipe below.

const HAIR_STYLES = {
  short(ctx, part) {
    const c = part.color;
    fillRegion(ctx, UV.hat.top,   c);
    fillRegion(ctx, UV.hat.right, c);
    fillRegion(ctx, UV.hat.left,  c);
    fillRegion(ctx, UV.hat.back,  c);
    fillRegion(ctx, { x: UV.hat.front.x, y: UV.hat.front.y, w: 8, h: 2 }, c);
  },
  bowl(ctx, part) {
    HAIR_STYLES.short(ctx, part);
    fillRegion(ctx, { x: UV.hat.front.x, y: UV.hat.front.y, w: 8, h: 4 }, part.color);
  },
  long(ctx, part) {
    HAIR_STYLES.short(ctx, part);
    const c = part.color;
    const back = UV.jacket.back;
    fillRegion(ctx, { x: back.x, y: back.y, w: back.w, h: 6 }, c);
    const right = UV.jacket.right;
    fillRegion(ctx, { x: right.x, y: right.y, w: right.w, h: 3 }, c);
    const left = UV.jacket.left;
    fillRegion(ctx, { x: left.x, y: left.y, w: left.w, h: 3 }, c);
  },
  mohawk(ctx, part) {
    const c = part.color;
    // Paint the strip on BOTH the head base (scalp) and the inflated hat
    // overlay. Painting only the hat creates a 0.5px floating gap above the
    // scalp; painting the head base fills it.
    const headTop = UV.head.top;
    fillRegion(ctx, { x: headTop.x + 3, y: headTop.y, w: 2, h: 8 }, c);
    const hatTop = UV.hat.top;
    fillRegion(ctx, { x: hatTop.x + 3,  y: hatTop.y,  w: 2, h: 8 }, c);
    fillRegion(ctx, { x: UV.hat.front.x + 3, y: UV.hat.front.y, w: 2, h: 2 }, c);
    fillRegion(ctx, { x: UV.hat.back.x + 3,  y: UV.hat.back.y,  w: 2, h: 2 }, c);
  },
  sideswept(ctx, part) {
    HAIR_STYLES.short(ctx, part);
    fillRegion(ctx, { x: UV.hat.front.x, y: UV.hat.front.y, w: 4, h: 4 }, part.color);
  },
  recipe: paintRecipe,
};

const EYE_STYLES = {
  round(ctx, part) {
    const fr = UV.head.front;
    ctx.fillStyle = part.color;
    ctx.fillRect(fr.x + 2, fr.y + 4, 1, 1);
    ctx.fillRect(fr.x + 5, fr.y + 4, 1, 1);
  },
  wide(ctx, part) {
    const fr = UV.head.front;
    ctx.fillStyle = part.color;
    ctx.fillRect(fr.x + 1, fr.y + 4, 2, 1);
    ctx.fillRect(fr.x + 5, fr.y + 4, 2, 1);
  },
  sleepy(ctx, part) {
    const fr = UV.head.front;
    ctx.fillStyle = part.color;
    ctx.fillRect(fr.x + 1, fr.y + 4, 2, 1);
    ctx.fillRect(fr.x + 5, fr.y + 4, 2, 1);
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(fr.x + 1, fr.y + 3, 2, 1);
    ctx.fillRect(fr.x + 5, fr.y + 3, 2, 1);
  },
  recipe: paintRecipe,
};

function fillTorso(ctx, color) {
  fillAllFaces(ctx, UV.body, color);
  fillAllFaces(ctx, UV.rightArm, color);
  fillAllFaces(ctx, UV.leftArm, color);
}

const SHIRT_STYLES = {
  plain(ctx, part) {
    fillTorso(ctx, part.color);
  },
  stripes(ctx, part) {
    fillTorso(ctx, part.color);
    if (!part.accent) return;
    ctx.fillStyle = part.accent;
    // Horizontal stripes every other row on the visible front+back of body
    for (const face of [UV.body.front, UV.body.back]) {
      for (let y = 1; y < face.h; y += 2) {
        ctx.fillRect(face.x, face.y + y, face.w, 1);
      }
    }
    // And on the front of each arm
    for (const arm of [UV.rightArm, UV.leftArm]) {
      const f = arm.front;
      for (let y = 1; y < f.h; y += 2) {
        ctx.fillRect(f.x, f.y + y, f.w, 1);
      }
    }
  },
  tank(ctx, part) {
    // Body only — arms keep the skin tone painted underneath
    fillAllFaces(ctx, UV.body, part.color);
  },
  recipe: paintRecipe,
};

const PANTS_STYLES = {
  plain(ctx, part) {
    fillAllFaces(ctx, UV.rightLeg, part.color);
    fillAllFaces(ctx, UV.leftLeg, part.color);
  },
  shorts(ctx, part) {
    // Top half of each leg (rows 0-5 of the 12-tall side faces) + waistband
    for (const leg of [UV.rightLeg, UV.leftLeg]) {
      for (const face of ['right', 'front', 'left', 'back']) {
        const r = leg[face];
        fillRegion(ctx, { x: r.x, y: r.y, w: r.w, h: 6 }, part.color);
      }
      fillRegion(ctx, leg.top, part.color);
    }
  },
  stripes(ctx, part) {
    PANTS_STYLES.plain(ctx, part);
    if (!part.accent) return;
    ctx.fillStyle = part.accent;
    // 1-pixel vertical stripe down the outside of each leg
    const r = UV.rightLeg.right;
    ctx.fillRect(r.x + 1, r.y, 1, r.h);
    const l = UV.leftLeg.left;
    ctx.fillRect(l.x + 2, l.y, 1, l.h);
  },
  recipe: paintRecipe,
};

// Generic recipe painter — used by every category that opts in.
// A recipe = { palette: [hex...], faces: { "uvKey": [row, row, ...] } }
// Each row is a string; each char is '.' (transparent) or a base-36 digit
// (0-9, a-z) indexing into palette. Row count = face height; row length =
// face width. The painter validates dimensions silently and clips to the face.
function paintRecipe(ctx, part) {
  const palette = part.palette;
  const faces = part.faces;
  if (!palette || !faces) return;
  for (const [key, rows] of Object.entries(faces)) {
    const region = resolveFace(key);
    if (!region) continue;
    paintRecipeFace(ctx, region, palette, rows);
  }
}

function resolveFace(key) {
  // "hat.top" → UV.hat.top
  const [partName, faceName] = key.split('.');
  return UV[partName]?.[faceName];
}

function paintRecipeFace(ctx, region, palette, rows) {
  if (!Array.isArray(rows)) return;
  for (let y = 0; y < region.h && y < rows.length; y++) {
    const row = rows[y];
    if (typeof row !== 'string') continue;
    for (let x = 0; x < region.w && x < row.length; x++) {
      const ch = row[x];
      if (ch === '.' || ch === ' ') continue;
      const idx = parseInt(ch, 36);
      if (Number.isNaN(idx) || idx >= palette.length) continue;
      ctx.fillStyle = palette[idx];
      ctx.fillRect(region.x + x, region.y + y, 1, 1);
    }
  }
}

export const PAINTERS = {
  skinTone(ctx, part) {
    if (!part?.color) return;
    fillAllFaces(ctx, UV.head, part.color);
    fillAllFaces(ctx, UV.body, part.color);
    fillAllFaces(ctx, UV.rightArm, part.color);
    fillAllFaces(ctx, UV.leftArm, part.color);
    fillAllFaces(ctx, UV.rightLeg, part.color);
    fillAllFaces(ctx, UV.leftLeg, part.color);
    paintFaceDetails(ctx, part.color);
  },
  hair(ctx, part) {
    if (!part?.style) return;
    HAIR_STYLES[part.style]?.(ctx, part);
  },
  eyes(ctx, part) {
    if (!part?.style) return;
    EYE_STYLES[part.style]?.(ctx, part);
  },
  shirt(ctx, part) {
    if (!part?.color) return;
    SHIRT_STYLES[part.style ?? 'plain']?.(ctx, part);
  },
  pants(ctx, part) {
    if (!part?.color) return;
    PANTS_STYLES[part.style ?? 'plain']?.(ctx, part);
  },
};

function paintFaceDetails(ctx, skinColor) {
  const fr = UV.head.front;
  ctx.fillStyle = darken(skinColor, 0.55);
  // Mouth — 2-pixel line below the eyes
  ctx.fillRect(fr.x + 3, fr.y + 6, 2, 1);
}

function darken(hex, factor) {
  const c = hex.replace('#', '');
  const r = Math.round(parseInt(c.slice(0, 2), 16) * factor);
  const g = Math.round(parseInt(c.slice(2, 4), 16) * factor);
  const b = Math.round(parseInt(c.slice(4, 6), 16) * factor);
  return `rgb(${r}, ${g}, ${b})`;
}

export function defaultSelection() {
  const sel = {};
  for (const cat of CATEGORIES) sel[cat] = STARTER_PARTS[cat][0];
  return sel;
}

// --- Saved skins (localStorage) ---
const SKINS_KEY = 'minecraftskins_saved';

export function loadSavedSkins() {
  try {
    const data = localStorage.getItem(SKINS_KEY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

export function saveSkin({ name, dataUrl, selection }) {
  const skins = loadSavedSkins();
  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    name: name || 'Untitled skin',
    dataUrl,
    selection,
    savedAt: Date.now(),
  };
  skins.unshift(entry);
  localStorage.setItem(SKINS_KEY, JSON.stringify(skins));
  return entry;
}

export function removeSkin(id) {
  const skins = loadSavedSkins().filter(s => s.id !== id);
  localStorage.setItem(SKINS_KEY, JSON.stringify(skins));
}
