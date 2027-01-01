// Ikon garis tebal 24x24, satu gaya untuk HUD dan tombol sentuh.
const svg = (d: string): string => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const ICON = {
  rocket: svg('<path d="M12 2c3 3 4 6 4 10v4H8v-4c0-4 1-7 4-10z"/><path d="M8 12l-4 4v4l4-3M16 12l4 4v4l-4-3M11 17h2v5h-2z"/>'),
  homing: svg('<path fill-rule="evenodd" d="M11 1h2v3.1A8 8 0 0 1 19.900 11H23v2h-3.100A8 8 0 0 1 13 19.900V23h-2v-3.100A8 8 0 0 1 4.100 13H1v-2h3.100A8 8 0 0 1 11 4.100zM12 6.200a5.800 5.800 0 1 0 0 11.600 5.800 5.800 0 0 0 0-11.600z"/><circle cx="12" cy="12" r="2.600"/>'),
  mine: svg('<path fill-rule="evenodd" d="M8 2h8v4h-1.500v1.200C18 8 19.500 10 19.500 13v4c0 3-2 5-4.500 5H9c-2.500 0-4.500-2-4.500-5v-4c0-3 1.500-5 5-5.800V6H8zm2 1.600V5h4V3.600z"/>'),
  gun: svg('<path d="M2 8h13V6h3v2h4v3h-4v2h-5l-1 3H9l-.500 4H4l1-7H2z"/>'),
  special: svg('<path d="M12 1l2.800 6.800L22 8.500l-5.500 4.800L18.200 21 12 17l-6.200 4 1.700-7.700L2 8.500l7.200-.700z"/>'),
  turbo: svg('<path d="M14 1L4 14h6l-2 9L19 9h-6.500z"/>'),
  brake: svg('<path fill-rule="evenodd" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 2.600a6.400 6.400 0 1 1 0 12.800 6.400 6.400 0 0 1 0-12.800z"/><path d="M10.800 7.500h2.400v6h-2.400zM10.800 14.800h2.400v2.200h-2.400z"/>'),
  next: svg('<path d="M4 5l8 7-8 7zM12 5l8 7-8 7z"/>'),
  prev: svg('<path d="M20 5l-8 7 8 7zM12 5l-8 7 8 7z"/>'),
  gear: svg('<path fill-rule="evenodd" d="M10 1h4l.6 2.800 1.900.800L19 3l2.800 2.800-1.500 2.500.800 1.900L24 10.800v3l-2.900.700-.800 1.900 1.500 2.500L19 21.700l-2.500-1.500-1.900.800L14 23h-4l-.600-2.800-1.900-.800L5 21l-2.800-2.800 1.500-2.500-.800-1.900L0 13.200v-3l2.900-.700.800-1.900L2.200 5.100 5 2.300l2.500 1.500 1.900-.800zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>'),
  lock: svg('<path fill-rule="evenodd" d="M7 10V7a5 5 0 0 1 10 0v3h2v12H5V10zm2.500 0h5V7a2.500 2.500 0 0 0-5 0zM11 14v4h2v-4z"/>'),
  tick: svg('<path d="M9 20L2 13l3-3 4 4L19 4l3 3z"/>'),
  wheel: svg('<path fill-rule="evenodd" d="M12 1a11 11 0 1 1 0 22 11 11 0 0 1 0-22zm0 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/>'),
  pause: svg('<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>'),
  full: svg('<path d="M3 3h7v3H6v4H3zM14 3h7v7h-3V6h-4zM3 14h3v4h4v3H3zM18 14h3v7h-7v-3h4z"/>'),
};
export const WEAPON_ICONS = [ICON.rocket, ICON.homing, ICON.mine];
