import * as THREE from 'three';

const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const geo = new THREE.BufferGeometry();
// satu segitiga besar lebih hemat daripada dua segitiga berbagi diagonal
geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
const mesh = new THREE.Mesh<THREE.BufferGeometry, THREE.Material>(geo, new THREE.MeshBasicMaterial());
mesh.frustumCulled = false;
const scene = new THREE.Scene();
scene.add(mesh);

/** Jalankan satu shader layar penuh ke target (null = layar). */
export function fullscreen(r: THREE.WebGLRenderer, mat: THREE.Material, target: THREE.WebGLRenderTarget | null): void {
  mesh.material = mat;
  const auto = r.autoClear;
  r.autoClear = false;
  r.setRenderTarget(target);
  r.render(scene, cam);
  r.autoClear = auto;
}
export const QUAD_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
