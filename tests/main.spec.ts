import { expect, test, type Page } from '@playwright/test';

// Main sungguhan lewat input asli: PC pakai keyboard, HP pakai sentuhan.
type Dbg = { session: { world: { tick: number; phase: number; phaseT: number; vehicles: { fwdSpeed: number; heat: number; steer: number; ammo: number[] }[] } } };
const me = (p: Page) => p.evaluate(() => {
  const s = (window.__VIGILATE__ as Dbg).session;
  const v = s.world.vehicles[0];
  return { tick: s.world.tick, phase: s.world.phase, speed: v.fwdSpeed, heat: v.heat, steer: v.steer };
});
/** Tunggu n langkah simulasi; mengembalikan kecepatan tertinggi, karena di tengah jalan mobil bisa menabrak sesuatu. */
const ticks = async (p: Page, n: number): Promise<number> => {
  const t = (await me(p)).tick;
  let top = 0;
  await expect.poll(async () => { const m = await me(p); top = Math.max(top, m.speed); return m.tick; }, { timeout: 60_000, intervals: [60] }).toBeGreaterThan(t + n);
  return top;
};

test('mulai, menyetir, menembak, selesai, ulang', async ({ page }, info) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/?test=1');
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__, undefined, { timeout: 60_000 });
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__!.seed(7)); // titik muncul dan bot selalu sama
  await page.locator('[data-a=play]').click();
  await expect(page.locator('#hud')).toBeVisible();
  await expect.poll(async () => (await me(page)).phase, { timeout: 90_000 }).toBe(1);

  let top = 0;
  if (info.project.name.includes('mobile')) {
    const cdp = await page.context().newCDPSession(page);
    const size = page.viewportSize()!;
    const gun = (await page.locator('.t.gun').boundingBox())!;
    const stick = { x: 90, y: size.height - 90 };
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...stick, id: 1 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: stick.x + 45, y: stick.y - 10, id: 1 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: stick.x + 45, y: stick.y - 10, id: 1 }, { x: gun.x + 40, y: gun.y + 40, id: 2 }] });
    top = await ticks(page, 45);
  } else {
    await page.keyboard.down('KeyW');
    await page.keyboard.down('KeyD');
    await page.keyboard.down('KeyJ');
    top = await ticks(page, 45);
  }
  const s = await me(page);
  expect(top).toBeGreaterThan(5);
  expect(s.steer).toBeGreaterThan(0.4);
  expect(s.heat).toBeGreaterThan(0.01);

  await page.evaluate(() => { (window.__VIGILATE__ as Dbg).session.world.phaseT = 0.05; });
  await expect(page.locator('tbody tr')).toHaveCount(6, { timeout: 60_000 });
  await page.locator('[data-a=again]').click();
  await expect.poll(async () => (await me(page)).phase).toBe(0);
  expect(errors).toEqual([]);
});

// Direct3D 11 (Chrome dan Edge di Windows) mematikan WebGL kalau vertex shader membaca peta bayangan.
// Perender Linux tidak mengeluh, jadi dijaga di sini.
test('vertex shader tidak membaca peta bayangan', async ({ page }) => {
  test.setTimeout(120_000);
  await page.addInitScript(() => {
    const bad: string[] = ((window as unknown as { __bad: string[] }).__bad = []);
    const P = WebGL2RenderingContext.prototype, src = P.shaderSource;
    P.shaderSource = function (s, t) {
      if (this.getShaderParameter(s, this.SHADER_TYPE) === this.VERTEX_SHADER && /uniform\s+(\w+\s+)?sampler2DShadow/.test(t)) bad.push(/SHADER_NAME (\S+)/.exec(t)?.[1] ?? 'tanpa nama');
      src.call(this, s, t);
    };
  });
  for (const tier of [0, 1, 2]) {
    await page.goto(`/?test=1&grafis=${tier}`);
    await page.waitForFunction(() => window.__THREE_GAME_TEST_HOOKS__, undefined, { timeout: 60_000 });
    await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__!.setState('active-play'));
    await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 4, undefined, { timeout: 60_000 });
    expect(await page.evaluate(() => (window as unknown as { __bad: string[] }).__bad)).toEqual([]);
  }
});

test('GPU berhenti: game menjelaskan dan turun tingkat', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/?test=1&grafis=1');
  await page.waitForFunction(() => window.__THREE_GAME_TEST_HOOKS__, undefined, { timeout: 60_000 });
  await page.evaluate(() => document.querySelector<HTMLCanvasElement>('#game-canvas')!.getContext('webgl2')!.getExtension('WEBGL_lose_context')!.loseContext());
  await expect(page.locator('.gpu')).toContainText('Grafis sekarang Ringan');
  await page.screenshot({ path: 'test-results/gpu.png' });
});

test('garasi: beli upgrade, tersimpan, kendaraan rahasia terkunci', async ({ page }) => {
  test.setTimeout(120_000);
  await page.addInitScript(() => {
    if (sessionStorage.getItem('isi')) return;
    sessionStorage.setItem('isi', '1');
    localStorage.setItem('vigilate-simpan', JSON.stringify({ v: 1, scrap: 500, kits: {}, done: [], stats: { wave: 4 } }));
  });
  await page.goto('/?test=1&grafis=0');
  await page.waitForFunction(() => window.__THREE_GAME_TEST_HOOKS__, undefined, { timeout: 60_000 });
  await page.locator('.menu [data-a=garage]').click();
  await page.locator('.buy[data-k=body]').click();
  await expect(page.locator('.garage .purse b')).toHaveText('380');
  await page.reload();
  await page.waitForFunction(() => window.__THREE_GAME_TEST_HOOKS__, undefined, { timeout: 60_000 });
  await expect(page.locator('.menu > .purse b')).toHaveText('380');
  for (let i = 0; i < 5; i++) await page.locator('.menu [data-a=nextv]').click();
  await expect(page.locator('.card .lockbox')).toContainText('4 dari 5');
  await page.locator('.menu [data-a=waves]').click();
  await expect(page.locator('#hud')).toBeHidden();
});

