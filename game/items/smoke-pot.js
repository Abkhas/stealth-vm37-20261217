// Smoke pot -$90: your own veil, hides 6s anywhere -
// option 3 on the cover, for when the forecast is unkind.
export const POT = { price: 90, seconds: 6 };
export function lightPot(cash) {
  return cash >= POT.price
    ? { ok: true, cash: cash - POT.price, hiddenFor: POT.seconds }
    : { ok: false, cash, hiddenFor: 0 };
}
