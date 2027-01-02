// Everything you hear. The game tells this file what happened and where; levels and limits live here and nowhere else.
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)),
  rand = (a, b) => a + Math.random() * (b - a);
export const pickS = (base, n) => base + (1 + Math.floor(Math.random() * n));
export const SOUNDS = {};

// ---------------------------------------------------------------- the numbers
const MIX = {
  sfx: 0.8,
  city: 0.5,
  music: 0.62,
  voices: 30,
  // how loud each kind of thing is next to you, and how many may sound at once
  gun: { vol: 0.8, max: 7 },
  boom: { vol: 1, max: 3 },
  hands: { vol: 0.75, max: 5 },
  hit: { vol: 0.6, max: 6 },
  body: { vol: 0.8, max: 4 },
  ape: { vol: 0.72, max: 5 },
  person: { vol: 0.6, max: 3 },
  step: { vol: 0.5, max: 4 },
  ui: { vol: 0.7, max: 3 },
  far: { vol: 0.8, max: 2 },
};
const SCORE_LOOP = { start: 0.25, length: 20 },
  CITY_LOOP = { start: 0.25, length: 24 };

// ---------------------------------------------------------------- set-up
let game = null,
  ac = null,
  out,
  limiter,
  bus = {},
  city = null,
  score = null,
  danger = 0,
  total = 0,
  unlocked = false,
  wasMuted = null;
const playing = {},
  heard = {},
  missing = new Set();
/** me(): { x, z, yaw, hp }, state(): string, foes(): enemies, settings(): volumes, muted(): bool */
export function connectSound(link) {
  game = link;
}
export const audioState = () =>
  ac ? { state: ac.state, sounds: Object.keys(SOUNDS).length, voices: total, danger, heard, missing: [...missing] } : null;
export const audioContext = () => ac;
export function audio() {
  if (!ac) {
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      out = ac.createGain();
      out.connect(ac.destination);
      limiter = ac.createDynamicsCompressor();
      limiter.threshold.value = -13;
      limiter.knee.value = 8;
      limiter.ratio.value = 9;
      limiter.attack.value = 0.003;
      limiter.release.value = 0.16;
      limiter.connect(out);
      for (const k of ['sfx', 'city', 'music']) {
        bus[k] = ac.createGain();
        bus[k].duck = ac.createGain();
        bus[k].connect(bus[k].duck).connect(limiter);
      }
      applyVolumes();
    } catch (e) {
      ac = null;
    }
  }
  if (ac && ac.state === 'suspended') ac.resume();
  return ac;
}
export function applyVolumes() {
  if (!ac || !game) return;
  const s = game.settings(),
    t = ac.currentTime;
  out.gain.setTargetAtTime(game.muted() ? 0 : s.master, t, 0.03);
  bus.sfx.gain.value = MIX.sfx * s.sfx;
  bus.city.gain.value = MIX.city * s.sfx;
  bus.music.gain.value = MIX.music * s.music;
}
// browsers keep a page silent until the first click or key (iPhones also obey the silent switch unless the page says it plays media)
const WAKE = ['pointerdown', 'mousedown', 'keydown', 'touchend', 'click'];
function unlock() {
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
  } catch (e) {
    /* older browsers */
  }
  if (!audio()) return;
  if (!unlocked) {
    try {
      const s = ac.createBufferSource();
      s.buffer = ac.createBuffer(1, 1, 22050);
      s.connect(ac.destination);
      s.start(0);
    } catch (e) {
      /* ignore */
    }
  }
  if (ac.state === 'running') {
    unlocked = true;
    for (const ev of WAKE) window.removeEventListener(ev, unlock, true);
  }
}
for (const ev of WAKE) window.addEventListener(ev, unlock, true);
export async function initAudio(files, toBuffer) {
  if (!audio()) return;
  await Promise.all(
    Object.entries(files || {}).map(async ([k, b64]) => {
      try {
        SOUNDS[k] = await ac.decodeAudioData(toBuffer(b64));
      } catch (e) {
        console.warn('sound', k, e);
      }
    }),
  );
}

