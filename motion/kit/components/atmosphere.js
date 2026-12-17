// Atmosphere: the world the objects live in. A light field ground, light lines and a particle swarm.
// All three are pure functions of their params (no internal clock): pass time in as `time`.
import { THREE, svgShapes, asset, part, placeObject, rng, BRAND } from '../vb3d.js';

const C = (hex) => new THREE.Color(hex);

/**
 * aurora: a slow field of light behind everything, in the brand's black / purple / lavender.
 * It hangs on the camera, so it always fills the frame. Brightness stays low: it is a ground, not a subject.
 * set({ time, intensity=1, center=[0.5,0.42], spread=1, lavender=0.35 (how much pale light breaks through), visible })
 */
export async function aurora(stage, opts = {}) {
  const mat = new THREE.ShaderMaterial({
    depthWrite: false, depthTest: false, toneMapped: true,
    uniforms: {
      uTime: { value: 0 }, uIntensity: { value: 1 }, uCenter: { value: new THREE.Vector2(0.5, 0.42) }, uSpread: { value: 1 }, uLav: { value: 0.35 },
      uAspect: { value: stage.W / stage.H },
      cBlack: { value: C(BRAND.black) }, cPurple: { value: C(BRAND.purple) }, cLav: { value: C(BRAND.lavender) },
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime, uIntensity, uSpread, uLav, uAspect; uniform vec2 uCenter; uniform vec3 cBlack, cPurple, cLav; varying vec2 vUv;
      vec2 hash2(vec2 p){ p = vec2(dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3))); return -1.0 + 2.0*fract(sin(p)*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
        return mix(mix(dot(hash2(i),f), dot(hash2(i+vec2(1,0)),f-vec2(1,0)),u.x), mix(dot(hash2(i+vec2(0,1)),f-vec2(0,1)), dot(hash2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y); }
      float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+vec2(1.7,9.2); a*=0.5; } return s; }
      void main(){
        vec2 p = vUv - uCenter; p.x *= uAspect; p /= uSpread;
        float t = uTime * 0.07;
        vec2 q = vec2(fbm(p*1.6 + vec2(0.0, t)), fbm(p*1.6 + vec2(5.2, -t)));
        float f = fbm(p*1.2 + 1.8*q + vec2(t*0.6, -t*0.4));
        float r = length(p);
        float pool = exp(-r*r*7.0);                      // a soft pool of light at the centre
        float band = smoothstep(0.05, 0.75, f + 0.35);    // flowing structure inside it
        vec3 col = cBlack;
        col = mix(col, cPurple * 0.17, pool * band * 0.9);
        col += cLav * pow(max(0.0, f + 0.15), 3.0) * pool * uLav * 0.6;
        col = mix(cBlack, col, uIntensity);
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false;
  quad.renderOrder = -1000;
  const defaults = { time: 0, intensity: 1, center: [0.5, 0.42], spread: 1, lavender: 0.3, visible: true };
  return part(quad, defaults, (prm, obj) => {
    obj.visible = prm.visible;
    mat.uniforms.uTime.value = prm.time;
    mat.uniforms.uIntensity.value = prm.intensity;
    mat.uniforms.uCenter.value.fromArray(prm.center);
    mat.uniforms.uSpread.value = prm.spread;
    mat.uniforms.uLav.value = prm.lavender;
  });
}

/**
 * lightLines: strokes of light that draw themselves through space, like the bar underlining the world.
 * opts: count=7, seed=7, length=14, spread=[8,10,6], radius=0.012, palette=[ivory, purple, lavender]
 * set({ position, rotation, scale, visible, progress=1 (0..1 how much of each line is drawn), head=0.35 (bright head length 0..1), intensity=1 })
 */
export async function lightLines(stage, opts = {}) {
  const R = rng(opts.seed ?? 7);
  const n = opts.count ?? 7, L = opts.length ?? 14, sp = opts.spread ?? [8, 10, 6];
  const palette = opts.palette ?? [BRAND.ivory, BRAND.purple, BRAND.lavender];
  const group = new THREE.Group();
  const lines = [];
  for (let i = 0; i < n; i++) {
    const y = (R() - 0.5) * sp[1], z = (R() - 0.5) * sp[2] - 1;
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const x = -L / 2 + (L * k) / 6;
      pts.push(new THREE.Vector3(x, y + Math.sin(k * 0.9 + i) * 0.35 * R(), z + Math.cos(k * 0.7 + i) * 0.6 * R()));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, 220, (opts.radius ?? 0.022) * (0.6 + R() * 0.9), 8, false);
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      uniforms: { uProg: { value: 1 }, uHead: { value: 0.35 }, uCol: { value: C(palette[i % palette.length]) }, uI: { value: 1 }, uDelay: { value: R() * 0.35 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `uniform float uProg, uHead, uI, uDelay; uniform vec3 uCol; varying vec2 vUv;
        void main(){
          float p = clamp((uProg - uDelay) / (1.0 - uDelay), 0.0, 1.0);
          float x = vUv.x; if (x > p) discard;
          float head = smoothstep(p - uHead, p, x);
          float fadeIn = smoothstep(0.0, 0.08, x);
          vec3 c = uCol * (0.6 + head * 2.2) * uI;
          gl_FragColor = vec4(c, (0.25 + head * 0.75) * fadeIn);
        }`,
    });
    const m = new THREE.Mesh(geo, mat);
    group.add(m);
    lines.push(m);
  }
  const defaults = { position: [0, 0, 0], rotation: [0, 0, 0], scale: 1, visible: true, progress: 1, head: 0.35, intensity: 1 };
  return part(group, defaults, (prm, obj) => {
    placeObject(obj, prm);
    for (const m of lines) { m.material.uniforms.uProg.value = prm.progress; m.material.uniforms.uHead.value = prm.head; m.material.uniforms.uI.value = prm.intensity; }
  });
}

// sample points uniformly inside SVG shapes (area-weighted triangles)
function samplePoints(svg, count, width, R) {
  const tris = [];
  const w = svg.box.max.x - svg.box.min.x, s = width / w;
  const cx = (svg.box.min.x + svg.box.max.x) / 2, cy = (svg.box.min.y + svg.box.max.y) / 2;
  for (const g of svg.groups) for (const shape of g.shapes) {
    const pts = shape.extractPoints(12);
    const faces = THREE.ShapeUtils.triangulateShape(pts.shape, pts.holes);
    const all = pts.shape.concat(...pts.holes);
    for (const f of faces) {
      const [a, b, c] = f.map((k) => all[k]);
      const area = Math.abs((b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y)) / 2;
      tris.push({ a, b, c, area });
    }
  }
  const total = tris.reduce((x, t) => x + t.area, 0);
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    let r = R() * total, t = tris[0];
    for (const tt of tris) { r -= tt.area; if (r <= 0) { t = tt; break; } }
    let u1 = R(), u2 = R(); if (u1 + u2 > 1) { u1 = 1 - u1; u2 = 1 - u2; }
    const x = t.a.x + u1 * (t.b.x - t.a.x) + u2 * (t.c.x - t.a.x);
    const y = t.a.y + u1 * (t.b.y - t.a.y) + u2 * (t.c.y - t.a.y);
    out[i * 3] = (x - cx) * s; out[i * 3 + 1] = -(y - cy) * s; out[i * 3 + 2] = (R() - 0.5) * 0.12;
  }
  return out;
}

/**
 * particles: a swarm that gathers into a shape (default the V_ monogram) and can scatter again.
 * opts: count=9000, shape='monogram' | 'wordmark' | svg url, width=2.6, seed=3, size=2.2
 * set({ position, rotation, scale, visible, time, assemble=1 (0 = cloud, 1 = shape), intensity=1, drift=1 })
 */
export async function particles(stage, opts = {}) {
  const R = rng(opts.seed ?? 3);
  const n = opts.count ?? 9000;
  const src = opts.shape && opts.shape.endsWith('.svg') ? opts.shape : asset(`../../brand/logo/${opts.shape ?? 'monogram'}.svg`);
  const svg = await svgShapes(src);
  const target = samplePoints(svg, n, opts.width ?? 2.0, R);
  const start = new Float32Array(n * 3), rnd = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    // start in a wide flattened shell around the shape
    const th = R() * Math.PI * 2, ph = Math.acos(2 * R() - 1), rad = 3.5 + R() * 6;
    start[i * 3] = Math.sin(ph) * Math.cos(th) * rad * 1.3;
    start[i * 3 + 1] = Math.sin(ph) * Math.sin(th) * rad;
    start[i * 3 + 2] = Math.cos(ph) * rad * 0.8 - 1;
    rnd[i * 4] = R(); rnd[i * 4 + 1] = R(); rnd[i * 4 + 2] = R(); rnd[i * 4 + 3] = R();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(target, 3));
  geo.setAttribute('aStart', new THREE.BufferAttribute(start, 3));
  geo.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 4));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    uniforms: { uTime: { value: 0 }, uAsm: { value: 1 }, uI: { value: 1 }, uDrift: { value: 1 }, uSize: { value: opts.size ?? 4.0 }, uH: { value: stage.H },
      cA: { value: C(BRAND.ivory) }, cB: { value: C(BRAND.lavender) }, cC: { value: C(BRAND.purple) } },
    vertexShader: /* glsl */ `
      attribute vec3 aStart; attribute vec4 aRnd; uniform float uTime, uAsm, uDrift, uSize, uH; varying vec3 vCol; varying float vA;
      uniform vec3 cA, cB, cC;
      void main(){
        float d = aRnd.x * 0.45;                                  // per-particle delay
        float k = clamp((uAsm - d) / (1.0 - d * 0.9), 0.0, 1.0);
        k = 1.0 - pow(1.0 - k, 4.0);                              // land: fast in, long settle
        vec3 swirl = vec3(sin(uTime*0.6 + aRnd.y*6.28), cos(uTime*0.5 + aRnd.z*6.28), sin(uTime*0.4 + aRnd.w*6.28));
        vec3 p = mix(aStart + swirl * 0.6 * uDrift, position + swirl * 0.012 * uDrift, k);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * (0.6 + aRnd.w) * (uH / 1920.0) * (10.0 / -mv.z);
        vCol = aRnd.y < 0.6 ? cA : (aRnd.y < 0.85 ? cB : cC);
        vA = mix(0.35, 1.0, k);
      }`,
    fragmentShader: `uniform float uI; varying vec3 vCol; varying float vA;
      void main(){ vec2 c = gl_PointCoord - 0.5; float r = dot(c,c); if (r > 0.25) discard;
        float a = exp(-r * 18.0); gl_FragColor = vec4(vCol * (0.9 + a * 0.8) * uI, a * vA); }`,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  const defaults = { position: [0, 0, 0], rotation: [0, 0, 0], scale: 1, visible: true, time: 0, assemble: 1, intensity: 1, drift: 1 };
  return part(pts, defaults, (prm, obj) => {
    placeObject(obj, prm);
    mat.uniforms.uTime.value = prm.time;
    mat.uniforms.uAsm.value = prm.assemble;
    mat.uniforms.uI.value = prm.intensity;
    mat.uniforms.uDrift.value = prm.drift;
  });
}
