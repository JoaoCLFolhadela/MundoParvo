/*
 * The five craft of the climb, built here in 3D from their shapes and paintwork (no model files to fetch).
 * Each stands upright, centred, and about 100 units in its longest side.
 */
import * as THREE from 'three';
import { seeded } from '../clouds';

export interface Model {
  group: THREE.Group;
  /** What moves of itself: propellers, flames. `time` in seconds */
  tick?: (time: number) => void;
}

type G = THREE.BufferGeometry;
const V = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);

function mat(color: THREE.ColorRepresentation, roughness = 0.7, metalness = 0, map?: THREE.Texture) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, map: map ?? null });
}

/** A picture painted on a canvas, to wrap round a shape */
function painted(w: number, h: number, paint: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  paint(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function add(to: THREE.Object3D, geometry: G, material: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  to.add(mesh);
  return mesh;
}

/** A round bar from one point to another: struts, ropes and wires */
function rod(to: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, r: number, material: THREE.Material) {
  const mesh = add(to, new THREE.CylinderGeometry(r, r, a.distanceTo(b), 6), material);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(V(0, 1), b.clone().sub(a).normalize());
  return mesh;
}

/** A shape turned on a lathe, from [radius, height] points bottom to top. The texture's v follows the height */
function turned(points: [number, number][], segments = 48) {
  const g = new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments);
  const lo = points[0][1];
  const span = points[points.length - 1][1] - lo;
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setY(i, (pos.getY(i) - lo) / span);
  return g;
}

/** The Montgolfiers' balloon: blue paper painted with gold, a wicker gallery round its mouth and a fire in it */
function balloon(): Model {
  const group = new THREE.Group();
  const skin = painted(1024, 512, (g) => {
    const gold = '#e9bd52';
    g.fillStyle = '#1f3f8f';
    g.fillRect(0, 0, 1024, 512);
    // The canvas's top is the balloon's crown
    for (let i = 0; i < 16; i++) {
      g.fillStyle = i % 2 ? '#00000022' : '#ffffff10';
      g.fillRect(i * 64, 0, 64, 512);
      g.fillStyle = '#e9bd5277';
      g.fillRect(i * 64 - 1, 0, 3, 512);
    }
    const band = (y: number, h: number) => {
      g.fillStyle = gold;
      g.fillRect(0, y, 1024, h);
    };
    band(62, 8);
    band(150, 12);
    band(318, 12);
    band(452, 16);
    g.fillStyle = gold;
    g.strokeStyle = gold;
    g.lineWidth = 5;
    for (let i = 0; i < 16; i++) {
      const x = i * 64 + 32;
      // Fleurs-de-lis under the crown
      g.beginPath();
      g.ellipse(x, 100, 6, 20, 0, 0, Math.PI * 2);
      g.ellipse(x - 13, 112, 5, 13, -0.8, 0, Math.PI * 2);
      g.ellipse(x + 13, 112, 5, 13, 0.8, 0, Math.PI * 2);
      g.fill();
      g.fillRect(x - 12, 122, 24, 6);
      // Swags of drapery above the mouth
      g.beginPath();
      g.arc(x, 330, 30, 0, Math.PI);
      g.fillStyle = '#a32c33';
      g.fill();
      g.stroke();
      g.fillStyle = gold;
    }
    // Suns round the middle, a smaller medallion between each two
    for (let i = 0; i < 8; i++) {
      const x = i * 128 + 64;
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        const far = k % 2 ? 46 : 62;
        g.beginPath();
        g.moveTo(x + Math.cos(a - 0.14) * 26, 234 + Math.sin(a - 0.14) * 26);
        g.lineTo(x + Math.cos(a) * far, 234 + Math.sin(a) * far);
        g.lineTo(x + Math.cos(a + 0.14) * 26, 234 + Math.sin(a + 0.14) * 26);
        g.fill();
      }
      g.beginPath();
      g.arc(x, 234, 28, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#8d6420';
      g.beginPath();
      g.arc(x, 234, 19, 0, Math.PI * 2);
      g.stroke();
      g.strokeStyle = gold;
      g.beginPath();
      g.arc(x + 64, 234, 17, 0, Math.PI * 2);
      g.stroke();
    }
  });
  add(group, turned([[8, -23], [12, -18], [19, -9], [25, 2], [28, 14], [27, 26], [22, 37], [13, 45], [5, 49], [0.01, 50]], 64), mat('#fff', 0.62, 0.05, skin));
  const gold = mat('#d9ac45', 0.4, 0.55);
  add(group, new THREE.SphereGeometry(2.2, 16, 12), gold, 0, 50.5);
  const wicker = painted(256, 64, (g) => {
    g.fillStyle = '#7a5226';
    g.fillRect(0, 0, 256, 64);
    for (let y = 0; y < 64; y += 8) {
      for (let x = (y / 8) % 2 ? 0 : 8; x < 256; x += 16) {
        g.fillStyle = '#c29152';
        g.fillRect(x, y + 1, 9, 6);
      }
    }
  });
  const basket = mat('#fff', 0.9, 0, wicker);
  basket.side = THREE.DoubleSide;
  add(group, new THREE.CylinderGeometry(14, 13, 8, 40, 1, true), basket, 0, -35);
  for (const y of [-31, -39]) add(group, new THREE.TorusGeometry(y === -31 ? 14 : 13, 0.9, 8, 48), gold, 0, y).rotation.x = Math.PI / 2;
  const rope = mat('#8b7350', 0.9);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    rod(group, V(Math.cos(a) * 12, -18, Math.sin(a) * 12), V(Math.cos(a) * 14, -31, Math.sin(a) * 14), 0.35, rope);
  }
  // The iron basket where straw burned, hung under the mouth
  const iron = mat('#2a2522', 0.6, 0.5);
  add(group, new THREE.CylinderGeometry(4, 2.6, 4, 12, 1, true), iron, 0, -31);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    rod(group, V(Math.cos(a) * 4, -29, Math.sin(a) * 4), V(Math.cos(a) * 8, -23, Math.sin(a) * 8), 0.3, iron);
  }
  const fire = flame(4.2, -11);
  fire.group.position.y = -30;
  group.add(fire.group);
  // Two men in the gallery
  for (const [x, coat] of [[-11, '#8f2f2f'], [11, '#2f4a3a']] as const) {
    add(group, new THREE.CapsuleGeometry(2.1, 5, 4, 10), mat(coat, 0.8), x, -31, 5);
    add(group, new THREE.SphereGeometry(1.7, 12, 10), mat('#d9a988', 0.8), x, -25.5, 5);
  }
  group.position.y = -5;
  return { group: wrap(group), tick: fire.tick };
}

