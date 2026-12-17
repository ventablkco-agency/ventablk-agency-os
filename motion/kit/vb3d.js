// vb3d.js: the ventablk.co 3D kit core. Three.js r186, no build step, no network at render time.
//
// const stage = await createStage(canvas, { width: 1080, height: 1920, env: 'studio', bloom: true });
// const mark  = stage.add(await monogram(stage, { material: 'glass' }));
// stage.renderAt(t, (t, s) => { s.camera.position.set(...); mark.set({ rotation: [0, t * 0.4, 0] }); });
//
// Seek-safety (HyperFrames renders frames out of order, in parallel):
//   * renderAt(t) resets every component to its defaults, then the shot sets what it needs. Nothing
//     carries over from the previous frame, so frame 75 is the same whether reached by playing or jumping.
//   * No clocks, no requestAnimationFrame, no Math.random(). Use rng(seed).
//   * All loading happens in createStage() and the component factories (await them before the first frame).

import * as THREE from './vendor/three/three.module.js';
import { RoomEnvironment } from './vendor/three/addons/environments/RoomEnvironment.js';
import { HDRLoader } from './vendor/three/addons/loaders/HDRLoader.js';
import { SVGLoader } from './vendor/three/addons/loaders/SVGLoader.js';
import { EffectComposer } from './vendor/three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from './vendor/three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from './vendor/three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from './vendor/three/addons/postprocessing/BokehPass.js';
import { ShaderPass } from './vendor/three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from './vendor/three/addons/postprocessing/OutputPass.js';

export { THREE, SVGLoader };

const HERE = new URL('.', import.meta.url).href;
export const asset = (p) => new URL(p, HERE).href;

// ------------------------------------------------------------------------------------------------
// Brand
// ------------------------------------------------------------------------------------------------
export const BRAND = {
  black: '#060606',
  ivory: '#FAF9F5',
  lavender: '#E8E0FF',
  purple: '#9E7AFF',
  grey: '#D4D1CF',
  mid: '#575759',
};

export const ENVS = {
  studio: 'assets/env/studio_small_09-1k.hdr', // soft overhead boxes: glass and chrome read cleanly
  warm: 'assets/env/brown_photostudio_02-1k.hdr', // warmer, larger windows: satin and ivory surfaces
  hard: 'assets/env/studio_small_03-1k.hdr', // contrasty strip lights: chrome edges and bevels
};

// ------------------------------------------------------------------------------------------------
// Time helpers (pure)
// ------------------------------------------------------------------------------------------------
export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const mix = (a, b, u) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * u) : a + (b - a) * u);
export const ease = {
  linear: (x) => x,
  smooth: (x) => x * x * (3 - 2 * x),
  cubicOut: (x) => 1 - (1 - x) ** 3,
  quartOut: (x) => 1 - (1 - x) ** 4,
  expoOut: (x) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x)),
  expoIn: (x) => (x <= 0 ? 0 : 2 ** (10 * x - 10)),
  expoInOut: (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 2 ** (20 * x - 10) / 2 : (2 - 2 ** (-20 * x + 10)) / 2),
  sineInOut: (x) => -(Math.cos(Math.PI * x) - 1) / 2,
  // Measured "land": most travel in the first frames, long soft tail, no bounce.
  land: (x) => 1 - (1 - x) ** 5,
  // "Leave": slow start, accelerates out of frame.
  leave: (x) => x ** 3,
};
/** u(t, t0, t1, ease?) -> eased 0..1 progress of t across [t0, t1], clamped. */
export const u = (t, t0, t1, e = 'smooth') => (ease[e] || e)(clamp01((t - t0) / (t1 - t0)));
/** key(t, [[t0, v0], [t1, v1, 'expoOut'], ...]) -> value at t. The ease shapes the segment arriving at that key. */
export function key(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1, e = 'smooth'] = keys[i];
    const [t0, v0] = keys[i - 1];
    if (t <= t1) return mix(v0, v1, (typeof e === 'function' ? e : ease[e] || ease.smooth)((t - t0) / (t1 - t0)));
  }
  return keys[keys.length - 1][1];
}
/** Gaussian bump: 1 at c, width w. For flashes and sweeps. */
export const pulse = (t, c, w) => Math.exp(-(((t - c) / w) ** 2));
/** Seeded PRNG (mulberry32). Never Math.random() in a film. */
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let r = Math.imul(a ^ (a >>> 15), 1 | a);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// ------------------------------------------------------------------------------------------------
// Materials: the kit's only surfaces. One world: glass, chrome, ivory satin, black satin, light.
// ------------------------------------------------------------------------------------------------
export function material(name = 'glass', o = {}) {
  const c = (x) => new THREE.Color(x);
  switch (name) {
    case 'glass':
      return new THREE.MeshPhysicalMaterial({
        color: c('#ffffff'),
        metalness: 0,
        roughness: o.roughness ?? 0.04,
        transmission: 1,
        thickness: o.thickness ?? 0.9,
        ior: 1.45,
        dispersion: o.dispersion ?? 0.35,
        attenuationColor: c(o.tint ?? BRAND.lavender),
        attenuationDistance: o.attenuation ?? 1.6,
        iridescence: o.iridescence ?? 0.25,
        iridescenceIOR: 1.3,
        iridescenceThicknessRange: [120, 420],
        specularIntensity: 1,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        envMapIntensity: o.env ?? 1.3,
        side: THREE.FrontSide,
      });
    case 'chrome':
      return new THREE.MeshPhysicalMaterial({ color: c(o.color ?? '#f2f0ff'), metalness: 1, roughness: o.roughness ?? 0.06, envMapIntensity: o.env ?? 1.2, clearcoat: 0.4 });
    case 'ivory':
      return new THREE.MeshPhysicalMaterial({ color: c(BRAND.ivory), roughness: 0.34, sheen: 0.4, sheenColor: c('#ffffff'), clearcoat: 0.6, clearcoatRoughness: 0.2, envMapIntensity: o.env ?? 1 });
    case 'black':
      return new THREE.MeshPhysicalMaterial({ color: c('#0c0c0d'), metalness: 0.6, roughness: o.roughness ?? 0.28, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: o.env ?? 1 });
    case 'lavender':
      return new THREE.MeshPhysicalMaterial({ color: c(BRAND.lavender), roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: o.env ?? 0.9 });
    case 'light': // self-lit: values above 1 bloom
      return new THREE.MeshBasicMaterial({ color: c(o.color ?? BRAND.ivory).multiplyScalar(o.intensity ?? 3), toneMapped: false, transparent: true });
    default:
      throw new Error(`vb3d: unknown material "${name}"`);
  }
}

