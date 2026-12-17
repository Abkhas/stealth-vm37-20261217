// Three named guards, each one silhouette, colour, hat and
// tool - and a cause sentence when they nearly catch you.
export const GUARDS = [
  { name: 'MARA', colour: '#b23a2e', hat: 'red cap', tool: 'smoker',
    x: 560, y: 210, facing: 2.55, range: 235, halfAngle: 0.42,
    suspicion: 78, state: 'WARY', cause: "Who's by the hives?" },
  { name: 'OTTO', colour: '#274690', hat: 'flat cap', tool: 'bucket',
    x: 300, y: 420, facing: -1.35, range: 170, halfAngle: 0.36,
    suspicion: 12, state: 'calm', cause: 'Boots on gravel - heard, not seen' },
  { name: 'PELL', colour: '#5b3a8a', hat: 'scarf', tool: 'lantern',
    x: 662, y: 330, facing: 2.85, range: 185, halfAngle: 0.38,
    suspicion: 34, state: 'turns in 1.4s', cause: 'Lantern shrinks the veil near her' },
];
export const GUARD_KINDS = 14;