/** An unmanned balloon of the 1890s: varnished skin under a net, and a wicker cage of recording instruments */
function sounding(): Model {
  const group = new THREE.Group();
  const skin = painted(512, 256, (g) => {
    g.fillStyle = '#e8dcbc';
    g.fillRect(0, 0, 512, 256);
    const r = seeded(4391);
    for (let i = 0; i < 24; i++) {
      g.fillStyle = `rgba(150,112,60,${0.04 + r() * 0.1})`;
      g.fillRect((i * 512) / 24, 0, 512 / 24, 256);
      g.fillStyle = '#8a6c3f55';
      g.fillRect((i * 512) / 24, 0, 1.5, 256);
    }
  });
  const profile: [number, number][] = [[3, -6], [9, -2], [17, 6], [23, 16], [24.5, 27], [22, 37], [15, 45], [7, 49], [0.01, 50]];
  const skinMat = mat('#fff', 0.38, 0.05, skin);
  add(group, turned(profile, 56), skinMat);
  const cord = mat('#5d4a30', 0.9);
  // The net: cords spiralling both ways over the crown, gathered to a hoop below
  const hoop = -20;
  for (let i = 0; i < 16; i++) {
    for (const way of [-1, 1]) {
      const points = profile.slice(2).map(([r, y], k) => {
        const a = (i / 16) * Math.PI * 2 + way * k * 0.2;
        return V(Math.cos(a) * (r + 0.35), y, Math.sin(a) * (r + 0.35));
      });
      add(group, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 40, 0.17, 4), cord);
      rod(group, points[0], V(Math.cos((i / 16) * Math.PI * 2) * 6, hoop, Math.sin((i / 16) * Math.PI * 2) * 6), 0.17, cord);
    }
  }
  const wood = mat('#8a5f31', 0.85);
  add(group, new THREE.TorusGeometry(6, 0.7, 8, 32), wood, 0, hoop).rotation.x = Math.PI / 2;
  // The cage, hung on four lines so that nothing knocks the instruments
  const corner = (i: number, y: number) => V(i & 1 ? 5.5 : -5.5, y, i & 2 ? 5.5 : -5.5);
  for (let i = 0; i < 4; i++) {
    rod(group, corner(i, -35), V(corner(i, 0).x * 0.75, hoop, corner(i, 0).z * 0.75), 0.25, cord);
    rod(group, corner(i, -35), corner(i, -46), 0.6, wood);
  }
  for (const y of [-35, -46]) {
    for (const [a, b] of [[0, 1], [1, 3], [3, 2], [2, 0]]) rod(group, corner(a, y), corner(b, y), 0.6, wood);
  }
  rod(group, corner(0, -35), corner(1, -46), 0.3, wood);
  rod(group, corner(1, -35), corner(0, -46), 0.3, wood);
  const brass = mat('#c99b45', 0.3, 0.65);
  add(group, new THREE.CylinderGeometry(2.8, 2.8, 8, 20), brass, -1, -41);
  add(group, new THREE.CylinderGeometry(3, 3, 0.8, 20), mat('#3a2f22', 0.6), -1, -36.8);
  add(group, new THREE.BoxGeometry(3.6, 5, 3.6), mat('#6e3f22', 0.7), 3, -42.5, 1.5);
  return { group: wrap(group) };
}

