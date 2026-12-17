// THE BEEKEEPER'S LEDGER - read the smoke, price the
// carry, outrun the memory. Three systems, all priced on
// the cover: smoke-veil forecast, bank vs carry, and bees
// remember. Middle density by design: a rail that names
// every system, a playfield that stays readable at a glance.
import { drawHeader } from './hud/header-band.js';
import { drawHeadline } from './hud/headline-decision.js';
import { drawDecideNow } from './hud/decide-now-panel.js';
import { drawSystemsOnCover } from './hud/systems-on-cover.js';
import { drawRoster } from './hud/roster-panel.js';
import { drawStatePanel } from './hud/forecast-panel.js';
import { drawFooterTools } from './hud/footer-tools.js';
import { drawSpecStrip } from './hud/spec-strip.js';
import { drawTitleScreen } from './hud/title-screen.js';
import { drawAlmanac } from './hud/almanac-screen.js';
import { drawRecoveryBanner } from './hud/recovery-banner.js';
import { drawBadge } from './hud/near-miss-badge.js';
import { drawFloor, surfaceAt } from './world/apiary-floor.js';
import { HIVES, drawHive } from './world/hive-stacks-cover.js';
import { drawLavender, calmsBees } from './world/lavender-rows.js';
import { drawButts } from './world/water-butts.js';
import { drawSmokeBand } from './world/smoke-band.js';
import { drawForecastGhost } from './world/forecast-ghost.js';
import { ROUTES, drawRoute } from './world/patrol-routes.js';
import { drawExit } from './world/exit-gate.js';
import { drawBank, atBank } from './world/bank-hutch.js';
import { FRAME, drawFrame } from './world/honey-frames.js';
import { canSee } from './world/raycast-vision.js';
import { GUARDS } from './actors/guard-roster-data.js';
import { drawGuard, drawSpeech } from './actors/guard-sprites.js';
import { drawPlayer } from './actors/player-beekeeper.js';
import { drawBees } from './actors/bee-swarm.js';
import { patrolStep } from './actors/guard-patrol.js';
import { drawCone } from './fx/vision-cones.js';
import { SOUNDS } from './fx/synthesized-audio.js';
import { bindKeyboard, moveVector } from './input/keyboard.js';
import { bindPointer } from './input/pointer-lure.js';
import { insideVeil } from './systems/smoke-veil-forecast.js';
import { suspicionStep, suspicionWord } from './systems/detection-suspicion.js';
import { onSeen, alarmStep } from './systems/alarm-recovery.js';
import { rememberCrossing } from './systems/bees-remember.js';
import { noiseAt } from './systems/noise-footfall.js';
import { bankNow, carryOut } from './systems/bank-vs-carry.js';
import { throwLure } from './items/sugar-lure.js';
import { lightPot } from './items/smoke-pot.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const FIELD = { x: 8, y: 86, w: 788, h: 472 };
const RAIL = { x: 804, w: 212 };
const shot = new URLSearchParams(location.search).get('shot');

const state = {
  t: 6.46, level: 144, levelName: 'The Remembering',
  alarm: 38, timer: '1:24', stateWord: 'NEAR MISS',
  cause: 'Mara peaked 78% - cooling',
  noise: 'unheard in smoke', sealed: 0,
  player: { x: 430, y: 300 }, carrying: true, frameTaken: true,
  cash: 3840, hiddenFor: 0, lure: null, message: '',
  memory: { MARA: { crossingX: 430, roundsLeft: 2, speedup: 0.18 } },
  guards: GUARDS.map((g) => ({ ...g, waypoint: 1 })),
};

function presetShot(n) {
  if (n === '2') {
    state.t = 8.2; state.alarm = 91; state.sealed = 8;
    state.stateWord = 'SEEN !';
    state.cause = 'Mara 78% -> 19% in 6s in smoke';
    state.player = { x: 392, y: 348 };
    state.guards[0].suspicion = 19; state.guards[0].state = 'losing interest';
    state.guards[0].cause = 'Where did she go?';
    state.timer = '0:57';
  }
  if (n === '1') state.message = 'NEAR MISS - Mara peaked 78%';
}

function drawPlayfield() {
  ctx.save();
  ctx.translate(FIELD.x, FIELD.y);
  ctx.beginPath(); ctx.rect(0, 0, FIELD.w, FIELD.h); ctx.clip();
  drawFloor(ctx, FIELD.w, FIELD.h);
  drawLavender(ctx);
  for (const name of Object.keys(ROUTES)) drawRoute(ctx, ROUTES[name]);
  drawForecastGhost(ctx, state.t, FIELD.w, FIELD.h);
  drawSmokeBand(ctx, state.t, FIELD.w, FIELD.h);
  for (const guard of state.guards) drawCone(ctx, guard, HIVES);
  for (const hive of HIVES) drawHive(ctx, hive);
  drawButts(ctx);
  drawBank(ctx);
  drawExit(ctx, state.sealed);
  drawFrame(ctx, state.frameTaken);
  drawBees(ctx, 215, 318, state.t);
  for (const guard of state.guards) drawGuard(ctx, guard);
  drawSpeech(ctx, state.guards[0]);
  const hidden = insideVeil(state.player.x, state.t, FIELD.w)
    || state.hiddenFor > 0;
  drawPlayer(ctx, state.player, hidden, state.carrying);
  if (state.carrying) {
    ctx.fillStyle = '#3a2403'; ctx.font = 'bold 13px sans-serif';
    ctx.fillStyle = '#fff3c4';
    ctx.fillRect(state.player.x - 92, state.player.y - 48, 86, 20);
    ctx.fillStyle = '#3a2403';
    ctx.fillText('$720 FRAME', state.player.x - 86, state.player.y - 34);
  }
  if (state.lure) drawBees(ctx, state.lure.x, state.lure.y, state.t, 22);
  if (shot === '2') {
    // Last-seen ghost: where Mara hunts while you cool down.
    ctx.save(); ctx.globalAlpha = 0.45;
    ctx.strokeStyle = '#b23a2e'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.arc(486, 286, 26, 0, 7); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = '#7f1d1d';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('LAST SEEN GHOST', 420, 250);
    ctx.restore();
  }
  ctx.restore();
  ctx.strokeStyle = '#8a5a12'; ctx.lineWidth = 3;
  ctx.strokeRect(FIELD.x, FIELD.y, FIELD.w, FIELD.h);
}

