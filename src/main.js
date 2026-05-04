// main.js — Wires the part carousels, compositor, 3D preview, and export.

import './style.css';
import {
  CATEGORIES, UI_ORDER, CATEGORY_LABELS, STARTER_PARTS,
  defaultSelection, loadSavedSkins, saveSkin, removeSkin,
} from './parts.js';
import { createSkinCanvas, composeSkin, exportSkinPNG, canvasToDataURL } from './compositor.js';
import { createPreview } from './preview3d.js';

const state = {
  selection: defaultSelection(),
  // Per-category index into STARTER_PARTS[cat]
  index: Object.fromEntries(CATEGORIES.map(c => [c, 0])),
  view: 'builder', // 'builder' | 'history'
};

let skinCanvas;
let preview;

document.addEventListener('DOMContentLoaded', () => {
  skinCanvas = createSkinCanvas();
  buildPartCarousels();
  recompose();

  const previewCanvas = document.getElementById('preview-canvas');
  preview = createPreview(previewCanvas, skinCanvas);

  bindEvents();
  updateStatusBar();
});

// --- Part carousels ---
function buildPartCarousels() {
  const col = document.getElementById('parts-column');
  col.innerHTML = UI_ORDER.map(cat => `
    <div class="carousel-section mini" data-cat="${cat}">
      <span class="carousel-label">${CATEGORY_LABELS[cat]}</span>
      <div class="carousel-container">
        <button class="carousel-arrow left" data-dir="prev" aria-label="Previous ${cat}">◀</button>
        <div class="carousel-viewport">
          <div class="carousel-item-display">
            <div class="part-swatch"></div>
            <div class="part-name">—</div>
          </div>
        </div>
        <button class="carousel-arrow right" data-dir="next" aria-label="Next ${cat}">▶</button>
      </div>
      <div class="carousel-counter"><span class="current">1</span>/<span class="total">${STARTER_PARTS[cat].length}</span></div>
    </div>
  `).join('');

  for (const cat of UI_ORDER) updateCarouselDisplay(cat);
}

function updateCarouselDisplay(cat) {
  const section = document.querySelector(`.carousel-section[data-cat="${cat}"]`);
  if (!section) return;
  const list = STARTER_PARTS[cat];
  const idx = state.index[cat];
  const part = list[idx];
  const swatch = section.querySelector('.part-swatch');
  const name = section.querySelector('.part-name');
  const current = section.querySelector('.carousel-counter .current');

  if (part?.color) {
    swatch.style.background = part.color;
    swatch.classList.remove('empty');
  } else {
    swatch.style.background = '';
    swatch.classList.add('empty');
  }
  name.textContent = part?.name || '—';
  current.textContent = idx + 1;
}

function navigateCarousel(cat, dir) {
  const list = STARTER_PARTS[cat];
  const max = list.length - 1;
  let idx = state.index[cat];
  idx = dir === 'next' ? (idx >= max ? 0 : idx + 1) : (idx <= 0 ? max : idx - 1);
  state.index[cat] = idx;
  state.selection[cat] = list[idx];
  updateCarouselDisplay(cat);
  recompose();
}

function recompose() {
  composeSkin(skinCanvas, state.selection);
  preview?.refresh();
}

// --- Events ---
function bindEvents() {
  document.querySelectorAll('.carousel-arrow').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const section = e.currentTarget.closest('.carousel-section');
      const cat = section?.dataset.cat;
      if (!cat) return;
      navigateCarousel(cat, e.currentTarget.dataset.dir);
    });
  });

  document.getElementById('btn-export').addEventListener('click', () => {
    exportSkinPNG(skinCanvas, suggestedFilename());
  });

  document.getElementById('btn-save').addEventListener('click', () => {
    const entry = saveSkin({
      name: suggestedName(),
      dataUrl: canvasToDataURL(skinCanvas),
      selection: serializeSelection(),
    });
    flashButton('btn-save', '✅ SAVED');
    updateStatusBar();
  });

  document.getElementById('btn-new').addEventListener('click', resetSelection);

  document.getElementById('btn-history').addEventListener('click', () => showView('history'));
  document.getElementById('btn-close-history').addEventListener('click', () => showView('builder'));

  document.getElementById('btn-rotate-toggle').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const playing = btn.dataset.playing !== 'false';
    const next = !playing;
    preview?.setRotating(next);
    btn.dataset.playing = String(next);
    btn.textContent = next ? '⏸ ROTATE' : '▶ ROTATE';
  });
}

function resetSelection() {
  state.selection = defaultSelection();
  state.index = Object.fromEntries(CATEGORIES.map(c => [c, 0]));
  for (const cat of CATEGORIES) updateCarouselDisplay(cat);
  preview?.resetRotation();
  recompose();
}

function showView(view) {
  state.view = view;
  document.getElementById('builder-view').classList.toggle('active', view === 'builder');
  document.getElementById('history-view').classList.toggle('hidden', view !== 'history');
  if (view === 'history') renderHistory();
}

// --- Saved skins view ---
function renderHistory() {
  const grid = document.getElementById('history-grid');
  const empty = document.getElementById('history-empty');
  const skins = loadSavedSkins();
  if (skins.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  grid.innerHTML = skins.map(s => {
    const date = new Date(s.savedAt).toLocaleDateString();
    return `
      <div class="closet-item" data-id="${s.id}">
        <button class="closet-item-delete" data-id="${s.id}" title="Remove">✕</button>
        <img src="${s.dataUrl}" alt="${s.name}" class="skin-thumb" />
        <div class="closet-item-name">${escapeHtml(s.name)}</div>
        <div class="closet-item-type">${date}</div>
        <button class="retro-btn secondary small skin-load" data-id="${s.id}">LOAD</button>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('.closet-item-delete').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      removeSkin(btn.dataset.id);
      renderHistory();
      updateStatusBar();
    });
  });
  grid.querySelectorAll('.skin-load').forEach(btn => {
    btn.addEventListener('click', () => {
      const skins = loadSavedSkins();
      const entry = skins.find(s => s.id === btn.dataset.id);
      if (!entry) return;
      loadSelection(entry.selection);
      showView('builder');
    });
  });
}

function loadSelection(serialized) {
  for (const cat of CATEGORIES) {
    const id = serialized?.[cat];
    const list = STARTER_PARTS[cat];
    const idx = Math.max(0, list.findIndex(p => p.id === id));
    state.index[cat] = idx;
    state.selection[cat] = list[idx];
    updateCarouselDisplay(cat);
  }
  recompose();
}

function serializeSelection() {
  return Object.fromEntries(
    CATEGORIES.map(c => [c, state.selection[c]?.id])
  );
}

// --- Helpers ---
function suggestedName() {
  const parts = CATEGORIES
    .map(c => state.selection[c]?.name)
    .filter(Boolean)
    .slice(0, 3);
  return parts.join(' · ');
}

function suggestedFilename() {
  const slug = suggestedName().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `skin-${slug || 'untitled'}.png`;
}

function flashButton(id, text) {
  const btn = document.getElementById(id);
  if (!btn) return;
  const original = btn.innerHTML;
  btn.innerHTML = text;
  btn.disabled = true;
  setTimeout(() => { btn.innerHTML = original; btn.disabled = false; }, 1400);
}

function updateStatusBar() {
  const totalParts = CATEGORIES.reduce((n, c) => n + STARTER_PARTS[c].length, 0);
  document.getElementById('status-items').textContent = `Parts: ${totalParts}`;
  document.getElementById('status-outfits').textContent = `Saved: ${loadSavedSkins().length}`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}
