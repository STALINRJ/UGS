export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Returns pointer handlers that report a horizontal swipe: 1 for next, -1 for previous. */
export function swipeHandlers(onSwipe: (direction: 1 | -1) => void) {
  let startX: number | null = null;
  return {
    onPointerDown: (event: { clientX: number }) => {
      startX = event.clientX;
    },
    onPointerUp: (event: { clientX: number }) => {
      if (startX !== null && Math.abs(event.clientX - startX) > 40) onSwipe(event.clientX < startX ? 1 : -1);
      startX = null;
    },
    onPointerCancel: () => {
      startX = null;
    },
  };
}
