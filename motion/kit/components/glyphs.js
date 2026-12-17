// Service glyphs: one physical object per service, all in the kit's materials (glass, chrome, ivory, light).
// kind: 'website' | 'search' | 'brand' | 'motion' | 'care'
import { THREE, material, part, placeObject, BRAND } from '../vb3d.js';
import { RoundedBoxGeometry } from '../vendor/three/addons/geometries/RoundedBoxGeometry.js';
import { monogram } from './brand.js';

function bar(w, h = 0.07, d = 0.03, mat) { return new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, h * 0.45), mat); }

async function build(stage, kind) {
  const g = new THREE.Group();
  const glass = material('glass'), chrome = material('chrome'), ivory = material('ivory'), light = material('light', { intensity: 1.3 });
  const anim = {}; // named sub-objects the set() call can move
  switch (kind) {
    case 'website': {
      // three panes in depth; the front one carries content bars and the brand's cursor bar
      for (let i = 0; i < 3; i++) {
        const pane = new THREE.Mesh(new RoundedBoxGeometry(2.2, 1.45, 0.06, 4, 0.03), i === 0 ? glass : material('glass', { tint: BRAND.purple, attenuation: 2.4 }));
        pane.position.set(i * 0.22, i * 0.2, -i * 0.38);
        g.add(pane);
        if (i === 0) {
          const lines = new THREE.Group();
          [[1.2, 0.42], [0.9, 0.22], [1.4, -0.02], [0.7, -0.22]].forEach(([w, y], k) => { const b = bar(w, 0.07, 0.03, k === 0 ? ivory : material('ivory', { env: 0.6 })); b.position.set(-0.85 + w / 2, y, 0.06); lines.add(b); });
          const cur = bar(0.42, 0.09, 0.04, light); cur.position.set(-0.64, -0.48, 0.07); lines.add(cur); anim.cursor = cur;
          g.add(lines);
        }
      }
      g.position.set(-0.2, -0.2, 0.3);
      break;
    }
    case 'search': {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.12, 48, 160), chrome);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.12, 96), glass); lens.rotation.x = Math.PI / 2;
      const handle = new THREE.Mesh(new RoundedBoxGeometry(0.26, 1.1, 0.26, 4, 0.12), chrome); handle.position.set(0.95, -0.95, 0); handle.rotation.z = Math.PI / 4;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 32, 32), light); dot.position.set(-0.18, 0.2, 0.12); anim.dot = dot;
      g.add(ring, lens, handle, dot);
      break;
    }
    case 'brand': {
      const tile = new THREE.Mesh(new RoundedBoxGeometry(2, 2, 0.3, 8, 0.42), material('lavender'));
      g.add(tile);
      const m = await monogram(stage, { material: 'black', width: 1.2, depth: 0.18 });
      m.object.position.z = 0.2;
      g.add(m.object);
      anim.mark = m;
      break;
    }
    case 'motion': {
      // a play triangle (pointing right), extruded with soft bevels
      const s = new THREE.Shape(); const R = 0.95;
      s.moveTo(R, 0); s.lineTo(-R * 0.5, R * 0.866); s.lineTo(-R * 0.5, -R * 0.866); s.lineTo(R, 0);
      const tg = new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 8 });
      tg.translate(0.12, 0, -0.21);
      const tri = new THREE.Mesh(tg, glass);
      const frame = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.05, 24, 160), chrome);
      g.add(tri, frame);
      anim.tri = tri;
      break;
    }
    case 'care': {
      const a = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.1, 40, 160), chrome);
      const b = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.1, 40, 160), glass); b.rotation.y = Math.PI / 2;
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.22, 48, 48), light);
      g.add(a, b, core);
      anim.a = a; anim.b = b; anim.core = core;
      break;
    }
    default: throw new Error(`glyph: unknown kind "${kind}"`);
  }
  return { g, anim };
}

/**
 * glyph(stage, { kind }) -> set({ position, rotation, scale, visible, time (drives the small idle motion), glow=1 })
 */
export async function glyph(stage, opts = {}) {
  const kind = opts.kind ?? 'website';
  const { g, anim } = await build(stage, kind);
  const root = new THREE.Group(); root.add(g);
  const defaults = { position: [0, 0, 0], rotation: [0, 0, 0], scale: 1, visible: true, time: 0, glow: 1 };
  return part(root, defaults, (prm, obj) => {
    placeObject(obj, prm);
    const t = prm.time;
    if (anim.cursor) anim.cursor.visible = Math.floor(t * 1.8) % 2 === 0 || prm.glow > 1.5;
    if (anim.dot) anim.dot.position.set(-0.18 + Math.sin(t * 1.3) * 0.25, 0.2 + Math.cos(t * 1.1) * 0.18, 0.12);
    if (anim.mark) anim.mark.set({ position: [0, 0, 0.2], glow: prm.glow > 1 ? prm.glow - 1 : 0 });
    if (anim.a) { anim.a.rotation.set(t * 0.5, 0, 0); anim.b.rotation.set(0, Math.PI / 2 + t * 0.5, 0); }
  });
}
