import './ui/styles.css';
import { Game } from './game';
import { buildSigns } from './view/materials';

async function boot(): Promise<void> {
  const splash = document.getElementById('boot')!;
  try {
    // tulisan di papan digambar ke kanvas, jadi font harus siap dulu
    await Promise.race([
      Promise.all([document.fonts.load('40px Bungee'), document.fonts.load('700 20px "Barlow Condensed"')]),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
    buildSigns();
    const game = new Game(document.querySelector<HTMLCanvasElement>('#game-canvas')!, document.getElementById('ui')!);
    game.start();
    splash.classList.add('gone');
    setTimeout(() => splash.remove(), 500);
  } catch (e) {
    console.error(e);
    splash.querySelector('span')!.textContent = 'Perangkat ini belum bisa menampilkan game 3D. Coba perbarui browser, atau buka di Chrome.';
  }
}
void boot();