// ---------------------------------------------------------------- playing one sound
/** at: null for "in your hands", or { x, z } out in the street. Far sounds are quieter, duller, later, and come from the right side. */
function play(name, kind, { at = null, vol = 1, rate = 1, delay = 0, offset = 0, reach = 75 } = {}) {
  const buf = SOUNDS[name],
    lane = MIX[kind];
  if (ac && !buf) missing.add(name);
  if (!ac || !buf || game.muted()) return false;
  let d = 0;
  const me = game.me();
  if (at) {
    d = Math.hypot(at.x - me.x, at.z - me.z);
    if (d > reach) return false;
  }
  if (total >= MIX.voices || (playing[kind] || 0) >= lane.max) return false;
  const s = ac.createBufferSource(),
    g = ac.createGain();
  s.buffer = buf;
  s.playbackRate.value = rate;
  heard[name] = (heard[name] || 0) + 1;
  total++;
  playing[kind] = (playing[kind] || 0) + 1;
  s.onended = () => {
    total--;
    playing[kind]--;
  };
  g.gain.value = lane.vol * vol * (d > 4 ? Math.max(0.03, (4 / d) ** 0.85 * (1 - (d / reach) * 0.6)) : 1);
  let node = s;
  if (d > 5) {
    const f = ac.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = clamp(17000 * Math.exp(-d / 26), 800, 17000);
    node = node.connect(f);
  }
  node = node.connect(g);
  if (at && d > 1 && ac.createStereoPanner) {
    const p = ac.createStereoPanner(),
      a = Math.atan2(at.x - me.x, at.z - me.z);
    p.pan.value = clamp(-Math.sin(a - me.yaw - Math.PI) * 0.8, -0.8, 0.8);
    node = node.connect(p);
  }
  node.connect(bus.sfx);
  s.start(ac.currentTime + delay + d / 343, offset);
  return true;
}
const any = (base, n, kind, o) => play(pickS(base, n), kind, o);
/** Loud things push the street and the music down for a moment. */
function duck(depth, back) {
  if (!ac) return;
  const t = ac.currentTime;
  for (const k of ['city', 'music']) {
    const g = bus[k].duck.gain;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(1 - depth, t, 0.02);
    g.setTargetAtTime(1, t + 0.08, back);
  }
}