/** A wing: a thin sheet of muslin over ribs, humped towards its leading edge */
function wing(span: number, chord: number, cloth: THREE.Material) {
  const g = new THREE.PlaneGeometry(span, chord, 1, 8);
  g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = 0.5 - pos.getZ(i) / chord;
    pos.setY(i, Math.sin(Math.PI * u ** 1.5) * chord * 0.11);
  }
  g.computeVertexNormals();
  return new THREE.Mesh(g, cloth);
}

/** The Wright Flyer: two wings, the elevator out in front, rudders behind, two pushing propellers and a man lying prone */
function flyer(): Model {
  const group = new THREE.Group();
  const muslin = painted(1024, 128, (g) => {
    g.fillStyle = '#eee3c6';
    g.fillRect(0, 0, 1024, 128);
    g.fillStyle = '#9c845655';
    for (let x = 0; x <= 1024; x += 32) g.fillRect(x - 2, 0, 4, 128);
    g.fillStyle = '#8a6f43';
    g.fillRect(0, 0, 1024, 5);
    g.fillRect(0, 123, 1024, 5);
  });
  const cloth = mat('#fff', 0.85, 0, muslin);
  cloth.side = THREE.DoubleSide;
  const wood = mat('#9a7442', 0.7);
  const wire = mat('#4c4a46', 0.5, 0.6);
  const sheet = (span: number, chord: number, x: number, y: number, z: number) => {
    const w = wing(span, chord, cloth);
    w.position.set(x, y, z);
    group.add(w);
  };
  // Front is +z
  sheet(100, 17, 0, -7, 0);
  sheet(100, 17, 0, 9, 0);
  const posts = [-47, -32, -17, -5, 5, 17, 32, 47];
  for (const x of posts) for (const z of [6.5, -5.5]) rod(group, V(x, -7, z), V(x, 9.5, z), 0.45, wood);
  for (let i = 0; i + 1 < posts.length; i++) {
    for (const z of [6.5, -5.5]) {
      rod(group, V(posts[i], -7, z), V(posts[i + 1], 9, z), 0.12, wire);
      rod(group, V(posts[i], 9, z), V(posts[i + 1], -7, z), 0.12, wire);
    }
  }
  // The elevator, and the skids that carry it
  sheet(30, 6, 0, -3, 30);
  sheet(30, 6, 0, 3, 30);
  for (const x of [-9, 9]) {
    rod(group, V(x, -15, -2), V(x, -14, 24), 0.55, wood);
    rod(group, V(x, -14, 24), V(x, -3, 33), 0.5, wood);
    rod(group, V(x, -3, 30), V(x, 3, 30), 0.35, wood);
    rod(group, V(x, -7, 6.5), V(x, 3, 30), 0.3, wood);
    rod(group, V(x, -15, -2), V(x, -7, -5.5), 0.45, wood);
    rod(group, V(x, -14, 16), V(x, -7, 6.5), 0.45, wood);
  }
  // Twin rudders
  for (const x of [-4, 4]) {
    add(group, new THREE.BoxGeometry(0.3, 17, 6), mat('#e9ddbf', 0.85), x, 1, -28);
    rod(group, V(x, 9, -5.5), V(x, 7, -28), 0.3, wood);
    rod(group, V(x, -7, -5.5), V(x, -5, -28), 0.3, wood);
  }
  add(group, new THREE.BoxGeometry(7, 4.5, 6), mat('#4a4743', 0.45, 0.7), 8, -4, 0);
  for (let i = 0; i < 4; i++) add(group, new THREE.CylinderGeometry(1, 1, 2.4, 10), mat('#77726a', 0.4, 0.7), 5.5 + i * 1.7, -0.8, 0);
  // The pilot
  add(group, new THREE.CapsuleGeometry(2.3, 7, 4, 10), mat('#3f3a37', 0.85), -5, -4.3, 0).rotation.x = Math.PI / 2;
  add(group, new THREE.SphereGeometry(1.9, 14, 10), mat('#d9a988', 0.8), -5, -3, 7);
  add(group, new THREE.SphereGeometry(2.05, 14, 10, 0, Math.PI * 2, 0, 1.4), mat('#55483a', 0.9), -5, -2.7, 6.8);
  const blade = mat('#8b6236', 0.55);
  const props = [-18, 18].map((x) => {
    rod(group, V(x, 1, -2), V(x, 1, -11), 0.7, wire);
    rod(group, V(x, -7, -5.5), V(x, 1, -10), 0.35, wood);
    rod(group, V(x, 9, -5.5), V(x, 1, -10), 0.35, wood);
    const prop = new THREE.Group();
    prop.position.set(x, 1, -11.5);
    for (const s of [-1, 1]) {
      const b = add(prop, new THREE.SphereGeometry(1, 12, 10), blade, 0, s * 6.2);
      b.scale.set(1.7, 6.2, 0.35);
      b.rotation.y = s * 0.35;
    }
    group.add(prop);
    return prop;
  });
  return { group: wrap(group), tick: (time) => props.forEach((p, i) => { p.rotation.z = (i ? -1 : 1) * time * 9; }) };
}

