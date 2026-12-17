// Every tool is priced against the frame, on the footer,
// where the decision is made. No free safe move.
export const TOOLS = [
  { key: 'Q', name: 'SUGAR LURE', price: 25, use: 'bees swarm it, Mara looks away 2.5s' },
  { key: 'F', name: 'HIVE PICK', price: 75, use: 'opens the side gate, heard 4 tiles' },
  { key: 'E', name: 'SMOKE POT', price: 90, use: 'your own veil, hides 6s anywhere' },
];
export function buyTool(cash, index) {
  const tool = TOOLS[index];
  if (!tool || cash < tool.price) return { ok: false, cash };
  return { ok: true, cash: cash - tool.price, tool };
}
