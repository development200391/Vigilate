// Hanya bagian Cloudflare yang dipakai server/cloudflare.ts, supaya tidak perlu memasang paket tipe tambahan.
declare module 'cloudflare:workers' {
  export class DurableObject<E = unknown> {
    protected readonly ctx: unknown;
    protected readonly env: E;
    constructor(ctx: unknown, env: E);
  }
}
declare const WebSocketPair: new () => { 0: WebSocket; 1: WebSocket & { accept(): void } };
