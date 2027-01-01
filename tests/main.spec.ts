import { expect, test, type Page } from '@playwright/test';

// Main sungguhan lewat input asli: PC pakai keyboard, HP pakai sentuhan.
type Dbg = { session: { world: { tick: number; phase: number; phaseT: number; vehicles: { fwdSpeed: number; heat: number; steer: number; ammo: number[] }[] } } };
const me = (p: Page) => p.evaluate(() => {
  const s = (window.__VIGILATE__ as Dbg).session;
  const v = s.world.vehicles[0];
  return { tick: s.world.tick, phase: s.world.phase, speed: v.fwdSpeed, heat: v.heat, steer: v.steer };
});
const ticks = async (p: Page, n: number) => {
  const t = (await me(p)).tick;
  await expect.poll(async () => (await me(p)).tick, { timeout: 60_000 }).toBeGreaterThan(t + n);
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

  if (info.project.name.includes('mobile')) {
    const cdp = await page.context().newCDPSession(page);
    const size = page.viewportSize()!;
    const gun = (await page.locator('.t.gun').boundingBox())!;
    const stick = { x: 90, y: size.height - 90 };
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...stick, id: 1 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: stick.x + 45, y: stick.y - 10, id: 1 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: stick.x + 45, y: stick.y - 10, id: 1 }, { x: gun.x + 40, y: gun.y + 40, id: 2 }] });
    await ticks(page, 45);
  } else {
    await page.keyboard.down('KeyW');
    await page.keyboard.down('KeyD');
    await page.keyboard.down('KeyJ');
    await ticks(page, 45);
  }
  const s = await me(page);
  expect(s.speed).toBeGreaterThan(5);
  expect(s.steer).toBeGreaterThan(0.4);
  expect(s.heat).toBeGreaterThan(0.01);

  await page.evaluate(() => { (window.__VIGILATE__ as Dbg).session.world.phaseT = 0.05; });
  await expect(page.locator('tbody tr')).toHaveCount(6, { timeout: 60_000 });
  await page.locator('[data-a=again]').click();
  await expect.poll(async () => (await me(page)).phase).toBe(0);
  expect(errors).toEqual([]);
});
