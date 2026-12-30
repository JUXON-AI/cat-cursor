const canvas = document.getElementById('cat');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
const laser = document.getElementById('laser');
const light = laser.getContext('2d');
const menu = document.createElement('canvas');
const menuCtx = menu.getContext('2d', { willReadFrequently: true });
const spotImage = light.createImageData(96, 96);
// Render the same slanted beam directly into the shared desktop surface.
for (let i = 0; i < 96 * 96; i++) {
  const x = (i % 96 - 47.5) / 3, y = (Math.floor(i / 96) - 47.5) / 3;
  const u = 0.956*x - 0.292*y, v = 0.292*x + 0.956*y;
  const r = (u*u/18 + v*v/6.2) / (1 - 0.017*u)**2;
  const hot = Math.exp(-4.8*r), spot = Math.exp(-0.85*r*r);
  const glow = 0.65*Math.exp(-0.42*r) + 0.3*Math.exp(-0.17*r - 0.009*(x*x + y*y));
  spotImage.data.set([255, 5+231*hot, 15+200*hot, 255*(spot+(1-spot)*glow)], 4*i);
}
light.putImageData(spotImage, 0, 0);
const { CatController, CatRig, CatClips } = engine;
let controller, previous = 0, frame = 0, gripping = false, currentScale = 1;
let pointerX = 0, pointerY = 0;
let notifyLaser = false;
let menuZoom = 1;

window.desktop.onPosition(({ x, y, width, height, scale, coat, reset, action, wheel, dragging, inFrame, nativePet, pointerZoom = 1 }) => {
  menuZoom = pointerZoom;
  pointerX = x;
  pointerY = y;
  if (inFrame && (reset || laser.hidden)) notifyLaser = true;
  laser.hidden = !inFrame;
  canvas.hidden = !!nativePet;
  if (inFrame) laser.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
  // The controller samples the active animal's stride and paw reach at creation.
  const changed = CatRig.coat !== coat;
  if (changed || !controller) {
    CatRig.coat = coat;
    CatClips.animal = CatRig.animal;
  }
  scale *= CatRig.ANIMALS[CatRig.animal].scale;
  // Use the original paw target. Only the cat is constrained near the screen edge.
  const gap = dragging ? 0 : 34 * scale;
  const targetX = Math.max(gap, Math.min(width - gap, x));
  const targetY = Math.max(gap, Math.min(height - gap, y));
  currentScale = scale;
  if (reset || changed || !controller) {
    controller = CatController.create({ x: targetX, y: targetY, scale });
    controller.setBounds(width, height);
    gripping = false;
    controller.on('hit', ({x, y, side}) => {
      const ripple = document.createElement('div');
      ripple.className = 'ripple';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      document.body.prepend(ripple);
      const size = (side === 'both' ? 1.4 : 1) * currentScale;
      ripple.animate([
        { transform: 'scale(0.18)', opacity: 0.9 },
        { transform: 'scale(' + size + ')', opacity: 0 }
      ], { duration: 500, easing: 'ease-out' }).onfinish = () => ripple.remove();
    });
    canvas.width = canvas.height = Math.round(320 * devicePixelRatio);
    ctx.setTransform(canvas.width / 320, 0, 0, canvas.height / 320, 0, 0);
    previous = 0;
  } else {
    controller.setScale(scale);
  }
  const now = performance.now();
  if (gripping && !dragging) {
    controller.drop();
    gripping = false;
  }
  if (action === 'left' || action === 'right' || action === 'both') {
    controller.press(action, x, y, now);
  } else {
    controller.pointerMove(targetX, targetY, now);
    if (action === 'wheel') controller.scroll(0, wheel, now);
    else if (action && action !== 'release') controller.trigger(action);
  }
  if (dragging && !gripping) gripping = controller.grab({ height: 2, dy: 0 });
  if (!frame) frame = requestAnimationFrame(draw);
});