function drawRail() {
  drawStatePanel(ctx, RAIL.x, 86, RAIL.w, state);
  drawDecideNow(ctx, RAIL.x, 186, RAIL.w);
  drawSystemsOnCover(ctx, RAIL.x, 332, RAIL.w);
  drawRoster(ctx, RAIL.x, 426, RAIL.w, state.guards, state.memory);
}

function drawGame() {
  ctx.fillStyle = '#f2e3ba'; ctx.fillRect(0, 0, 1024, 640);
  drawHeader(ctx, state);
  drawHeadline(ctx);
  drawPlayfield();
  drawRail();
  if (shot === '2') drawRecoveryBanner(ctx, state);
  else drawBadge(ctx, 238, 96, 'NEAR MISS - MARA 78%, YOU ARE HIDDEN', '#b45309');
  if (state.message && shot !== '2') {
    ctx.fillStyle = '#3a2403'; ctx.font = 'bold 12px sans-serif';
  }
  drawFooterTools(ctx, 566);
  drawSpecStrip(ctx, 610);
}

function act(key) {
  if (key === 'q' && state.cash >= 25) {
    state.cash -= 25;
    state.lure = throwLure(state.player.x + 90, state.player.y - 40);
    state.guards[0].facing = Math.atan2(
      state.lure.y - state.guards[0].y, state.lure.x - state.guards[0].x);
    SOUNDS.beeHum();
  }
  if (key === 'e') {
    const pot = lightPot(state.cash);
    if (pot.ok) { state.cash = pot.cash; state.hiddenFor = pot.hiddenFor; }
    SOUNDS.smokeHush();
  }
  if (key === 'b' && state.carrying && atBank(state.player)) {
    state.cash += bankNow().payout;
    state.carrying = false; state.message = 'BANKED $720 SAFE';
    SOUNDS.bankClink();
  }
  if (key === 'r') location.reload();
  if (key === ' ') state.message = 'WAIT - toll -$18 and growing';
}

function step(dt) {
  state.t += dt;
  const move = moveVector();
  const speed = move.dash ? 210 : 128;
  state.player.x = Math.max(24, Math.min(FIELD.w - 24,
    state.player.x + move.x * speed * dt));
  state.player.y = Math.max(24, Math.min(FIELD.h - 24,
    state.player.y + move.y * speed * dt));
  if (!state.frameTaken
    && Math.hypot(state.player.x - FRAME.x, state.player.y - FRAME.y) < 52) {
    state.frameTaken = true; state.carrying = true;
    state.alarm += carryOut().alarmDelta;
  }
  const hidden = insideVeil(state.player.x, state.t, FIELD.w)
    || state.hiddenFor > 0;
  state.hiddenFor = Math.max(0, state.hiddenFor - dt);
  state.sealed = Math.max(0, state.sealed - dt);
  for (const guard of state.guards) {
    patrolStep(guard, ROUTES[guard.name], state.memory, dt);
    const seen = canSee(guard, state.player, HIVES);
    guard.suspicion = Math.round(
      suspicionStep(guard.suspicion, seen, hidden, dt));
    guard.state = suspicionWord(guard.suspicion);
    if (guard.suspicion >= 100 && state.sealed <= 0) {
      const hit = onSeen(state.alarm);
      state.alarm = hit.alarm; state.sealed = hit.gateSealedFor;
      if (state.carrying) { state.carrying = false; state.frameTaken = false; }
      SOUNDS.nearMissBell();
    }
    if (guard.suspicion >= 70 && guard.suspicion < 100) {
      state.memory = rememberCrossing(state.memory, guard.name, state.player.x);
    }
  }
  state.alarm = Math.round(alarmStep(state.alarm, hidden, dt));
  state.stateWord = suspicionWord(
    Math.max(...state.guards.map((g) => g.suspicion)));
  state.noise = hidden ? 'unheard in smoke'
    : `heard ${noiseAt(surfaceAt(state.player.x, state.player.y), move.dash)} tiles`;
  if (calmsBees(state.player)) state.memory = {};
}

if (shot === '3') {
  drawAlmanac(ctx);
} else if (shot === '4') {
  drawTitleScreen(ctx);
} else if (shot) {
  presetShot(shot);
  drawGame();
} else {
  bindKeyboard(act);
  bindPointer(canvas, (x, y) => {
    if (state.cash >= 25) {
      state.cash -= 25;
      state.lure = throwLure(x - FIELD.x, y - FIELD.y);
    }
  });
  let last = performance.now();
  const frame = (now) => {
    step(Math.min(0.05, (now - last) / 1000));
    last = now;
    drawGame();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
