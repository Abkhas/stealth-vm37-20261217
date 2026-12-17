// Hive pick -$75: opens the side gate, heard 4 tiles.
export const PICK = { price: 75, noiseTiles: 4 };
export function pickSideGate(cash) {
  return cash >= PICK.price
    ? { ok: true, cash: cash - PICK.price, label: 'side gate open - heard 4 tiles' }
    : { ok: false, cash, label: 'not enough banked for the pick' };
}