// ---------------------------------------------------------------- what the game can ask for
const wob = (k = 0.04) => rand(1 - k, 1 + k);
export const sfx = {
  pistol: () => {
    any('gun_pistol', 3, 'gun', { rate: wob(), vol: 1.2 });
    duck(0.25, 0.25);
  },
  rifle: () => {
    any('gun_rifle', 3, 'gun', { rate: wob(0.03), vol: 0.86 });
    duck(0.25, 0.25);
  },
  shotgun: () => {
    any('gun_shotgun', 3, 'gun', { rate: wob(0.03) });
    duck(0.4, 0.4);
  },
  rocket: () => {
    any('gun_shotgun', 3, 'gun', { rate: 0.62, vol: 0.7 });
    any('whoosh', 2, 'hands', { rate: 0.5, vol: 1.6 });
  },
  rifleE: (d, e) => any('gun_rifle', 3, 'gun', { at: e, vol: 0.7 }),
  shotgunE: (d, e) => any('gun_shotgun', 3, 'gun', { at: e, vol: 0.7 }),
  sniper: (d, e) => any('gun_rifle', 3, 'gun', { at: e, rate: 0.8 }),
  cannon: (d, e) => any('boom', 3, 'boom', { at: e }),
  boom: (d, at) => {
    any('boom', 3, 'boom', { at, rate: wob(0.06), reach: 130 });
    duck(clamp(0.7 - d / 60, 0.1, 0.7), 0.7);
  },
  reload: gun => play('reload_' + (gun === 3 ? 'shotgun' : gun === 1 ? 'pistol' : 'rifle'), 'hands', { rate: wob(0.03) }),
  pump: () => play('pump', 'hands', { rate: wob(), delay: 0.28, vol: 0.6 }),
  click: () => play('dry', 'hands'),
  swap: () => play('swap', 'hands', { rate: wob() }),
  casing: () => any('casing', 3, 'step', { delay: rand(0.34, 0.5), rate: wob(0.08), vol: 0.8 }),
  pin: () => play('pin', 'hands'),
  whoosh: () => any('whoosh', 2, 'hands', { rate: wob(0.1) }),
  bounce: (d, at) => play('bounce', 'hit', { at, rate: wob(0.1) }),
  nadeBeep: (d, at) => play('ui_click', 'hit', { at, rate: 1.6, vol: 2 }),
  hitmark: () => play('tick', 'ui', { rate: wob(0.05), vol: 1.9 }),
  head: () => play('tick_head', 'ui', { rate: wob(0.04) }),
  kill: () => play('tick', 'ui', { rate: 0.62, vol: 2.4, delay: 0.03 }),
  /** A bullet arriving: what: 'stone' | 'metal' | 'glass' | 'flesh' */
  impact: (what, at) =>
    any('hit_' + what === 'hit_glass' ? 'glass' : 'hit_' + what, 3, 'hit', { at, rate: wob(0.08), vol: what === 'flesh' ? 1.1 : 0.9 }),
  hurt: () => {
    any('hit_flesh', 3, 'body', { rate: 0.85 });
    any('cit_grunt', 8, 'person', { rate: 0.9, vol: 0.8 });
  },
  punch: () => any('punch', 3, 'body', { rate: wob(0.06) }),
  thud: (d, big, at) => any('slam', 3, 'body', { at: at || null, rate: big ? wob(0.05) : 1.35, vol: big ? 1.1 : 0.45 * clamp(1 - d / 40, 0.1, 1) }),
  step: (run, soft) => any('step', 5, 'step', { rate: wob(0.07), vol: soft ? 1 : run ? 2.5 : 2 }),
  pickup: () => play('pickup', 'hands', { rate: wob() }),
  card: () => play('wave_clear', 'ui'),
  win: () => play('win', 'ui', { vol: 1.2 }),
  lose: () => {
    any('slam', 3, 'body', { rate: 0.7 });
    play('heart', 'body', { rate: 0.8, delay: 0.5 });
  },
  denied: () => play('ui_click', 'ui', { rate: 0.6 }),
  uiOver: () => play('ui_over', 'ui'),
  uiClick: () => play('ui_click', 'ui'),
  gate: () => any('slam', 3, 'body'),
  droneDie: () => any('boom', 3, 'boom', { rate: 1.5, vol: 0.5 }),
};
// recorded chimpanzees: deeper for the big ones
const deep = s => 1 / Math.sqrt(s);
export const apeSfx = {
  scream: (d, s = 1, at) => any('ape_scream', 4, 'ape', { at, vol: 0.9, rate: rand(0.95, 1.1) * deep(s) }),
  display: (d, s = 1, at) => play('ape_panthoot', 'ape', { at, vol: 0.95, rate: rand(0.97, 1.05) * deep(s), offset: 4.1 }),
  hoot: (d, s = 1, at) => play('ape_panthoot', 'far', { at, vol: 0.75, rate: rand(0.94, 1.06) * deep(s) }),
  attack: (d, s = 1, at) => any('ape_scream', 4, 'ape', { at, rate: rand(1, 1.15) * deep(s) }),
  hurt: (d, s = 1, at) => any('ape_bark', 2, 'ape', { at, vol: 0.5, rate: rand(1.05, 1.25) * deep(s) }),
  grunt: (d, s = 1, at) => play('ape_bark3', 'ape', { at, vol: 0.55, rate: rand(0.8, 0.95) * deep(s) }),
  die: (d, s = 1, at) => any('ape_scream', 4, 'ape', { at, vol: 0.85, rate: rand(0.78, 0.86) * deep(s) }),
  roar: (d, at) => {
    any('ape_scream', 4, 'boom', { at, rate: 0.58 });
    play('ape_drum', 'boom', { at, vol: 0.9, rate: 0.85 });
  },
};
export const people = {
  scream: a => any('cit_scream', 7, 'person', { at: a, rate: rand(0.95, 1.06) * (a.voice || 1), reach: 60 }),
  grunt: a => any('cit_grunt', 8, 'person', { at: a, rate: rand(0.95, 1.08) * (a.voice || 1), reach: 50 }),
  gasp: a => any('cit_gasp', 2, 'person', { at: a, rate: rand(0.95, 1.05) * (a.woman ? 1.1 : 0.9), reach: 25 }),
};

