// The codex names every cover kind and what it does, so
// depth is readable on the proof screen and the cover alike.
import { COVER_KINDS } from '../world/cover-kinds-24.js';
export function codexEntries() {
  return COVER_KINDS.map((kind, i) => ({ n: i + 1, ...kind }));
}
export function codexHeadline() {
  return `THE APIARY CODEX - ${COVER_KINDS.length} kinds of cover, each one priced or timed`;
}
