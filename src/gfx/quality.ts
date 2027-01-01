/** Tingkat kualitas gambar. Semua angka yang menentukan berat-ringannya render ada di sini. */
export interface Quality {
  name: string;
  /** Batas kepadatan piksel layar */
  dpr: number;
  msaa: number;
  fxaa: boolean;
  /** Ukuran tiap lapisan tekstur PBR */
  tex: number;
  shadowStatic: number;
  shadowDynamic: number;
  /** Jumlah irisan AO layar (0 = mati) dan langkah tiap sisi */
  aoSlices: number;
  aoSteps: number;
  /** Langkah raymarch kabut volumetrik (0 = mati) dan pembagi resolusinya */
  fogSteps: number;
  fogDiv: number;
  shafts: boolean;
  bloom: number;
  /** Rumpun rumput per meter persegi dan jarak gambarnya */
  grass: number;
  grassRange: number;
  particles: number;
  lights: number;
  detail: number;
}

export const QUALITY: readonly Quality[] = [
  { name: 'Ringan', dpr: 1, msaa: 0, fxaa: false, tex: 128, shadowStatic: 2048, shadowDynamic: 512, aoSlices: 0, aoSteps: 0, fogSteps: 0, fogDiv: 4, shafts: false, bloom: 0, grass: 0.7, grassRange: 26, particles: 0.5, lights: 0, detail: 1 },
  { name: 'Sedang', dpr: 1.25, msaa: 0, fxaa: true, tex: 256, shadowStatic: 3072, shadowDynamic: 1024, aoSlices: 1, aoSteps: 5, fogSteps: 10, fogDiv: 4, shafts: true, bloom: 4, grass: 2, grassRange: 42, particles: 0.75, lights: 2, detail: 1.3 },
  { name: 'Tinggi', dpr: 1.5, msaa: 4, fxaa: false, tex: 256, shadowStatic: 4096, shadowDynamic: 2048, aoSlices: 2, aoSteps: 5, fogSteps: 18, fogDiv: 2, shafts: true, bloom: 5, grass: 4.2, grassRange: 62, particles: 1, lights: 2, detail: 1.6 },
];
