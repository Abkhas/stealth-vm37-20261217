// Upgrades are bought from banked frames, so banking early
// funds the tools that make carrying later survivable.
export const UPGRADES = [
  { name: 'Wider veil', price: 300, effect: 'smoke band +30px' },
  { name: 'Soft boots', price: 240, effect: 'gravel heard 3 tiles, not 5' },
  { name: 'Second lure', price: 180, effect: 'carry two sugar lures' },
  { name: 'Ledger charm', price: 420, effect: 'carry alarm +8%, not +12%' },
];
export function affordable(banked) {
  return UPGRADES.filter((u) => banked >= u.price);
}
