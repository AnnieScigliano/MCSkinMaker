// compositor.js — Paints a 64x64 Minecraft skin into a canvas and exports it.

import { SKIN_SIZE } from './skinUV.js';
import { CATEGORIES, PAINTERS } from './parts.js';

export function createSkinCanvas() {
  const canvas = document.createElement('canvas');
  canvas.width = SKIN_SIZE;
  canvas.height = SKIN_SIZE;
  return canvas;
}

export function composeSkin(canvas, selection) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, SKIN_SIZE, SKIN_SIZE);
  for (const cat of CATEGORIES) {
    PAINTERS[cat]?.(ctx, selection[cat]);
  }
}

export function exportSkinPNG(canvas, filename = 'skin.png') {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, 'image/png');
}

export function canvasToDataURL(canvas) {
  return canvas.toDataURL('image/png');
}
