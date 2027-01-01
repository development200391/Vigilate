import type { InputCmd } from '../core/defs';
import { BTN, WEAPONS } from '../core/defs';
import { clamp } from '../core/math';

const KEYS: Record<string, string> = {
  KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  KeyJ: 'gun', KeyK: 'fire', KeyL: 'special', KeyE: 'special', KeyF: 'fire', ShiftLeft: 'turbo', ShiftRight: 'turbo', Space: 'hand',
  KeyH: 'horn', KeyC: 'back',
};

/** Menggabungkan keyboard, mouse, gamepad, dan sentuhan menjadi satu InputCmd. */
export class Input {
  readonly cmd: InputCmd = { steer: 0, throttle: 0, btn: 0, weapon: 0 };
  lookBack = false;
  enabled = false;
  touchUsed = false;
  onPause: (() => void) | null = null;
  onWeapon: (() => void) | null = null;
  private down = new Set<string>();
  /** Diisi oleh TouchControls */
  readonly touch = { steer: 0, throttle: 0, btn: 0 };
  private padPrev: boolean[] = [];

  constructor(canvas: HTMLElement) {
    window.addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat) this.onPause?.(); return; }
      if (!this.enabled) return;
      const k = KEYS[e.code];
      if (k) { this.down.add(k); e.preventDefault(); }
      if (e.repeat) return;
      if (e.code === 'KeyQ' || e.code === 'Tab') { this.cycle(1); e.preventDefault(); }
      const n = ['Digit1', 'Digit2', 'Digit3'].indexOf(e.code);
      if (n >= 0) { this.cmd.weapon = n; this.onWeapon?.(); }
    });
    window.addEventListener('keyup', (e) => { const k = KEYS[e.code]; if (k) this.down.delete(k); });
    window.addEventListener('blur', () => this.reset());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.reset(); });
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') { this.touchUsed = true; return; }
      if (this.enabled) this.down.add(e.button === 2 ? 'fire' : e.button === 1 ? 'special' : 'gun');
    });
    window.addEventListener('pointerup', (e) => { if (e.pointerType !== 'touch') this.down.delete(e.button === 2 ? 'fire' : e.button === 1 ? 'special' : 'gun'); });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('wheel', (e) => { if (this.enabled) this.cycle(e.deltaY > 0 ? 1 : -1); }, { passive: true });
  }

  reset(): void {
    this.down.clear();
    this.touch.steer = this.touch.throttle = this.touch.btn = 0;
  }
  cycle(dir: number): void {
    this.cmd.weapon = (this.cmd.weapon + dir + WEAPONS.length) % WEAPONS.length;
    this.onWeapon?.();
  }

  poll(): InputCmd {
    const d = (k: string): number => (this.down.has(k) ? 1 : 0);
    let steer = d('right') - d('left') + this.touch.steer;
    let throttle = d('up') - d('down') + this.touch.throttle;
    let btn = this.touch.btn;
    if (d('gun')) btn |= BTN.gun;
    if (d('fire')) btn |= BTN.fire;
    if (d('special')) btn |= BTN.special;
    if (d('turbo')) btn |= BTN.turbo;
    if (d('hand')) btn |= BTN.handbrake;
    if (d('horn')) btn |= BTN.horn;
    this.lookBack = d('back') > 0;
    const pad = navigator.getGamepads?.().find((g) => g?.connected && g.mapping === 'standard');
    if (pad) {
      const ax = pad.axes[0] ?? 0;
      if (Math.abs(ax) > 0.14) steer += ax;
      const b = pad.buttons.map((x) => x.pressed);
      throttle += (pad.buttons[7]?.value ?? 0) - (pad.buttons[6]?.value ?? 0);
      if (b[5] || b[0]) btn |= BTN.gun;
      if (b[2]) btn |= BTN.fire;
      if (b[3]) btn |= BTN.special;
      if (b[4]) btn |= BTN.turbo;
      if (b[1]) btn |= BTN.handbrake;
      if (b[10]) btn |= BTN.horn;
      if (b[11]) this.lookBack = true;
      if (this.enabled && b[15] && !this.padPrev[15]) this.cycle(1);
      if (this.enabled && b[14] && !this.padPrev[14]) this.cycle(-1);
      if (b[9] && !this.padPrev[9]) this.onPause?.();
      this.padPrev = b;
    }
    if (!this.enabled) { steer = throttle = btn = 0; }
    this.cmd.steer = clamp(steer, -1, 1);
    this.cmd.throttle = clamp(throttle, -1, 1);
    this.cmd.btn = btn;
    return this.cmd;
  }
}

/** Joystick kiri + tombol kanan. Setiap tombol memegang pointerId sendiri supaya multi-sentuh aman. */
export class TouchControls {
  constructor(root: HTMLElement, input: Input, vibrate: () => boolean) {
    const zone = root.querySelector<HTMLElement>('.stick-zone')!;
    const stick = root.querySelector<HTMLElement>('.stick')!;
    const knob = root.querySelector<HTMLElement>('.knob')!;
    let id = -1;
    let ox = 0;
    let oy = 0;
    const R = 54;
    const move = (x: number, y: number): void => {
      let dx = x - ox;
      let dy = y - oy;
      const l = Math.hypot(dx, dy);
      if (l > R) { dx *= R / l; dy *= R / l; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      const nx = dx / R;
      const ny = -dy / R;
      input.touch.steer = Math.abs(nx) < 0.12 ? 0 : Math.sign(nx) * Math.min(1, ((Math.abs(nx) - 0.12) / 0.7) ** 1.15);
      // sedikit saja maju = gas penuh, supaya jempol bisa fokus belok
      input.touch.throttle = ny > -0.35 ? (l < 8 ? 0 : 1) : -1;
    };
    const end = (e: PointerEvent): void => {
      if (e.pointerId !== id) return;
      id = -1;
      stick.classList.remove('on');
      stick.style.left = stick.style.top = '';
      knob.style.transform = '';
      input.touch.steer = input.touch.throttle = 0;
    };
    zone.addEventListener('pointerdown', (e) => {
      if (id >= 0) return;
      e.preventDefault();
      input.touchUsed = true;
      id = e.pointerId;
      zone.setPointerCapture(id);
      const r = zone.getBoundingClientRect();
      ox = e.clientX;
      oy = e.clientY;
      stick.style.left = `${ox - r.left}px`;
      stick.style.top = `${oy - r.top}px`;
      stick.classList.add('on');
      move(ox, oy - 0.01);
    });
    zone.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e.clientX, e.clientY); });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) zone.addEventListener(t, end);

    root.querySelectorAll<HTMLElement>('[data-btn]').forEach((el) => {
      const kind = el.dataset.btn!;
      const bit = kind === 'next' ? 0 : BTN[kind as keyof typeof BTN];
      const held = new Set<number>();
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        input.touchUsed = true;
        held.add(e.pointerId);
        try { el.setPointerCapture(e.pointerId); } catch { /* pointer sudah lepas */ }
        el.classList.add('on');
        if (kind === 'next') input.cycle(1);
        else input.touch.btn |= bit;
        if (vibrate()) navigator.vibrate?.(8);
      });
      const up = (e: PointerEvent): void => {
        held.delete(e.pointerId);
        if (held.size) return;
        el.classList.remove('on');
        input.touch.btn &= ~bit;
      };
      for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) el.addEventListener(t, up);
      el.addEventListener('contextmenu', (e) => e.preventDefault());
    });
  }
}
