import { exec } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lanAddresses, startServer } from './app';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const want = Number(process.env.PORT) || 8080;

async function main(): Promise<void> {
  for (let port = want; port < want + 10; port++) {
    try {
      await startServer({ port, root });
      const local = `http://localhost:${port}`;
      const lan = lanAddresses();
      console.log('\n  VIGILATE sudah jalan.\n');
      console.log(`  Di PC ini    : ${local}`);
      for (const ip of lan.slice(0, 3)) console.log(`  Di HP (WiFi) : http://${ip}:${port}`);
      console.log('\n  Biarkan jendela ini terbuka selama main. Tekan Ctrl+C untuk berhenti.\n');
      if (process.argv.includes('--open')) {
        const cmd = process.platform === 'win32' ? `start "" "${local}"` : process.platform === 'darwin' ? `open "${local}"` : `xdg-open "${local}"`;
        exec(cmd, () => undefined);
      }
      return;
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== 'EADDRINUSE') throw e;
    }
  }
  console.error(`Port ${want}-${want + 9} semuanya terpakai. Tutup program lain atau jalankan dengan PORT=9000.`);
  process.exit(1);
}
void main();
