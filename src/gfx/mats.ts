import type * as THREE from 'three';
import { litMaterial } from './lit';

/** Material bersama. Diisi sekali setelah tingkat kualitas dipilih. */
export const MAT = {} as { solid: THREE.ShaderMaterial; cut: THREE.ShaderMaterial; sign: THREE.ShaderMaterial; far: THREE.ShaderMaterial };
export function initMaterials(signs: THREE.Texture): void {
  MAT.solid = litMaterial('solid');
  MAT.cut = litMaterial('cut');
  MAT.sign = litMaterial('sign', { uMap: { value: signs } });
  MAT.far = litMaterial('far');
}