/** A flat fin from its outline in [out, up], standing out from a body of radius r at angle a */
function fin(to: THREE.Object3D, outline: [number, number][], thick: number, material: THREE.Material, r: number, a: number) {
  const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false });
  g.translate(r, 0, -thick / 2);
  const mesh = add(to, g, material);
  mesh.rotation.y = a;
  return mesh;
}

/** A paint job in quarters round a body: rows from the top, each a height in 0..1 and which quarters are black */
function quarters(rows: [number, number, string][], extra?: (g: CanvasRenderingContext2D) => void) {
  return painted(512, 1024, (g) => {
    g.fillStyle = '#ece9e1';
    g.fillRect(0, 0, 512, 1024);
    g.fillStyle = '#1b1b1d';
    for (const [from, to, q] of rows) {
      for (let i = 0; i < 4; i++) if (q[i] === '1') g.fillRect(i * 128, (1 - to) * 1024, 128, (to - from) * 1024);
    }
    extra?.(g);
  });
}

/** Germany's V-2, in the black and white of the test firings, so that its turning could be seen */
function v2(): Model {
  const group = new THREE.Group();
  const paint = quarters([[0.04, 0.27, '1010'], [0.27, 0.46, '0101'], [0.6, 0.72, '1010'], [0.9, 1, '1111']]);
  add(group, turned([[4.2, -43], [5.4, -36], [6.6, -24], [7, -8], [6.9, 6], [6.1, 20], [4.6, 32], [2.6, 42], [0.7, 48], [0.01, 50]]), mat('#fff', 0.45, 0.2, paint));
  const white = mat('#e7e4dc', 0.5, 0.2);
  const black = mat('#222224', 0.5, 0.2);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.3;
    fin(group, [[-1.6, -20], [2.4, -30], [7.4, -38], [8.2, -48], [2.6, -48], [-1.8, -43]], 0.8, i % 2 ? white : black, 5.6, a);
  }
  add(group, new THREE.CylinderGeometry(3.6, 4.1, 3, 24, 1, true), mat('#3a3733', 0.4, 0.7), 0, -44.5);
  const fire = flame(3.6, 34);
  fire.group.position.y = -45;
  group.add(fire.group);
  return { group: wrap(group), tick: fire.tick };
}

