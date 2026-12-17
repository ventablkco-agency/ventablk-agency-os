// Brand objects: the monogram, the wordmark and the cursor bar. Built from the real logo files in /brand/logo.
import { THREE, asset, svgShapes, extrudeSvg, material, part, placeObject, BRAND } from '../vb3d.js';
import { RoundedBoxGeometry } from '../vendor/three/addons/geometries/RoundedBoxGeometry.js';

const LOGO = (name) => asset(`../../brand/logo/${name}.svg`);

/**
 * monogram: the V_ mark, extruded. The V and the bar are separate meshes, so the bar can glow or move.
 * opts: material 'glass'|'chrome'|'ivory'|'black' (default glass), barMaterial 'light'|same as V, width=2, depth=0.42
 * set({ position, rotation, scale, visible, glow=0 (bar light 0..1+), barOffset=[0,0,0], barScaleX=1, opacity=1 })
 */
export async function monogram(stage, opts = {}) {
  const svg = await svgShapes(LOGO('monogram'));
  const parts = extrudeSvg(svg, { width: opts.width ?? 2, depth: opts.depth ?? 0.42, bevel: opts.bevel ?? 0.05 });
  const group = new THREE.Group();
  const vMat = material(opts.material ?? 'glass', opts.materialOpts);
  const barSolid = material(opts.barMaterial === 'light' ? 'ivory' : (opts.material ?? 'glass'), opts.materialOpts);
  const barLight = material('light', { color: opts.barColor ?? BRAND.ivory, intensity: 1 });
  let v, bar, barPivot = new THREE.Group();
  for (const p of parts) {
    if (p.isRect) {
      p.geo.computeBoundingBox();
      const c = p.geo.boundingBox.getCenter(new THREE.Vector3());
      p.geo.translate(-c.x, -c.y, -c.z);
      bar = new THREE.Mesh(p.geo, barSolid);
      barPivot.position.copy(c);
      barPivot.add(bar);
      barPivot.userData.home = c.clone();
    } else {
      v = new THREE.Mesh(p.geo, vMat);
      group.add(v);
    }
  }
  group.add(barPivot);
  const defaults = { position: [0, 0, 0], rotation: [0, 0, 0], scale: 1, visible: true, glow: 0, barOffset: [0, 0, 0], barScaleX: 1, vVisible: true };
  return part(group, defaults, (prm, obj) => {
    placeObject(obj, prm);
    v.visible = prm.vVisible;
    barPivot.position.copy(barPivot.userData.home).add(new THREE.Vector3(...prm.barOffset));
    barPivot.scale.set(prm.barScaleX, 1, 1);
    // glow > 0 swaps the bar to self-lit light; values above ~0.4 bloom
    if (prm.glow > 0) {
      bar.material = barLight;
      barLight.color.set(opts.barColor ?? BRAND.ivory).multiplyScalar(0.85 + prm.glow * 0.65);
    } else bar.material = barSolid;
  });
}

/**
 * wordmark: "ventablk.co" extruded, with its bar.
 * set({ position, rotation, scale, visible, reveal=1 (0..1 left-to-right clip), barX=1 (0 = bar at the left edge, 1 = home under .co), glow=0 })
 * The reveal edge rides the bar: animate reveal and barX together for the sting.
 */
