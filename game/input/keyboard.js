// Keyboard: WASD/arrows move, Shift dash, Space wait
// (toll grows), Q lure, F pick, E smoke, B bank, R retry.
export const KEYS = {};
export function bindKeyboard(onAction) {
  window.addEventListener('keydown', (e) => {
    KEYS[e.key.toLowerCase()] = true;
    if (['q', 'f', 'e', 'b', 'r', ' '].includes(e.key.toLowerCase())) {
      onAction(e.key.toLowerCase());
    }
  });
  window.addEventListener('keyup', (e) => { KEYS[e.key.toLowerCase()] = false; });
}
export function moveVector() {
  return {
    x: (KEYS.d || KEYS.arrowright ? 1 : 0) - (KEYS.a || KEYS.arrowleft ? 1 : 0),
    y: (KEYS.s || KEYS.arrowdown ? 1 : 0) - (KEYS.w || KEYS.arrowup ? 1 : 0),
    dash: !!KEYS.shift,
  };
}
