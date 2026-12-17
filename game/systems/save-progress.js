// Progress, streak and the named log survive between
// rounds in memory; the ledger is the save file.
export function freshLedger() {
  return { level: 144, streak: 4, banked: 3840, log: [] };
}
export function logEntry(ledger, text) {
  ledger.log.unshift(text);
  return ledger.log.slice(0, 6);
}
export function streakLabel(ledger) {
  return `streak x${ledger.streak} unseen - banked $${ledger.banked}`;
}
