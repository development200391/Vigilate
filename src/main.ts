import './ui/styles.css';
import { Arena } from './core/arena';
import { Game, TOUCH } from './game';
import { Gfx } from './gfx';
import { QUALITY } from './gfx/quality';
import { loadSettings, saveSettings, type Settings } from './ui/menu';

/**
 * GPU bisa berhenti di tengah jalan: HP mengambil memorinya saat pindah aplikasi, atau drivernya gagal.
 * Tanpa ini kanvas cuma jadi putih. Di sini game menjelaskan, turun satu tingkat, lalu memuat ulang sendiri.
 */
function watchGpu(canvas: HTMLCanvasElement, set: Settings): void {
  let tries = 0;
  try { tries = Number(sessionStorage.getItem('vigilate-gpu') ?? 0); } catch { /* abaikan */ }
  canvas.addEventListener('webglcontextlost', () => {
    const fault = document.visibilityState === 'visible';
    if (fault && set.quality > 0) { set.quality--; saveSettings(set); }
    try { sessionStorage.setItem('vigilate-gpu', String(fault ? tries + 1 : tries)); } catch { /* abaikan */ }
    if (document.querySelector('.gpu')) return;
    const el = document.createElement('div');
    el.className = 'gpu';
    el.innerHTML = `<strong>Gambar berhenti</strong><p>Kartu grafis perangkat ini berhenti menggambar. Grafis sekarang ${QUALITY[set.quality].name}. Muat ulang untuk main lagi.</p><button class="btn main">Muat ulang</button>`;
    el.querySelector('button')!.addEventListener('click', () => location.reload());
    document.body.append(el);
  });
  // muat ulang sendiri begitu GPU siap, tapi jangan berputar terus kalau tetap gagal
  canvas.addEventListener('webglcontextrestored', () => { if (tries < 2) location.reload(); });
}

async function boot(): Promise<void> {
  const splash = document.getElementById('boot')!;
  const label = splash.querySelector('span')!;
  const bar = splash.querySelector<HTMLElement>('u')!;
  const progress = (k: number, what: string): void => {
    label.textContent = what;
    bar.style.transform = `scaleX(${k.toFixed(3)})`;
  };
  try {
    // tulisan di papan digambar ke kanvas, jadi font harus siap dulu
    await Promise.race([
      Promise.all([document.fonts.load('40px Bungee'), document.fonts.load('700 20px "Barlow Condensed"')]),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
    const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas')!;
    const set = loadSettings(TOUCH);
    watchGpu(canvas, set);
    const force = new URLSearchParams(location.search).get('grafis');
    if (force !== null && /^[0-2]$/.test(force)) set.quality = Number(force);
    const gfx = await Gfx.create(canvas, new Arena(), set.quality, progress);
    const game = new Game(canvas, document.getElementById('ui')!, gfx, set);
    game.start();
    progress(1, 'Siap!');
    splash.classList.add('gone');
    setTimeout(() => splash.remove(), 500);
  } catch (e) {
    console.error(e);
    label.textContent = 'Perangkat ini belum bisa menampilkan game 3D. Coba perbarui browser, atau buka di Chrome.';
  }
}
void boot();
