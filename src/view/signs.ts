import * as THREE from 'three';

// ---------- papan tulisan ----------

export interface SignRect { u0: number; v0: number; u1: number; v1: number }
const SIGN_W = 2048;
const SIGN_H = 1024;
export const signs: Record<string, SignRect> = {};
let signTex: THREE.CanvasTexture | null = null;

interface SignSpec { text: string; w: number; h: number; bg: string; fg: string; sub?: string; edge?: string; style?: 'stripe' | 'check' | 'plain' }
const SIGNS: Record<string, SignSpec> = {
  warung: { text: 'WARUNG BU TINI', w: 512, h: 96, bg: '#d7263d', fg: '#ffffff', sub: 'nasi rames - es teh - kopi', edge: '#ffc914' },
  warung2: { text: 'PECEL LELE', w: 512, h: 96, bg: '#ffc914', fg: '#b3152b', sub: 'ayam - bebek - sambal gila', edge: '#17a05e' },
  warung3: { text: 'TAMBAL BAN', w: 512, h: 96, bg: '#1b1b24', fg: '#ffc914', sub: '24 jam - tubles - isi angin', edge: '#d7263d' },
  spbu: { text: 'POM BENSIN', w: 512, h: 96, bg: '#1f4e9e', fg: '#ffffff', sub: 'mulai dari nol ya', edge: '#ffc914' },
  toko: { text: 'TOKO SUMBER REJO', w: 512, h: 96, bg: '#17a05e', fg: '#fff6c9', sub: 'sembako - pulsa - petasan', edge: '#ffc914' },
  pasar: { text: 'PASAR SIMPANG 4', w: 512, h: 96, bg: '#1f4e9e', fg: '#ffc914', edge: '#ffffff' },
  terminal: { text: 'TERMINAL', w: 512, h: 96, bg: '#17a05e', fg: '#ffffff', sub: 'hati-hati calo', edge: '#ffffff' },
  kampung: { text: 'KAMPUNG RUKUN', w: 512, h: 96, bg: '#d7263d', fg: '#ffffff', sub: 'ngebut benjol', edge: '#ffffff' },
  angkot: { text: '08', w: 128, h: 64, bg: '#ffffff', fg: '#b3152b', sub: 'PASAR-PP' },
  angkotBack: { text: 'DOA IBU', w: 256, h: 64, bg: '#101018', fg: '#ffc914' },
  truk1: { text: 'PULANG MALU', w: 512, h: 96, bg: '#1f4e9e', fg: '#ffc914', sub: 'tak pulang rindu', edge: '#d7263d', style: 'stripe' },
  truk2: { text: 'UTAMAKAN SELAMAT', w: 512, h: 64, bg: '#d7263d', fg: '#ffffff' },
  bus: { text: 'MALAM JAYA', w: 512, h: 96, bg: '#00000000', fg: '#ffc914' },
  busTop: { text: 'LINTAS MALAM', w: 256, h: 48, bg: '#0c0c12', fg: '#ff9f1c' },
  pikap: { text: 'SAYUR SEGAR', w: 256, h: 64, bg: '#17a05e', fg: '#ffffff' },
  plate: { text: 'B 1945 VG', w: 128, h: 48, bg: '#f4f4f0', fg: '#14141a' },
  bentor: { text: 'PELAN ASAL SAMPAI', w: 256, h: 64, bg: '#17a05e', fg: '#ffffff' },
  odong: { text: 'ODONG CERIA', w: 512, h: 96, bg: '#d7263d', fg: '#ffc914', edge: '#ffffff' },
  taksi: { text: 'TAKSI', w: 128, h: 48, bg: '#fff3c4', fg: '#14141a' },
  box0: { text: 'PAKET KILAT', w: 512, h: 96, bg: '#d7263d', fg: '#ffffff', sub: 'sampainya minggu depan', edge: '#ffc914' },
  box1: { text: 'ROTI HANGAT', w: 512, h: 96, bg: '#ffc914', fg: '#8a2b12', sub: 'hangat waktu berangkat', edge: '#ffffff' },
  tangki: { text: 'AWAS MELEDAK', w: 512, h: 96, bg: '#d7263d', fg: '#ffffff', sub: 'jaga jarak, kayak sama mantan', edge: '#ffffff' },
  kaki5: { text: 'BAKSO', w: 256, h: 64, bg: '#1f4e9e', fg: '#ffffff' },
  ad0: { text: 'JAMU KUAT', w: 512, h: 256, bg: '#17a05e', fg: '#ffc914', sub: 'sekali teguk, turbo!', edge: '#ffffff', style: 'stripe' },
  ad1: { text: 'KERUPUK RAJA', w: 512, h: 256, bg: '#d7263d', fg: '#ffffff', sub: 'kriuknya sampai tetangga', edge: '#ffc914', style: 'stripe' },
  ad2: { text: 'SERVIS TV', w: 512, h: 256, bg: '#1f4e9e', fg: '#ffffff', sub: 'rusak dikit jadi rusak banget', edge: '#ffc914' },
  zebra: { text: '', w: 128, h: 128, bg: '#00000000', fg: '#e9e7dc', style: 'check' },
};

