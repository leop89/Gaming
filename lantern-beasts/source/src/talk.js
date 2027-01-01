// Decides who says what, and when. Listens to the fight; never changes it.
import { LINES } from './dialogue.js';
export class Talk {
  constructor(voice, show) { this.v = voice; this.show = show; this.on = true; this.used = {}; }
  // What is said before the first blow: the opponent threatens, you answer
  plan(a, b) { return a === b ? [[1, a, 'mirror'], [0, a, 'hit2']] : [[1, b, 'vs_' + a], [0, a, 'vs_' + b]]; }
  // Lays the opening out in frames: when each one speaks, and when the drum sounds
  open(a, b) { this.reset(); let t = 24; const cuts = this.plan(a, b).map(([i, w, k]) => { const at = t; t += Math.round(this.v.length(w + '_' + k) * 60) + 12; return { i, w, k, at }; }); return { cuts, frames: t + 62 }; }
  reset() { this.queue = []; this.wait = 0; this.low = [0, 0]; this.v.hush(); this.show(null); }
  line(f, key, rank) { return this.speak(f.def.id, key, rank, f.index ? 0.25 : -0.25, f.def.name, f.def.hex); }
  speak(who, key, rank, pan = 0, name = '', hex = '') { if (!this.on || !LINES[who]?.[key]) return 0; const n = this.v.say(who + '_' + key, pan, rank); if (n && name && key !== 'end') this.show(name, LINES[who][key], n + 0.35, hex); return n; }
  later(s, fn) { this.queue.push([s, fn]); }
  pick(w, keys) { const n = (this.used[w + keys[0]] = (this.used[w + keys[0]] ?? Math.floor(Math.random() * keys.length)) + 1); return keys[n % keys.length]; }
  tick(dt) { this.wait -= dt; for (const q of this.queue) q[0] -= dt; const go = this.queue.filter((q) => q[0] <= 0); this.queue = this.queue.filter((q) => q[0] > 0); go.forEach((q) => q[1]()); }
  on_(e, fight) {
    if (!this.on) return; const f = fight.f[e.who], call = (k, r = 6) => this.speak('caller', k, r);
    switch (e.type) {
      case 'speak': this.line(f, e.key, e.who ? 4 : 5); break; case 'skip': this.v.hush(); this.show(null); break; case 'ready': call('ready'); break; case 'go': call('go'); this.wait = 5; break; 
      case 'kindle': this.line(f, e.tier === 2 ? 'form2' : 'form1', 4); this.wait = 6; break; case 'beamFire': if (this.line(f, 'beam', 3)) this.wait = Math.max(this.wait, 4); break;
      case 'hit': { const b = fight.f[1 - e.who]; if (fight.phase !== 'fight') break; const hurt = b.hp > 0 && b.hp < b.def.hp * 0.28 && !this.low[b.index]; if (hurt && this.wait < 3) { if (this.line(b, 'low', 2)) { this.low[b.index] = 1; this.wait = 8; } } else if (this.wait <= 0 && e.combo >= 5) { if (this.line(f, this.pick(f.def.id, ['hit1', 'hit2']), 1)) this.wait = 11; } break; }
      case 'dazed': call('end', 7); this.later(1.15, () => fight.phase === 'finish' && this.line(f, 'dazed', 5)); break; case 'finisher': this.queue = []; this.line(f, 'fin', 8); break; case 'mercy': this.queue = []; call('mercy', 8); break;
      case 'cue': if (e.cue === 'title') { const n = this.line(f, 'end', 9); this.done = n; } break; case 'finReset': this.queue = []; break;
      case 'ko': case 'closed': case 'timeUp': if (fight.fin) { this.later(this.done || 1.6, () => call('brutal', 9)); break; } { const how = fight.result?.how; if (how !== 'mercy') this.later(0.25, () => call(how === 'time' ? 'time' : 'ko', 7)); } { const w = fight.result?.winner; if (w >= 0) this.later(1.25, () => this.line(fight.f[w], this.pick(fight.f[w].def.id, ['win1', 'win2']), 8)); } break;
    }
  }
}
