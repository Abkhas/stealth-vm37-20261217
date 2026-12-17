// Three medals a level: unseen, under par, frame carried.
// 384 x 3 = 1,152, summed by the verify tool, not asserted.
export const MEDALS_PER_LEVEL = 3;
export function medalCount(levels) { return levels * MEDALS_PER_LEVEL; }
export function gradeRun({ peak, seconds, par, carried }) {
  const medals = [peak < 70, seconds <= par, carried].filter(Boolean).length;
  const grade = medals === 3 && peak < 25 ? 'S - UNSEEN' : medals >= 2 ? 'A' : 'B';
  return { medals, grade };
}
