// preview3d.js — Minecraft player preview backed by skinview3d.
// Replaces the hand-rolled BoxGeometry/UV pipeline with the de-facto
// Three.js skin viewer. Same exported `createPreview()` API as before.

import { SkinViewer, WalkingAnimation, IdleAnimation } from 'skinview3d';

export function createPreview(canvas, skinCanvas) {
  const rect = canvas.getBoundingClientRect();
  const viewer = new SkinViewer({
    canvas,
    width:  rect.width  || 280,
    height: rect.height || 380,
    skin: skinCanvas,
  });

  viewer.autoRotate = true;
  viewer.autoRotateSpeed = 0.6;
  viewer.zoom = 0.85;

  // Mouse drag rotates, scroll zooms — both on by default via OrbitControls.
  // Soften it so accidental scrolls don't yeet the camera.
  viewer.controls.enableDamping = true;
  viewer.controls.dampingFactor = 0.12;

  function resize() {
    const r = canvas.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    viewer.setSize(r.width, r.height);
  }
  window.addEventListener('resize', resize);

  return {
    refresh() {
      viewer.loadSkin(skinCanvas);
    },
    setRotating(v) {
      viewer.autoRotate = v;
    },
    resetRotation() {
      viewer.playerObject.rotation.y = 0;
    },
    setAnimation(name) {
      viewer.animation =
        name === 'walk' ? new WalkingAnimation() :
        name === 'idle' ? new IdleAnimation() :
        null;
    },
    dispose() {
      window.removeEventListener('resize', resize);
      viewer.dispose();
    },
  };
}