test('bertahan: gelombang mulai, musuh datang, dan hasilnya jadi rongsokan', async ({ page }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/?test=1&grafis=0');
  await page.waitForFunction(() => window.__THREE_GAME_TEST_HOOKS__, undefined, { timeout: 60_000 });
  await page.locator('.menu [data-a=waves]').click();
  await expect(page.locator('.lives svg')).toHaveCount(3);
  await expect(page.locator('.clock')).toContainText('Gelombang 1', { timeout: 60_000 });
  await expect(page.locator('.clock')).toContainText('Sisa 3 musuh', { timeout: 60_000 });
  // habiskan nyawa lewat simulasi, lalu layar hasil harus muncul dengan bayarannya
  await page.evaluate(() => {
    type W = { waves: { lives: number }; vehicles: { shieldT: number; p: unknown }[]; damage(v: unknown, d: number, by: number, from: unknown): void };
    const w = (window.__VIGILATE__ as { session: { world: W } }).session.world;
    w.waves.lives = 1; w.vehicles[0].shieldT = 0;
    w.damage(w.vehicles[0], 9999, 1, w.vehicles[0].p);
  });
  await expect(page.locator('.screen .pay .sum')).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('.screen h2', { hasText: 'Tumbang di gelombang 1' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('jalanan hidup: lalu lintas jalan, lapak pecah lalu kembali, warga tidak pernah tertabrak', async ({ page }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/?test=1&grafis=0');
  await page.waitForFunction(() => window.__THREE_GAME_TEST_HOOKS__, undefined, { timeout: 60_000 });
  const r = await page.evaluate(() => {
    type V3 = { x: number; y: number; z: number; clone(): V3 };
    type Pose = { p: V3; q: { invRot(a: V3, out: V3): V3 } };
    type Car = { active: boolean; alive: boolean; p: V3; v: V3; kills: number; def: { hw: number; hl: number; hh: number } };
    type S = { update(dt: number, c: unknown): void; takeEvents(): { t: number }[]; poses: Pose[]; civPoses: Pose[]; world: { phase: number; phaseT: number; vehicles: Car[]; propAlive: Uint8Array; arena: { props: { kind: string }[] }; breakProp(i: number, by: number, v: number): void; traffic: { list: { on: boolean; v: Car }[] } } };
    type G = { testSeed: number; startLocal(s: boolean): void; session: S; view: { onEvent(e: unknown, id: number): void; junk: { count: number }; crowd: { men: { mode: string; x: number; y: number; z: number }[]; update(w: unknown, a: Pose[], b: Pose[], dt: number, id: number): void } } };
    const g = window.__VIGILATE__ as G;
    g.testSeed = 91;
    g.startLocal(true);
    const s = g.session, w = s.world, cmd = { steer: 0, throttle: 0, btn: 0, weapon: 0 };
    w.phase = 1;
    const from = w.traffic.list.map((c) => c.v.p.clone());
    let hit = 0, jumps = 0, moved = 0;
    const stall = w.arena.props.findIndex((p) => p.kind === 'stall');
    w.breakProp(stall, -1, 12);
    for (const e of s.takeEvents()) g.view.onEvent(e, 0);
    const junk = g.view.junk.count, gone = w.propAlive[stall] === 0;
    for (let i = 0; i < 60 * 70; i++) {
      w.phaseT = 200;
      for (const v of w.vehicles) v.kills = 0;
      s.update(1 / 60, cmd);
      for (const e of s.takeEvents()) g.view.onEvent(e, 0);
      g.view.crowd.update(w, s.poses, s.civPoses, 1 / 60, 0);
      if (i === 240) moved = w.traffic.list.filter((c, k) => Math.hypot(c.v.p.x - from[k].x, c.v.p.z - from[k].z) > 15).length;
      const cars = [...w.vehicles.map((v, k) => ({ v, q: s.poses[k], on: v.active && v.alive })), ...w.traffic.list.map((c, k) => ({ v: c.v, q: s.civPoses[k], on: c.on }))].filter((c) => c.on);
      for (const m of g.view.crowd.men) {
        if (m.mode === 'hilang') continue;
        if (m.mode === 'lompat') jumps++;
        for (const c of cars) {
          if (Math.abs(m.x - c.q.p.x) > 6 || Math.abs(m.z - c.q.p.z) > 6) continue;
          const d = c.q.p.clone();
          d.x = m.x - d.x; d.y = m.y + 0.8 - d.y; d.z = m.z - d.z;
          c.q.q.invRot(d, d);
          if (Math.min(c.v.def.hw - Math.abs(d.x), c.v.def.hl - Math.abs(d.z)) > 0.25 && Math.abs(d.y) < c.v.def.hh + 0.7 && Math.hypot(c.v.v.x, c.v.v.z) > 3) hit++;
        }
      }
    }
    return { hit, jumps, moved, junk, gone, back: w.propAlive[stall] === 1 };
  });
  expect(r.gone).toBe(true);
  expect(r.junk).toBeGreaterThan(3);
  expect(r.moved).toBeGreaterThan(5);
  expect(r.jumps).toBeGreaterThan(0);
  expect(r.hit).toBe(0);
  expect(r.back).toBe(true);
  expect(errors).toEqual([]);
});