// ---------------------------------------------------------------- the street and the score
function looped(name, loop, to, vol) {
  if (!SOUNDS[name]) return null;
  const s = ac.createBufferSource(),
    g = ac.createGain();
  s.buffer = SOUNDS[name];
  s.loop = true;
  s.loopStart = loop.start;
  s.loopEnd = loop.start + loop.length;
  g.gain.value = vol;
  s.connect(g).connect(to);
  return { s, g };
}
export function startStreet() {
  if (!audio() || city || !SOUNDS.city_amb) return;
  const bed = looped('city_amb', CITY_LOOP, bus.city, 1);
  bed.s.start(0, CITY_LOOP.start + Math.random() * CITY_LOOP.length);
  city = { bed, horn: rand(4, 9), siren: rand(12, 22), heart: 0 };
  score = {};
  const t = ac.currentTime + 0.1; // three layers started together, so they stay in step however they are mixed
  for (const k of ['calm', 'pulse', 'drums']) {
    score[k] = looped('mus_' + k, SCORE_LOOP, bus.music, 0);
    if (score[k]) score[k].s.start(t, SCORE_LOOP.start);
  }
}
function measureDanger() {
  if (game.state() !== 'playing') return 0;
  const me = game.me();
  let near = 0;
  for (const e of game.foes() || []) {
    if (e.state === 'dead' || e.state === 'idle') continue;
    const d = Math.hypot(e.x - me.x, e.z - me.z);
    if (e.T.boss) return 1;
    if (d < 45) near += d < 14 ? 0.3 : 0.14;
  }
  return clamp(near + (me.hp < 35 && near ? 0.25 : 0), 0, 1);
}
/** Call every frame. */
export function updateSound(dt) {
  if (!ac || !city) return;
  if (wasMuted !== game.muted()) {
    wasMuted = game.muted();
    applyVolumes();
  }
  const want = measureDanger(),
    st = game.state(),
    on = st === 'playing',
    t = ac.currentTime;
  danger += (want - danger) * Math.min(1, dt * (want > danger ? 1.1 : 0.22));
  const layer = (k, v) => score[k] && score[k].g.gain.setTargetAtTime(v, t, 0.5),
    quiet = st === 'paused' ? 0.35 : 1;
  layer('calm', (on || st === 'paused' ? 0.85 - danger * 0.35 : 0.7) * quiet);
  layer('pulse', on ? clamp((danger - 0.1) * 1.9, 0, 0.9) : 0);
  layer('drums', on ? clamp((danger - 0.38) * 1.7, 0, 0.95) : 0);
  if (!on) return;
  const me = game.me();
  if ((city.horn -= dt) <= 0) {
    // an impatient driver somewhere up or down the avenue
    city.horn = rand(9, 22);
    const at = { x: me.x + rand(-20, 20), z: me.z + (Math.random() < 0.7 ? -1 : 1) * rand(22, 65) },
      n = pickS('car_horn', 2),
      rate = rand(0.88, 1.1);
    play(n, 'far', { at, rate });
    if (Math.random() < 0.3) play(n, 'far', { at, rate, delay: rand(0.4, 0.6) });
  }
  if ((city.siren -= dt) <= 0) {
    // a police car passing a few blocks over
    city.siren = rand(45, 90);
    const s = ac.createBufferSource(),
      g = ac.createGain(),
      p = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(),
      f = ac.createBiquadFilter();
    s.buffer = SOUNDS.city_siren;
    if (!s.buffer) return;
    f.type = 'lowpass';
    f.frequency.value = 1700;
    const side = Math.random() < 0.5 ? -1 : 1;
    if (p.pan) {
      p.pan.setValueAtTime(-0.8 * side, t);
      p.pan.linearRampToValueAtTime(0.8 * side, t + 20);
    }
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(rand(0.2, 0.34), t + 8);
    g.gain.linearRampToValueAtTime(0, t + 20);
    s.connect(f).connect(g).connect(p).connect(bus.city);
    s.start(t);
    s.stop(t + 20.2);
  }
  if (me.hp < 30 && me.hp > 0 && (city.heart -= dt) <= 0) {
    city.heart = me.hp < 15 ? 0.95 : 1.25;
    play('heart', 'body', { vol: 0.8, rate: me.hp < 15 ? 1.25 : 1.05 });
  }
  for (const e of game.foes() || [])
    if (
      e.chimp &&
      (e.state === 'chase' || e.state === 'flee') &&
      Math.hypot(e.x - me.x, e.z - me.z) < 15 &&
      (e.padT = (e.padT || rand(0, 0.3)) - dt) <= 0
    ) {
      e.padT = 0.19 * Math.sqrt(e.sizeK || 1) + 0.1;
      any('step', 5, 'step', { at: e, rate: 0.95 / Math.sqrt(e.sizeK || 1), vol: 0.9 + (e.sizeK || 1) * 0.3 });
    }
}
// every button on every page
document.addEventListener('pointerover', e => {
  const b = e.target.closest && e.target.closest('button,a,.opt');
  if (b && !(e.relatedTarget && b.contains(e.relatedTarget)) && unlocked) sfx.uiOver();
});
document.addEventListener('click', e => {
  if (e.target.closest && e.target.closest('button,a,.opt')) sfx.uiClick();
});
