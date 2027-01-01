// Penampil model untuk pemeriksaan visual: /viewer.html?v=0 (kendaraan) atau ?arena=x,y,z,tx,ty,tz
import * as THREE from 'three';
import '@fontsource/bungee/latin-400.css';
import { Arena } from '../src/core/arena';
import { VEHICLES } from '../src/core/defs';
import { ArenaView, Sky } from '../src/view/arenaView';
import { buildSigns, retro, signMat, worldMat } from '../src/view/materials';
import { buildPickups, buildProjectiles, buildVehicle, buildWheel, wheelViewX } from '../src/view/vehicles';
const q = new URLSearchParams(location.search);
await document.fonts.load('40px Bungee');
buildSigns();
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setSize(innerWidth, innerHeight);
document.body.append(r.domElement);
r.shadowMap.enabled = true;
retro.uRetro.value = q.has('retro') ? 1 : 0;
const scene = new THREE.Scene();
const sun = new THREE.DirectionalLight(0xffd9a0, 3.1);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
scene.add(sun, sun.target, new THREE.HemisphereLight(0xa8c8e8, 0x8a7a58, 1.9));
const cam = new THREE.PerspectiveCamera(q.has('arena') ? 60 : 30, innerWidth / innerHeight, 0.1, 900);
if (q.has('arena')) {
  const a = new Arena();
  const v = new ArenaView(a);
  const sky = new Sky();
  scene.add(v.group, sky.group);
  scene.fog = new THREE.Fog(0xf2c795, 60, 330);
  const n = q.get('arena')!.split(',').map(Number);
  cam.position.set(n[0], n[1], n[2]);
  cam.lookAt(n[3], n[4], n[5]);
  sky.group.position.copy(cam.position);
  sun.position.set(n[3] - 40, 62, n[5] + 60);
  sun.target.position.set(n[3], 0, n[5]);
  const c = sun.shadow.camera;
  c.left = c.bottom = -70; c.right = c.top = 70; c.far = 220;
} else {
  scene.background = new THREE.Color(q.has('icon') ? 0xffc914 : 0x8fa7b0);
  const back = q.has('back');
  const show = (mb: ReturnType<typeof buildVehicle>, x: number, y: number, z: number, yaw: number): THREE.Group => {
    const g = new THREE.Group();
    const b = new THREE.Mesh(mb.geometry(), worldMat);
    b.castShadow = b.receiveShadow = true;
    g.add(b);
    const s = mb.signGeometry();
    if (s) g.add(new THREE.Mesh(s, signMat));
    g.position.set(x, y, z);
    g.rotation.y = yaw;
    scene.add(g);
    return g;
  };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: q.has('icon') ? 0xd7263d : 0x77766f }));
  floor.receiveShadow = true;
  scene.add(floor);
  const wheel = buildWheel().geometry();
  let tri = 0;
  if (q.has('items')) {
    buildProjectiles().forEach((m, i) => show(m, -3.5 + i * 1.4, 0.8, 0, 0.6));
    buildPickups().forEach((m, i) => show(m, -3.2 + i * 1.6, 0.9, -3, 0.5));
    cam.position.set(0, 3, 9);
    cam.lookAt(0, 0.8, -1);
  } else {
    const xs = [-6.6, -3.3, 0.3, 4.6, 8.6];
    VEHICLES.forEach((d, i) => {
      if (q.has('icon') && i !== 0) return;
      const mb = buildVehicle(i, Number(q.get('l') ?? 0));
      tri += mb.triangles;
      const g = show(mb, xs[i], d.ride, 0, back ? Math.PI + 0.5 : 0.5);
      for (const z of [d.wheelF, d.wheelB]) for (const s of i === 1 && z > 0 ? [0] : [-1, 1]) {
        const w = new THREE.Mesh(wheel, worldMat);
        w.scale.set(0.26, d.wheelR, d.wheelR);
        w.position.set(wheelViewX(d) * s, d.wheelR - d.ride, z);
        w.castShadow = true;
        g.add(w);
      }
    });
    const f = q.get('f');
    if (f) { const k = xs[Number(f)]; cam.position.set(k, 3.2, 11 + VEHICLES[Number(f)].hl * 1.4); cam.lookAt(k, 1, 0); } else { cam.position.set(1, 5.4, 21); cam.lookAt(1, 1.1, 0); }
  }
  console.log('segitiga kendaraan', tri);
  sun.position.set(-10, 16, 14);
  const c = sun.shadow.camera;
  c.left = c.bottom = -14; c.right = c.top = 14;
}
r.render(scene, cam);
console.log('SIAP', r.info.render.calls, r.info.render.triangles);
document.title = 'siap';