export async function wordmark(stage, opts = {}) {
  const svg = await svgShapes(LOGO('wordmark'));
  const width = opts.width ?? 4.4;
  const parts = extrudeSvg(svg, { width, depth: opts.depth ?? 0.32, bevel: opts.bevel ?? 0.028, curveSegments: 14 });
  const group = new THREE.Group();
  const clip = new THREE.Plane(new THREE.Vector3(-1, 0, 0), width / 2);
  const lettersMat = material(opts.material ?? 'chrome', opts.materialOpts);
  lettersMat.clippingPlanes = [clip];
  const barLight = material('light', { color: BRAND.ivory, intensity: 1 });
  const barSolid = material(opts.barMaterial ?? 'ivory');
  let letters, bar, barHome, barW;
  for (const p of parts) {
    if (p.isRect) {
      p.geo.computeBoundingBox();
      const bb = p.geo.boundingBox;
      barHome = bb.getCenter(new THREE.Vector3());
      barW = bb.max.x - bb.min.x;
      p.geo.translate(-barHome.x, -barHome.y, -barHome.z);
      bar = new THREE.Mesh(p.geo, barSolid);
      group.add(bar);
    } else {
      letters = new THREE.Mesh(p.geo, lettersMat);
      group.add(letters);
    }
  }
  const left = -width / 2 - barW / 2; // bar fully left of the mark
  const defaults = { position: [0, 0, 0], rotation: [0, 0, 0], scale: 1, visible: true, reveal: 1, barX: 1, glow: 0 };
  return part(group, defaults, (prm, obj) => {
    placeObject(obj, prm);
    obj.updateMatrixWorld(true);
    // reveal: clip plane in world space at the reveal edge
    const edgeLocal = -width / 2 + prm.reveal * width;
    const n = new THREE.Vector3(-1, 0, 0).applyQuaternion(obj.getWorldQuaternion(new THREE.Quaternion()));
    const pt = new THREE.Vector3(edgeLocal, 0, 0).applyMatrix4(obj.matrixWorld);
    clip.setFromNormalAndCoplanarPoint(n, pt);
    letters.visible = prm.reveal > 0.0005;
    bar.position.set(left + (barHome.x - left) * prm.barX, barHome.y, barHome.z);
    if (prm.glow > 0) { bar.material = barLight; barLight.color.set(BRAND.ivory).multiplyScalar(0.85 + prm.glow * 0.65); }
    else bar.material = barSolid;
  });
}

/**
 * cursorBar: the brand's one idea (an underline and a typing cursor) as a physical light object.
 * set({ position, rotation, scale, visible, length=1, glow=1, blink=1 (0 hides), trail=0 (0..1 streak behind it), color })
 */
export async function cursorBar(stage, opts = {}) {
  const h = opts.height ?? 0.2, d = opts.depth ?? 0.2;
  const group = new THREE.Group();
  const core = new THREE.Mesh(new RoundedBoxGeometry(1, h, d, 4, Math.min(h, d) * 0.35), material('light', { color: opts.color ?? BRAND.ivory, intensity: 1.4 }));
  group.add(core);
  // trail: a plane with a horizontal fade, additive, extends to the left of the bar
  const trailMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    uniforms: { uColor: { value: new THREE.Color(opts.trailColor ?? BRAND.purple) }, uAmt: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform vec3 uColor; uniform float uAmt; varying vec2 vUv;
      void main(){ float a = pow(vUv.x, 2.2) * (1.0 - pow(abs(vUv.y-0.5)*2.0, 2.0)); gl_FragColor = vec4(uColor * 1.4, a * uAmt); }`,
  });
  const trail = new THREE.Mesh(new THREE.PlaneGeometry(1, h * 0.9), trailMat);
  group.add(trail);
  const defaults = { position: [0, 0, 0], rotation: [0, 0, 0], scale: 1, visible: true, length: 1, glow: 1, blink: 1, trail: 0, trailLength: 4, color: opts.color ?? BRAND.ivory };
  return part(group, defaults, (prm, obj) => {
    placeObject(obj, prm);
    core.scale.set(prm.length, 1, 1);
    core.visible = prm.blink > 0.5;
    core.material.color.set(prm.color).multiplyScalar(0.85 + prm.glow * 0.75);
    trail.visible = prm.trail > 0.001;
    trail.scale.set(prm.trailLength, 1, 1);
    trail.position.set(-prm.length / 2 - prm.trailLength / 2, 0, 0);
    trailMat.uniforms.uAmt.value = prm.trail;
  });
}
