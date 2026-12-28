/*
 * Draws the craft of the climb: all five over the sky as you go up, with cloud passing in front of them,
 * and one alone, to be turned by hand, on its card.
 */
import * as THREE from 'three';
import { STEPS } from '../ascent';
import { cloudPuffs, ramp, whiteOut } from '../clouds';
import { MODELS, type Model } from './models';

/** How each is first turned: [about its own upright, tipped towards us, leaned in the picture] */
const POSE: Record<string, [number, number, number]> = {
  balloon: [0.2, 0.12, 0.04],
  sounding: [0.5, 0.12, -0.04],
  wright: [-0.65, 0.42, 0.08],
  v2: [0.4, 0.18, -0.32],
  saturn: [0.7, 0.18, 0.3],
};
const FOV = 22;

function setUp(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight('#e6f1ff', '#54607a', 1.7));
  const sun = new THREE.DirectionalLight('#fff1d6', 2.4);
  sun.position.set(-1, 1.4, 1.2);
  const rim = new THREE.DirectionalLight('#9fd0ff', 1.3);
  rim.position.set(1.5, -0.3, -1);
  scene.add(sun, rim);
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 20000);
  let w = 0;
  let h = 0;
  return {
    renderer, scene, camera,
    /** One unit of the scene is one point of the screen, at the depth where the craft are */
    fit(width: number, height: number) {
      if (width === w && height === h) return;
      w = width;
      h = height;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = h / 2 / Math.tan((FOV * Math.PI) / 360);
      camera.updateProjectionMatrix();
    },
    dispose() {
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh || o instanceof THREE.Sprite)) return;
        if (o instanceof THREE.Mesh) o.geometry.dispose();
        for (const m of [o.material].flat() as (THREE.Material & { map?: THREE.Texture | null })[]) {
          m.map?.dispose();
          m.dispose();
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

/** `yaw` turns it about its own upright, after it has been posed */
function pose(model: Model, id: string, yaw: number) {
  const [about, tip, lean] = POSE[id];
  model.group.rotation.set(tip, 0, lean, 'ZXY');
  model.group.children[0].rotation.y = about + yaw;
}

export interface Sky {
  /** Put each craft that `at` places (its middle and size, in points from the top left), on a view this large */
  draw: (t: number, w: number, h: number, at: ({ x: number; y: number; size: number; u: number } | null)[]) => void;
  dispose: () => void;
}

export function makeSky(canvas: HTMLCanvasElement): Sky {
  const stage = setUp(canvas);
  const models = STEPS.map((s) => {
    const model = MODELS[s.id]();
    stage.scene.add(model.group);
    return model;
  });
  const textures = cloudPuffs().map((c) => {
    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  });
  /** A few clouds to each craft, between it and us */
  const near = STEPS.map((_, i) => Array.from({ length: 4 }, (__, k) => {
    const cloud = new THREE.Sprite(new THREE.SpriteMaterial({ map: textures[(i + k) % 4], transparent: true, depthWrite: false, depthTest: false }));
    cloud.renderOrder = 2;
    stage.scene.add(cloud);
    return cloud;
  }));
  let empty = false;
  return {
    draw(t, w, h, at) {
      const none = at.every((a) => !a);
      if (none && empty) return;
      empty = none;
      stage.fit(w, h);
      const time = performance.now() / 1000;
      // Plenty of cloud at first, the last wisps gone well before the sky is black
      const cloudy = 1 - ramp(0.5, 0.72, t);
      const white = whiteOut(t);
      models.forEach((model, i) => {
        const a = at[i];
        model.group.visible = !!a;
        near[i].forEach((c) => { c.visible = !!a && (cloudy > 0 || white > 0); });
        if (!a) return;
        const id = STEPS[i].id;
        const scale = a.size / 100;
        model.group.position.set(a.x - w / 2, h / 2 - a.y + Math.sin(time * 1.3 + i) * 4, 0);
        model.group.scale.setScalar(scale);
        pose(model, id, (a.u - 0.5) * 1.5 + Math.sin(time * 0.5 + i) * 0.12);
        model.tick?.(time);
        near[i].forEach((cloud, k) => {
          // The last is the mist round the craft itself, the others sweep down past it, faster than it goes
          const mist = k === 3;
          const fall = mist ? 0 : (a.u - 0.2 - k * 0.3) * h * 1.3;
          const x = model.group.position.x + (mist ? 0 : [-0.34, 0.36, -0.1][k] * a.size) + Math.sin(time * 0.4 + k * 2 + i) * 9;
          cloud.position.set(x, model.group.position.y - fall, a.size * 0.6);
          const wide = a.size * (mist ? 1.7 : 0.85 + k * 0.18);
          cloud.scale.set(wide, wide * (mist ? 1.1 : 0.7), 1);
          cloud.material.opacity = mist ? white * 0.85 : Math.max(cloudy, white) * 0.62;
        });
      });
      stage.renderer.render(stage.scene, stage.camera);
    },
    dispose: () => stage.dispose(),
  };
}

/** One craft on its own, slowly turning, or turned by dragging it */
export function makeViewer(canvas: HTMLCanvasElement, id: string) {
  const stage = setUp(canvas);
  const model = MODELS[id]();
  stage.scene.add(model.group);
  let yaw = 0;
  let held: number | null = null;
  let last = 0;
  let frame = 0;
  const down = (e: PointerEvent) => {
    held = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (held === null) return;
    yaw += (e.clientX - held) * 0.012;
    held = e.clientX;
  };
  const up = () => { held = null; };
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    stage.fit(w, h);
    if (held === null) yaw += Math.min(50, now - last) * 0.0005;
    last = now;
    // Room for its longest side, however it is turned
    model.group.scale.setScalar(Math.min(h, w * (id === 'wright' ? 0.8 : 1)) / 112);
    pose(model, id, yaw);
    model.tick?.(now / 1000);
    stage.renderer.render(stage.scene, stage.camera);
  };
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    canvas.removeEventListener('pointerdown', down);
    canvas.removeEventListener('pointermove', move);
    canvas.removeEventListener('pointerup', up);
    canvas.removeEventListener('pointercancel', up);
    stage.dispose();
  };
}
