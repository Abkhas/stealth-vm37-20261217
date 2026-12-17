// Click throws a sugar lure where you aim; the bees and
// the nearest guard both look at it for 2.5 seconds.
export function bindPointer(canvas, onThrow) {
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    onThrow(e.clientX - rect.left, e.clientY - rect.top);
  });
}
