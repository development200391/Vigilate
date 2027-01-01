import { defineConfig, type Plugin } from 'vite';

/** Satu file HTML mandiri (hanya lawan bot): mudah dikirim atau dipasang di mana saja. */
const inline = (): Plugin => ({
  name: 'satu-file',
  enforce: 'post',
  generateBundle(_o, bundle) {
    const html = Object.values(bundle).find((f) => f.fileName.endsWith('.html'));
    if (!html || html.type !== 'asset') return;
    let s = String(html.source);
    for (const [k, f] of Object.entries(bundle)) {
      if (f.type === 'chunk') {
        s = s.replace(/<script type="module"[^>]*src="[^"]*"><\/script>/, '');
        s = s.replace('</body>', () => `<script type="module">${f.code.replace(/<\/script/g, '<\\/script')}</script></body>`);
        delete bundle[k];
      } else if (k.endsWith('.css')) {
        s = s.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${String(f.source)}</style>`);
        delete bundle[k];
      }
    }
    html.source = s.replace(/\s*<link rel="(manifest|icon|apple-touch-icon)"[^>]*>/g, '');
  },
});
export default defineConfig({
  base: './',
  define: { 'import.meta.env.VITE_SOLO': JSON.stringify('1') },
  plugins: [inline()],
  build: { target: 'es2022', outDir: 'dist-solo', assetsInlineLimit: 1e8, cssCodeSplit: false, copyPublicDir: false, chunkSizeWarningLimit: 2000 },
});