function draw(now) {
  if (document.hidden) { frame = 0; return; }
  frame = requestAnimationFrame(draw);
  const elapsed = now - previous;
  if (elapsed < (controller.state === 'sleep' ? 40 : 14)) return;
  const cat = controller.update(previous ? Math.min(elapsed / 1000, 0.05) : 0.016, now);
  previous = now;
  // Redraw only a small transparent tile, regardless of the screen resolution.
  const left = Math.round(cat.x - 160), top = Math.round(cat.y - 160);
  canvas.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0)';
  ctx.clearRect(0, 0, 320, 320);
  ctx.save();
  CatRig.draw(ctx, cat.pose, { x: 160, y: 160, scale: cat.scale });
  ctx.restore();
  const x = pointerX - left, y = pointerY - top;
  if (!laser.hidden) {
    revealCoveredSpot(x, y);
    if (notifyLaser) {
      notifyLaser = false;
      requestAnimationFrame(() => { if (!laser.hidden) window.desktop.laserReady(); });
    }
  } else if (canvas.hidden) {
    drawMenuCursor(x, y);
  }
}

function drawMenuCursor(x, y) {
  // Keep the final Windows pointer within 250 physical pixels, including accessibility zoom.
  // The red spot never changes its position in the bitmap, even when the pet turns.
  const w = canvas.width, d = w / 320;
  const side = Math.floor(250 / menuZoom);
  if (menu.width !== side) menu.width = menu.height = side;
  const size = Math.max(Math.round(side * menuZoom), Math.ceil(136 * currentScale * d));
  const factor = side / size;
  const hx = Math.round(side / 2), hy = Math.round(side * 0.62);
  const pixels = ctx.getImageData(0, 0, w, w).data;
  let l = w, t = w, r = 0, b = 0;
  for (let row = 0; row < w; row++) {
    let first = 0, last = w - 1;
    const start = 4 * row * w + 3;
    while (first < w && !pixels[start + first * 4]) first++;
    if (first === w) continue;
    while (!pixels[start + last * 4]) last--;
    l = Math.min(l, first);
    r = Math.max(r, last + 1);
    t = Math.min(t, row);
    b = row + 1;
  }
  const px = Math.round(x * d), py = Math.round(y * d);
  const left = Math.max(r - size, Math.min(l, px - hx / factor));
  const top = Math.max(b - size, Math.min(t, py - hy / factor));
  const pad = 16 * d / menuZoom;
  revealCoveredSpot((hx / factor + left) / d, (hy / factor + top) / d);
  menuCtx.clearRect(0, 0, side, side);
  menuCtx.imageSmoothingQuality = 'high';
  menuCtx.drawImage(laser, hx - pad, hy - pad, 2 * pad, 2 * pad);
  menuCtx.drawImage(canvas, left, top, size, size, 0, 0, side, side);
  window.desktop.petFrame(hx, hy, menu.toDataURL().split(',')[1]);
}

function revealCoveredSpot(x, y) {
  if (x < 5 || y < 4 || x > 315 || y > 316) return;
  // Compare the pet's alpha with the bright oval of the laser, ignoring its faint halo.
  const d = canvas.width / 320;
  const left = Math.floor((x - 5) * d), top = Math.floor((y - 4) * d);
  const patch = ctx.getImageData(left, top, Math.ceil(10 * d), Math.ceil(8 * d));
  for (let row = 0; row < patch.height; row++) {
    const sy = Math.floor(48 + 3 * ((top + row + 0.5) / d - y));
    for (let col = 0; col < patch.width; col++) {
      if (patch.data[4 * (row * patch.width + col) + 3] >= 235) continue;
      const sx = Math.floor(48 + 3 * ((left + col + 0.5) / d - x));
      if (spotImage.data[4 * (sy * 96 + sx) + 3] >= 160) return;
    }
  }
  const fade = ctx.createRadialGradient(x, y, 0, x, y, 10);
  fade.addColorStop(0, 'rgba(0,0,0,0.88)');
  fade.addColorStop(0.5, 'rgba(0,0,0,0.48)');
  fade.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = fade;
  ctx.fillRect(x - 10, y - 10, 20, 20);
  ctx.restore();
}
