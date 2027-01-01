import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // bisa ditaruh di folder mana pun, termasuk dibungkus jadi aplikasi
  server: { port: 5188, strictPort: true, proxy: { '/ws': { target: 'ws://127.0.0.1:8080', ws: true }, '/info': 'http://127.0.0.1:8080' } },
  preview: { port: 4188, strictPort: true },
  build: { target: 'es2022', chunkSizeWarningLimit: 1200 },
});