export function buildSigns(): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = SIGN_W;
  c.height = SIGN_H;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, SIGN_W, SIGN_H);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let x = 0;
  let y = 0;
  let row = 0;
  const order = Object.entries(SIGNS).sort((a, b) => b[1].h - a[1].h);
  for (const [name, s] of order) {
    if (x + s.w > SIGN_W) { x = 0; y += row; row = 0; }
    row = Math.max(row, s.h);
    g.save();
    g.beginPath();
    g.rect(x, y, s.w, s.h);
    g.clip();
    g.fillStyle = s.bg;
    g.fillRect(x, y, s.w, s.h);
    if (s.style === 'stripe') {
      g.fillStyle = 'rgba(255,255,255,0.10)';
      for (let k = -s.h; k < s.w; k += 48) { g.beginPath(); g.moveTo(x + k, y + s.h); g.lineTo(x + k + 24, y + s.h); g.lineTo(x + k + 24 + s.h, y); g.lineTo(x + k + s.h, y); g.fill(); }
    }
    if (s.style === 'check') {
      g.fillStyle = s.fg;
      for (let k = 0; k < s.w; k += 32) g.fillRect(x + k, y, 18, s.h);
    }
    if (s.edge) { g.strokeStyle = s.edge; g.lineWidth = s.h * 0.1; g.strokeRect(x + s.h * 0.03, y + s.h * 0.03, s.w - s.h * 0.06, s.h - s.h * 0.06); }
    if (s.text) {
      let size = s.h * (s.sub ? 0.5 : 0.66);
      g.font = `${size}px Bungee, Impact, sans-serif`;
      const w = g.measureText(s.text).width;
      const max = s.w * 0.88;
      if (w > max) { size *= max / w; g.font = `${size}px Bungee, Impact, sans-serif`; }
      const ty = y + s.h * (s.sub ? 0.4 : 0.54);
      g.fillStyle = 'rgba(0,0,0,0.45)';
      g.fillText(s.text, x + s.w / 2 + size * 0.06, ty + size * 0.07);
      g.fillStyle = s.fg;
      g.fillText(s.text, x + s.w / 2, ty);
    }
    if (s.sub) {
      g.font = `700 ${s.h * 0.2}px "Barlow Condensed", Arial, sans-serif`;
      g.fillStyle = s.fg;
      g.fillText(s.sub, x + s.w / 2, y + s.h * 0.78);
    }
    g.restore();
    // v dibalik karena kanvas mulai dari atas
    signs[name] = { u0: (x + 0.5) / SIGN_W, u1: (x + s.w - 0.5) / SIGN_W, v0: 1 - (y + s.h - 0.5) / SIGN_H, v1: 1 - (y + 0.5) / SIGN_H };
    x += s.w;
  }
  if (!signTex) {
    signTex = new THREE.CanvasTexture(c);
    signTex.colorSpace = THREE.SRGBColorSpace;
    signTex.minFilter = THREE.LinearMipmapLinearFilter;
    signTex.anisotropy = 8;
  }
  return signTex;
}