// ------------------------------------------------------------------------------------------------
// Geometry helpers
// ------------------------------------------------------------------------------------------------
const svgCache = new Map();
/** Load and parse an SVG (url or markup) into { shapes: [{ shapes, isRect }], box }. Y is flipped (SVG down = 3D up). */
export async function svgShapes(src) {
  let text = src;
  if (!src.trim().startsWith('<')) {
    if (!svgCache.has(src)) svgCache.set(src, fetch(src).then((r) => r.text()));
    text = await svgCache.get(src);
  }
  const data = new SVGLoader().parse(text);
  const groups = data.paths.map((p) => ({ shapes: p.toShapes(true), isRect: p.userData?.node?.nodeName === 'rect' }));
  const box = new THREE.Box2();
  for (const g of groups) for (const s of g.shapes) for (const pt of s.getPoints()) box.expandByPoint(pt);
  return { groups, box };
}

/** Extrude SVG shapes, centred, Y-up, scaled so the whole mark is `width` units wide. */
export function extrudeSvg(svg, { width = 2, depth = 0.3, bevel = 0.035, curveSegments = 18 } = {}) {
  const w = svg.box.max.x - svg.box.min.x;
  const s = width / w;
  const cx = (svg.box.min.x + svg.box.max.x) / 2;
  const cy = (svg.box.min.y + svg.box.max.y) / 2;
  return svg.groups.map((g) => {
    const geo = new THREE.ExtrudeGeometry(g.shapes, {
      depth: depth / s,
      bevelEnabled: bevel > 0,
      bevelThickness: bevel / s,
      bevelSize: (bevel * 0.8) / s,
      bevelSegments: 6,
      curveSegments,
    });
    geo.translate(-cx, -cy, -depth / s / 2);
    geo.scale(s, -s, s); // flip Y
    geo.computeVertexNormals();
    // flipping Y inverts winding: fix it
    const idx = geo.index;
    if (idx) for (let i = 0; i < idx.count; i += 3) { const a = idx.getX(i + 1); idx.setX(i + 1, idx.getX(i + 2)); idx.setX(i + 2, a); }
    else {
      const pos = geo.attributes.position, n = geo.attributes.normal;
      for (const attr of [pos, n, geo.attributes.uv].filter(Boolean)) {
        const it = attr.itemSize;
        for (let i = 0; i < attr.count; i += 3) for (let k = 0; k < it; k++) { const a = attr.array[(i + 1) * it + k]; attr.array[(i + 1) * it + k] = attr.array[(i + 2) * it + k]; attr.array[(i + 2) * it + k] = a; }
      }
    }
    geo.computeVertexNormals();
    return { geo, isRect: g.isRect, scale: s };
  });
}

