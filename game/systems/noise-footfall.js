// Footsteps tell you where a guard is, and tell guards
// where you are: gravel is loud, lavender is soft, smoke
// muffles everything to a hush.
export const SURFACES = {
  gravel: { noiseTiles: 5, label: 'gravel - heard 5 tiles' },
  lavender: { noiseTiles: 2, label: 'lavender - heard 2 tiles' },
  smoke: { noiseTiles: 0, label: 'in smoke - unheard' },
  grass: { noiseTiles: 3, label: 'grass - heard 3 tiles' },
};
export function noiseAt(surface, dashing) {
  const base = SURFACES[surface]?.noiseTiles ?? 3;
  return dashing ? base + 2 : base;
}