/** NASA's Saturn V with Apollo on top: three stages, the lunar craft's housing, the capsule and its escape rocket */
function saturn(): Model {
  const group = new THREE.Group();
  const letters = (g: CanvasRenderingContext2D, text: string, x: number, y: number, size: number) => {
    g.fillStyle = '#b3242b';
    g.font = `bold ${size}px Arial, sans-serif`;
    g.textAlign = 'center';
    [...text].forEach((c, i) => g.fillText(c, x, y + i * size * 1.02));
  };
  const stage = (lo: number, hi: number, r0: number, r1: number, map: THREE.Texture) => add(group, turned([[r0, lo], [r1, hi]], 48), mat('#fff', 0.5, 0.15, map));
  // First stage
  stage(-44, -13, 5.2, 5.2, quarters([[0, 0.22, '1010'], [0.22, 0.36, '0101'], [0.88, 1, '1111']], (g) => {
    for (const x of [192, 448]) letters(g, 'USA', x, 380, 82);
  }));
  // Second, with its ringed skirt
  stage(-13, 13, 5.2, 5.2, quarters([[0, 0.05, '1111'], [0.05, 0.2, '1010']], (g) => {
    for (const x of [64, 320]) letters(g, 'UNITED STATES', x, 250, 40);
  }));
  stage(13, 18, 5.2, 3.5, quarters([[0, 1, '1010']]));
  stage(18, 29, 3.5, 3.5, quarters([[0.86, 1, '1111']]));
  stage(29, 36.5, 3.5, 2.1, quarters([]));
  stage(36.5, 41, 2.1, 2.1, quarters([[0.42, 0.62, '0100']]));
  stage(41, 44, 2.1, 0.55, quarters([]));
  const dark = mat('#35332f', 0.45, 0.7);
  for (const y of [-13, 13, 18, 29]) add(group, new THREE.TorusGeometry(y > 13 ? 3.55 : 5.2, 0.22, 6, 48), mat('#b9b5ad', 0.4, 0.5), 0, y).rotation.x = Math.PI / 2;
  // Escape tower and rocket
  const red = mat('#c9c5bc', 0.5, 0.4);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    rod(group, V(Math.cos(a) * 0.8, 43.5, Math.sin(a) * 0.8), V(Math.cos(a) * 0.45, 47, Math.sin(a) * 0.45), 0.14, red);
  }
  add(group, new THREE.CylinderGeometry(0.55, 0.55, 4.5, 12), mat('#ece9e1', 0.5), 0, 49.2);
  add(group, new THREE.ConeGeometry(0.55, 1.4, 12), dark, 0, 52.1);
  // Fins on their fairings, and the five engines
  const white = mat('#e7e4dc', 0.5, 0.2);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    add(group, new THREE.ConeGeometry(2, 11, 20), white, Math.cos(a) * 4.6, -40, -Math.sin(a) * 4.6);
    fin(group, [[0, -36], [4.4, -44], [4.4, -47], [0, -45.5]], 0.5, i % 2 ? white : dark, 5.8, a);
  }
  const bell = turned([[2, -49], [1.55, -47.4], [1, -45.6], [0.8, -44]], 20);
  const bellMat = mat('#57524b', 0.35, 0.75);
  bellMat.side = THREE.DoubleSide;
  for (const [x, z] of [[0, 0], [3.6, 3.6], [-3.6, 3.6], [3.6, -3.6], [-3.6, -3.6]]) add(group, bell, bellMat, x, 0, z);
  const fire = flame(5.6, 42);
  fire.group.position.y = -48.5;
  group.add(fire.group);
  group.position.y = -2;
  return { group: wrap(group), tick: fire.tick };
}

/** A fire pointing down from where it is put (or up, with a negative length) */
function flame(r: number, length: number) {
  const group = new THREE.Group();
  const layer = (rr: number, len: number, inner: string, outer: string) => {
    const g = new THREE.CylinderGeometry(rr, rr * 0.25, Math.abs(len), 24, 12, true);
    g.translate(0, -Math.abs(len) / 2, 0);
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.NormalBlending,
      uniforms: { a: { value: new THREE.Color(inner) }, b: { value: new THREE.Color(outer) } },
      vertexShader: 'varying vec2 vUv; varying float vFace; void main() { vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vFace = abs(dot(normalize(normalMatrix * normal), normalize(-p.xyz))); gl_Position = projectionMatrix * p; }',
      fragmentShader: 'uniform vec3 a; uniform vec3 b; varying vec2 vUv; varying float vFace; void main() { float along = 1.0 - vUv.y; gl_FragColor = vec4(mix(a, b, smoothstep(0.0, 0.8, along)), pow(1.0 - along, 1.4) * smoothstep(0.0, 0.8, vFace)); \n#include <colorspace_fragment>\n }',
    });
    const mesh = new THREE.Mesh(g, m);
    if (len < 0) mesh.rotation.x = Math.PI;
    group.add(mesh);
  };
  layer(r, length, '#ffd774', '#ff5a1f');
  layer(r * 0.55, length * 0.55, '#ffffff', '#ffd062');
  return {
    group,
    tick: (time: number) => group.scale.set(1 + 0.08 * Math.sin(time * 37), 1 + 0.11 * Math.sin(time * 29) + 0.06 * Math.sin(time * 53), 1 + 0.08 * Math.sin(time * 41)),
  };
}

/** So that a craft's own offset stays put when the whole is moved and turned */
function wrap(inner: THREE.Group) {
  const outer = new THREE.Group();
  outer.add(inner);
  return outer;
}

/** In STEP_IDS order, by id */
export const MODELS: Record<string, () => Model> = { balloon, sounding, wright: flyer, v2, saturn };
