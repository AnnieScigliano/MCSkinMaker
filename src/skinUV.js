// 64x64 Minecraft skin UV regions (modern format, classic 4-pixel arms).
// Each entry is a rectangle in the texture: { x, y, w, h }.
// Faces are named from the player's perspective: front faces the camera,
// right is the player's right (the viewer's left when looking at the front).

export const SKIN_SIZE = 64;

export const UV = {
  head: {
    right:  { x: 0,  y: 8,  w: 8, h: 8 },
    front:  { x: 8,  y: 8,  w: 8, h: 8 },
    left:   { x: 16, y: 8,  w: 8, h: 8 },
    back:   { x: 24, y: 8,  w: 8, h: 8 },
    top:    { x: 8,  y: 0,  w: 8, h: 8 },
    bottom: { x: 16, y: 0,  w: 8, h: 8 },
  },
  hat: {
    right:  { x: 32, y: 8,  w: 8, h: 8 },
    front:  { x: 40, y: 8,  w: 8, h: 8 },
    left:   { x: 48, y: 8,  w: 8, h: 8 },
    back:   { x: 56, y: 8,  w: 8, h: 8 },
    top:    { x: 40, y: 0,  w: 8, h: 8 },
    bottom: { x: 48, y: 0,  w: 8, h: 8 },
  },
  body: {
    right:  { x: 16, y: 20, w: 4, h: 12 },
    front:  { x: 20, y: 20, w: 8, h: 12 },
    left:   { x: 28, y: 20, w: 4, h: 12 },
    back:   { x: 32, y: 20, w: 8, h: 12 },
    top:    { x: 20, y: 16, w: 8, h: 4 },
    bottom: { x: 28, y: 16, w: 8, h: 4 },
  },
  rightArm: {
    right:  { x: 40, y: 20, w: 4, h: 12 },
    front:  { x: 44, y: 20, w: 4, h: 12 },
    left:   { x: 48, y: 20, w: 4, h: 12 },
    back:   { x: 52, y: 20, w: 4, h: 12 },
    top:    { x: 44, y: 16, w: 4, h: 4 },
    bottom: { x: 48, y: 16, w: 4, h: 4 },
  },
  leftArm: {
    right:  { x: 32, y: 52, w: 4, h: 12 },
    front:  { x: 36, y: 52, w: 4, h: 12 },
    left:   { x: 40, y: 52, w: 4, h: 12 },
    back:   { x: 44, y: 52, w: 4, h: 12 },
    top:    { x: 36, y: 48, w: 4, h: 4 },
    bottom: { x: 40, y: 48, w: 4, h: 4 },
  },
  rightLeg: {
    right:  { x: 0,  y: 20, w: 4, h: 12 },
    front:  { x: 4,  y: 20, w: 4, h: 12 },
    left:   { x: 8,  y: 20, w: 4, h: 12 },
    back:   { x: 12, y: 20, w: 4, h: 12 },
    top:    { x: 4,  y: 16, w: 4, h: 4 },
    bottom: { x: 8,  y: 16, w: 4, h: 4 },
  },
  leftLeg: {
    right:  { x: 16, y: 52, w: 4, h: 12 },
    front:  { x: 20, y: 52, w: 4, h: 12 },
    left:   { x: 24, y: 52, w: 4, h: 12 },
    back:   { x: 28, y: 52, w: 4, h: 12 },
    top:    { x: 20, y: 48, w: 4, h: 4 },
    bottom: { x: 24, y: 48, w: 4, h: 4 },
  },
  // Body overlay (jacket): same shape as body, shifted +16 in y
  jacket: {
    right:  { x: 16, y: 36, w: 4, h: 12 },
    front:  { x: 20, y: 36, w: 8, h: 12 },
    left:   { x: 28, y: 36, w: 4, h: 12 },
    back:   { x: 32, y: 36, w: 8, h: 12 },
    top:    { x: 20, y: 32, w: 8, h: 4 },
    bottom: { x: 28, y: 32, w: 8, h: 4 },
  },
  // Right arm overlay (sleeve): rightArm shifted +16 in y
  rightSleeve: {
    right:  { x: 40, y: 36, w: 4, h: 12 },
    front:  { x: 44, y: 36, w: 4, h: 12 },
    left:   { x: 48, y: 36, w: 4, h: 12 },
    back:   { x: 52, y: 36, w: 4, h: 12 },
    top:    { x: 44, y: 32, w: 4, h: 4 },
    bottom: { x: 48, y: 32, w: 4, h: 4 },
  },
  // Right leg overlay (pant): rightLeg shifted +16 in y
  rightPant: {
    right:  { x: 0,  y: 36, w: 4, h: 12 },
    front:  { x: 4,  y: 36, w: 4, h: 12 },
    left:   { x: 8,  y: 36, w: 4, h: 12 },
    back:   { x: 12, y: 36, w: 4, h: 12 },
    top:    { x: 4,  y: 32, w: 4, h: 4 },
    bottom: { x: 8,  y: 32, w: 4, h: 4 },
  },
  // Left arm overlay (sleeve): leftArm shifted +16 in x
  leftSleeve: {
    right:  { x: 48, y: 52, w: 4, h: 12 },
    front:  { x: 52, y: 52, w: 4, h: 12 },
    left:   { x: 56, y: 52, w: 4, h: 12 },
    back:   { x: 60, y: 52, w: 4, h: 12 },
    top:    { x: 52, y: 48, w: 4, h: 4 },
    bottom: { x: 56, y: 48, w: 4, h: 4 },
  },
  // Left leg overlay (pant): leftLeg shifted -16 in x
  leftPant: {
    right:  { x: 0,  y: 52, w: 4, h: 12 },
    front:  { x: 4,  y: 52, w: 4, h: 12 },
    left:   { x: 8,  y: 52, w: 4, h: 12 },
    back:   { x: 12, y: 52, w: 4, h: 12 },
    top:    { x: 4,  y: 48, w: 4, h: 4 },
    bottom: { x: 8,  y: 48, w: 4, h: 4 },
  },
};

export const FACES = ['right', 'front', 'left', 'back', 'top', 'bottom'];

export function fillRegion(ctx, region, color) {
  ctx.fillStyle = color;
  ctx.fillRect(region.x, region.y, region.w, region.h);
}

export function fillAllFaces(ctx, partRegions, color) {
  for (const face of FACES) fillRegion(ctx, partRegions[face], color);
}
