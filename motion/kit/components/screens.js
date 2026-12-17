// Screens: website and app surfaces in 3D. A screen shows any image (a design we made, a capture,
// a rendered HTML frame) behind a thin glass slab, so it catches studio light like a real object.
import { THREE, roundedPlane, texture, material, part, placeObject, BRAND } from '../vb3d.js';
import { RoundedBoxGeometry } from '../vendor/three/addons/geometries/RoundedBoxGeometry.js';

function screenMaterial(tex) {
  // Self-lit display: shows the image's true colours, not shaded by the scene lights.
  return new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true });
}

function fitScroll(tex, w, h, scroll) {
  // Fill the width; if the image is taller than the screen, show a window that scrolls (0 top .. 1 bottom).
  const img = tex.image;
  const imgAspect = img ? img.height / img.width : h / w;
  const view = Math.min(1, (h / w) / imgAspect);
  tex.repeat.set(1, view);
  tex.offset.set(0, (1 - view) * (1 - scroll));
}

/**
 * panel: a floating screen (a web page, a card, a UI fragment).
 * opts: image (url | canvas), width=2.4, height=1.5, radius=0.08, frame=true (glass slab edge), depth=0.06
 * set({ position, rotation, scale, visible, scroll=0, opacity=1, brightness=1 })
 */
export async function panel(stage, opts = {}) {
  const w = opts.width ?? 2.4, h = opts.height ?? 1.5, r = opts.radius ?? 0.08, dpt = opts.depth ?? 0.06;
  const tex = (await texture(opts.image)).clone();
  tex.needsUpdate = true;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  const group = new THREE.Group();
  const screen = new THREE.Mesh(roundedPlane(w, h, r), screenMaterial(tex));
  screen.position.z = dpt / 2 + 0.002;
  group.add(screen);
  if (opts.frame !== false) {
    const slab = new THREE.Mesh(new RoundedBoxGeometry(w + 0.04, h + 0.04, dpt, 4, Math.min(r + 0.02, dpt / 2)), material('black', { roughness: 0.2 }));
    group.add(slab);
    const glass = new THREE.Mesh(roundedPlane(w, h, r), new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0, roughness: 0.02, transmission: 0, transparent: true, opacity: 0.06, clearcoat: 1, envMapIntensity: 1.6 }));
    glass.position.z = dpt / 2 + 0.006;
    group.add(glass);
  }
  const defaults = { position: [0, 0, 0], rotation: [0, 0, 0], scale: 1, visible: true, scroll: 0, opacity: 1, brightness: 1 };
  return part(group, defaults, (prm, obj) => {
    placeObject(obj, prm);
    fitScroll(tex, w, h, prm.scroll);
    screen.material.opacity = prm.opacity;
    screen.material.color.setScalar(prm.brightness);
  });
}

/**
 * phone: a generic modern phone (no brand), black satin body, chrome rim, screen with any image.
 * opts: image, height=3 (width follows a 19.5:9 screen)
 * set({ position, rotation, scale, visible, scroll=0, brightness=1 })
 */
export async function phone(stage, opts = {}) {
  const H = opts.height ?? 3, W = H * 0.49, D = H * 0.055, R = W * 0.16;
  const tex = (await texture(opts.image)).clone();
  tex.needsUpdate = true;
  const group = new THREE.Group();
  group.add(new THREE.Mesh(new RoundedBoxGeometry(W, H, D, 6, R * 0.55), material('black', { roughness: 0.35 })));
  const rim = new THREE.Mesh(new RoundedBoxGeometry(W * 1.012, H * 1.006, D * 0.72, 6, R * 0.55), material('chrome', { roughness: 0.14 }));
  group.add(rim);
  const sw = W * 0.92, sh = H * 0.958;
  const screen = new THREE.Mesh(roundedPlane(sw, sh, R * 0.8), screenMaterial(tex));
  screen.position.z = D / 2 + 0.003;
  group.add(screen);
  const island = new THREE.Mesh(roundedPlane(sw * 0.3, sh * 0.03, sh * 0.015), new THREE.MeshBasicMaterial({ color: '#000000' }));
  island.position.set(0, sh / 2 - sh * 0.035, D / 2 + 0.005);
  group.add(island);
  const glass = new THREE.Mesh(roundedPlane(sw, sh, R * 0.8), new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.02, transparent: true, opacity: 0.05, clearcoat: 1, envMapIntensity: 1.8 }));
  glass.position.z = D / 2 + 0.007;
  group.add(glass);
  const defaults = { position: [0, 0, 0], rotation: [0, 0, 0], scale: 1, visible: true, scroll: 0, brightness: 1 };
  return part(group, defaults, (prm, obj) => {
    placeObject(obj, prm);
    fitScroll(tex, sw, sh, prm.scroll);
    screen.material.color.setScalar(prm.brightness);
  });
}

/**
 * screenWall: many panels arranged on a gentle arc in depth, for "body of work" or "many sites" shots.
 * opts: images[], cols=3, gap=0.25, width=2, height=1.25, arc=0.18 (radians of curve per column), seed
 * set({ position, rotation, scale, visible, spread=1 (0 = stacked in one spot, 1 = full wall), scroll=0 })
 */
export async function screenWall(stage, opts = {}) {
  const imgs = opts.images ?? [];
  const cols = opts.cols ?? 3, w = opts.width ?? 2, h = opts.height ?? 1.25, gap = opts.gap ?? 0.25, arc = opts.arc ?? 0.18;
  const group = new THREE.Group();
  const panels = [];
  for (let i = 0; i < imgs.length; i++) {
    const p = await panel(stage, { image: imgs[i], width: w, height: h, radius: 0.06, depth: 0.04 });
    const c = (i % cols) - (cols - 1) / 2, rIdx = Math.floor(i / cols), rows = Math.ceil(imgs.length / cols);
    p.home = { x: c * (w + gap), y: ((rows - 1) / 2 - rIdx) * (h + gap), z: -Math.abs(c) * 0.35, ry: -c * arc };
    group.add(p.object);
    panels.push(p);
  }
  const defaults = { position: [0, 0, 0], rotation: [0, 0, 0], scale: 1, visible: true, spread: 1, scroll: 0 };
  return part(group, defaults, (prm, obj) => {
    placeObject(obj, prm);
    panels.forEach((p, i) => {
      const s = prm.spread;
      p.set({ position: [p.home.x * s, p.home.y * s, p.home.z * s - (1 - s) * i * 0.02], rotation: [0, p.home.ry * s, 0], scroll: prm.scroll });
    });
  });
}