/** A flat rounded rectangle with UVs in 0..1 (for screens and cards). */
export function roundedPlane(w, h, r, seg = 10) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ShapeGeometry(s, seg);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - x) / w, (p.getY(i) - y) / h);
  return g;
}

const texCache = new Map();
/** Load an image as an sRGB texture (cached). Works with a url or an HTMLCanvasElement. */
export async function texture(src, { anisotropy = 8 } = {}) {
  if (src instanceof HTMLCanvasElement) {
    const t = new THREE.CanvasTexture(src);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = anisotropy;
    return t;
  }
  if (!texCache.has(src)) {
    texCache.set(src, new THREE.TextureLoader().loadAsync(src).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = anisotropy; return t; }));
  }
  return texCache.get(src);
}

// ------------------------------------------------------------------------------------------------
// Finish pass: grain + vignette + slight chromatic fringe at the edges, applied after tone mapping.
// The grain is seeded by the frame number, so it is identical on every render of the same frame.
// ------------------------------------------------------------------------------------------------
const FinishShader = {
  uniforms: { tDiffuse: { value: null }, uFrame: { value: 0 }, uGrain: { value: 0.035 }, uVignette: { value: 0.32 }, uFringe: { value: 0.0018 } },
  vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse; uniform float uFrame, uGrain, uVignette, uFringe; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uFrame*0.6180339) * 43758.5453); }
    void main(){
      vec2 d = vUv - 0.5; float r2 = dot(d,d);
      vec2 off = d * uFringe * r2 * 8.0;
      vec4 c = texture2D(tDiffuse, vUv);
      c.r = texture2D(tDiffuse, vUv + off).r;
      c.b = texture2D(tDiffuse, vUv - off).b;
      c.rgb *= 1.0 - uVignette * smoothstep(0.08, 0.62, r2 * 1.6);
      c.rgb += (h(vUv * vec2(1080.0,1920.0)) - 0.5) * uGrain;
      gl_FragColor = c;
    }`,
};

// ------------------------------------------------------------------------------------------------
// Stage
// ------------------------------------------------------------------------------------------------
/**
 * @param {HTMLCanvasElement} canvas
 * @param {object} o
 *   width=1080, height=1920, fps=30           pinned size; never read devicePixelRatio for video
 *   background='#060606' | null (transparent)
 *   env: 'studio' | 'warm' | 'hard' | 'room'   image-based lighting (Poly Haven CC0 HDRIs in assets/env)
 *   envIntensity=1, exposure=1
 *   bloom: false | { strength=0.55, radius=0.6, threshold=0.92 }
 *   dof: false | { aperture=0.0009, maxblur=0.008 }   focus is set per frame (state.focus) or = camera→target
 *   finish: false | { grain=0.035, vignette=0.32, fringe=0.0018 }
 *   fov=30
 */
export async function createStage(canvas, o = {}) {
  const W = o.width ?? 1080, H = o.height ?? 1920;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: o.background === null, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = o.exposure ?? 1;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  scene.background = o.background === null ? null : new THREE.Color(o.background ?? BRAND.black);
  const camera = new THREE.PerspectiveCamera(o.fov ?? 30, W / H, 0.05, 400);

  // Image-based lighting
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envTex;
  if (o.env === 'room') envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  else {
    const hdr = await new HDRLoader().loadAsync(asset(ENVS[o.env || 'studio']));
    hdr.mapping = THREE.EquirectangularReflectionMapping;
    envTex = pmrem.fromEquirectangular(hdr).texture;
    hdr.dispose();
  }
  pmrem.dispose();
  scene.environment = envTex;
  const base = { envIntensity: o.envIntensity ?? 1, fov: o.fov ?? 30, exposure: o.exposure ?? 1 };

  // Lights: an ivory key and a purple rim. The env does most of the work; these add the speculars that bloom.
  const keyLight = new THREE.DirectionalLight(BRAND.ivory, 1.6);
  const rimLight = new THREE.DirectionalLight(BRAND.purple, 3.2);
  scene.add(keyLight, rimLight, keyLight.target, rimLight.target);

  // Post
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: o.msaa ?? 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(1);
  composer.setSize(W, H);
  composer.addPass(new RenderPass(scene, camera));
  let bokeh = null, bloom = null, finish = null;
  if (o.dof) {
    const d = { aperture: 0.0009, maxblur: 0.008, ...(o.dof === true ? {} : o.dof) };
    bokeh = new BokehPass(scene, camera, { focus: 10, aperture: d.aperture, maxblur: d.maxblur });
    bokeh.userData = d;
    composer.addPass(bokeh);
  }
  if (o.bloom) {
    const b = { strength: 0.35, radius: 0.45, threshold: 1.15, ...(o.bloom === true ? {} : o.bloom) };
    bloom = new UnrealBloomPass(new THREE.Vector2(W, H), b.strength, b.radius, b.threshold);
    bloom.userData = b;
    composer.addPass(bloom);
  }
  composer.addPass(new OutputPass());
  if (o.finish !== false) {
    const f = { grain: 0.035, vignette: 0.32, fringe: 0.0018, ...(o.finish || {}) };
    finish = new ShaderPass(FinishShader);
    finish.uniforms.uGrain.value = f.grain;
    finish.uniforms.uVignette.value = f.vignette;
    finish.uniforms.uFringe.value = f.fringe;
    composer.addPass(finish);
  }

  const parts = [];
  const fps = o.fps ?? 30;
  const stage = {
    THREE, scene, camera, renderer, composer, keyLight, rimLight, W, H, fps, BRAND,
    add(part) { scene.add(part.object); parts.push(part); part.stage = stage; return part; },
    /** Reset all, run the shot for time t, draw. shot(t, stage) -> optional { focus, bloom, exposure, envIntensity } */
    renderAt(t, shot) {
      camera.position.set(0, 0, 10); camera.up.set(0, 1, 0); camera.fov = base.fov; camera.lookAt(0, 0, 0);
      keyLight.position.set(-5, 7, 6); keyLight.intensity = 1.6;
      rimLight.position.set(6, 2, -6); rimLight.intensity = 3.2;
      scene.environmentIntensity = base.envIntensity;
      renderer.toneMappingExposure = base.exposure;
      for (const p of parts) p.reset();
      const target = new THREE.Vector3();
      const st = (shot && shot(t, stage)) || {};
      if (st.target) target.fromArray(st.target);
      if (st.camera) { camera.position.fromArray(st.camera); camera.lookAt(target); }
      if (st.roll) camera.rotateZ(st.roll);
      if (st.fov) camera.fov = st.fov;
      camera.updateProjectionMatrix();
      if (st.exposure != null) renderer.toneMappingExposure = st.exposure;
      if (st.envIntensity != null) scene.environmentIntensity = st.envIntensity;
      for (const p of parts) p.update?.(t);
      if (bokeh) {
        bokeh.uniforms.focus.value = st.focus ?? camera.position.distanceTo(target);
        bokeh.uniforms.aperture.value = st.aperture ?? bokeh.userData.aperture;
      }
      if (bloom) bloom.strength = st.bloom ?? bloom.userData.strength;
      if (finish) finish.uniforms.uFrame.value = Math.round(t * fps);
      composer.render();
    },
    /** Compile shaders and upload textures before the first sought frame. */
    async warm(shot) {
      await renderer.compileAsync(scene, camera);
      stage.renderAt(0, shot);
    },
  };
  return stage;
}

/** Wire a stage into HyperFrames: draws on every hf-seek and registers a build-ready promise. */
export function bindHyperFrames(stage, shot, keyName = 'vb3d') {
  const draw = (t) => stage.renderAt(t, shot);
  window.addEventListener('hf-seek', (e) => draw(e.detail.time));
  window.__hf = window.__hf || {};
  window.__hf.buildReady = window.__hf.buildReady || {};
  window.__hf.buildReady[keyName] = stage.warm(shot);
  return draw;
}

/** Component base: every component is { object, reset(), set(params) }. set() takes absolute values only. */
export function part(object, defaults, apply) {
  const p = {
    object,
    params: { ...defaults },
    reset() { p.params = { ...defaults }; apply(p.params, object); },
    set(params) { Object.assign(p.params, params); apply(p.params, object); return p; },
  };
  return p;
}

/** Apply the common transform params to an Object3D. */
export function placeObject(obj, prm) {
  obj.position.fromArray(prm.position ?? [0, 0, 0]);
  obj.rotation.set(...(prm.rotation ?? [0, 0, 0]));
  const s = prm.scale ?? 1;
  Array.isArray(s) ? obj.scale.fromArray(s) : obj.scale.setScalar(s);
  obj.visible = prm.visible ?? true;
}
