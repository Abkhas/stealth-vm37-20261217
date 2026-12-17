// Synthesized sound, no files: bee hum, near-miss bell,
// smoke hush, bank clink - each with an on-screen label.
export function tone(freq, seconds, type = 'sine') {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
    osc.connect(gain).connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + seconds);
  } catch { /* silent play still labelled on screen */ }
}
export const SOUNDS = {
  beeHum: () => tone(180, 0.4, 'sawtooth'),
  nearMissBell: () => tone(880, 0.3),
  smokeHush: () => tone(240, 0.5),
  bankClink: () => tone(1320, 0.2),
};
