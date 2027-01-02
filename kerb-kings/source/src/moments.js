// Ties sound, camera, slow motion and messages to the same instant as the action.
const near = (g, e) => { const m = g.race.human, x = e.x ?? e.car?.x ?? m.x, z = e.z ?? e.car?.z ?? m.z, d = Math.hypot(x - m.x, z - m.z); return d > 60 ? 0 : 1 / (1 + d * 0.09); };
export function hear(g, e, v) {
  const s = g.sound, me = g.race.human, mine = e.car === me, d = g.dir, k = near(g, e);
  switch (e.type) {
    case 'beep': s.play('beep'); g.hud.countdown(e.n); break;
    case 'go': s.play('go'); g.hud.countdown('GO!'); g.music.play(g.trial ? 1 : 0); break;
    case 'boost': if (mine) { s.play('boost', 0.9); d.bump(0.22); d.punch = Math.max(d.punch, 0.9); if (e.kind === 'start') g.hud.say('Perfect start!'); if (e.kind === 'draft') g.hud.say('Slingshot!'); if (e.kind === 'hoop') { g.stunts.hit(); g.hud.say('Through the hoop!'); s.play('up'); } } else if (k > 0.3) s.play('boost', k * 0.3); break;
    case 'flood': s.play('sad'); g.hud.say('Too much gas!'); break;
    case 'hop': if (mine) s.play('hop'); break; case 'charge': if (mine) s.play('charge', e.level); break;
    case 'fly': if (mine && g.race.track.gap(e.car.s, g.race.track.lip) > -3 && Math.abs(g.race.track.gap(e.car.s, g.race.track.lip)) < 6) { s.play('fly'); d.punch = 1.2; if (g.save.settings.slow && !g.race.over) g.slowFor = 0.62; s.cheer = 0.14; } break;
    case 'trick': if (mine) s.play('trick'); break;
    case 'land': if (mine) { const q = Math.min(1.2, e.hard / 12); s.play('land', q); d.bump(0.75 * q); } else if (k > 0.25) s.play('land', k * 0.4); break;
    case 'wall': if (mine) { const q = Math.min(1, e.into / 14); s.play('wall', 0.35 + q * 0.65); d.bump(0.25 + q * 0.5); } break; case 'bump': if (k > 0.3) { const own = mine || e.other === me; s.play('bump', (own ? 1 : 0.4) * k); if (own) d.bump(Math.min(0.5, 0.15 + e.rel * 0.03)); } break;
    case 'hit': if (mine) { s.play(e.kind === 'ghost' ? 'boo' : 'hit'); d.bump(1); d.punch = 2; g.freeze = 0.07; } else { if (k > 0.25) s.play('hit', k); if (e.by === me) { g.views[g.race.cars.indexOf(me)].actor.act('cheer', 0.8); g.hud.say('Got ' + e.car.who.name + '!'); d.bump(0.2); } } break;
    case 'box': if (mine) s.play('box'); break; case 'item': if (mine) s.play('item'); break; case 'bolt': if (mine) { s.play('bolt'); g.hud.bounce('nuts'); } break; case 'airbag': if (k > 0.3) s.play('airbag'); break; case 'pop': if (k > 0.25) s.play('pop'); break; case 'bounce': if (k > 0.35) s.play('bump', 0.5 * k); break;
    case 'use': if (mine || k > 0.4) { const n = { tyre: 'tyre', hornet: 'hornet', oil: 'oil', airbag: 'airbagUp', horn: 'horn', comet: 'comet' }[e.item]; if (n) s.play(n); if (e.item === 'horn') d.bump(mine ? 0.7 : 0.4); } break;
    case 'splash': { const [n, say] = { magma: ['sizzle', 'Too hot!'], orbit: ['lost', 'Lost in space!'], frost: ['splash', 'Brrr!'], snack: ['splash', 'Spilt milk!'] }[g.track.id] || ['splash', 'Splash!']; if (mine) { s.play(n); g.hud.say(say); g.slowFor = 0; } else if (k > 0.25) s.play(n); break; }
    case 'smash': if (k > 0.2) s.play('smash', k); if (mine) d.bump(0.4); break;
    case 'rank': if (mine && !g.race.over) s.play(e.to < e.from ? 'up' : 'down'); break;
    case 'lap': if (mine) { if (e.lap === g.race.laps) { s.play('last'); g.hud.say('Final lap!'); g.music.finalLap(); } else { s.play('lap'); g.hud.say(`Lap ${e.lap}`); g.music.heat = 1; } } break;
    case 'finish': if (mine) { const win = e.place === 1 || g.trial; s.play(win || e.place <= 3 ? 'win' : 'lose'); g.music.stop(); g.hud.say(g.trial ? 'Finish!' : win ? 'You win!' : 'Finish!'); g.dir.cut('podium'); v.actor.act('cheer', 9); g.slowFor = 0.5; const p = g.race.track.point(g.race.track.start + 16); g.fx.confetti(p.x, p.y + 6, p.z, win ? 220 : 120); g.input.clear(); g.hud.finish(); } break;
  }
}
// The first minute teaches one thing at a time, when it matters.
export function teach(g) {
  const r = g.race, c = r.human, h = g.hud, t = r.track, p = g.phone; if (r.time < 0 || r.over) return; const key = (k) => (g.padUsed ? '' : `<kbd>${k}</kbd>`);
  if (r.time > 3 && Math.abs(t.get('curve', c.s + 30)) > 0.014 && c.v > 20) h.teach('drift', p ? 'Hold Drift while you steer, then let go for a boost' : `Hold ${key('Space')} while you steer, then let go for a boost`, 5);
  if (c.item) h.teach('item', p ? 'Tap the round item button to use it' : `Press ${key('E')} to use your item`, 4); if (t.gap(t.lip, c.s) > 0 && t.gap(t.lip, c.s) < 75) h.teach('jump', p ? 'Tap Drift in the air for a trick boost' : `Tap ${key('Space')} in the air for a trick boost`, 3.5);
}
