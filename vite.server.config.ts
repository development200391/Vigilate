import { defineConfig } from 'vite';

// Server dibundel jadi satu file, supaya bisa jalan tanpa npm install.
export default defineConfig({
  ssr: { noExternal: true },
  build: {
    ssr: 'server/index.ts',
    outDir: 'dist-server',
    target: 'node18',
    copyPublicDir: false,
    rollupOptions: { external: ['bufferutil', 'utf-8-validate'], output: { entryFileNames: 'server.mjs', format: 'es' } },
  },
});
