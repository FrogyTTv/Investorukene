// Ignores the second tap of a double tap, which would push a screen twice.
const PRESS_GUARD_MS = 500;
let lastPress = 0;

/** Runs `action` unless another guarded press ran within the last 500 ms. */
export const guardedPress = (action: () => void) => {
  const now = Date.now();
  if (now - lastPress < PRESS_GUARD_MS) return;
  lastPress = now;
  action();
};
