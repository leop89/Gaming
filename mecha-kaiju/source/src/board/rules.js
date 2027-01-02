// The board game itself. No drawing and no clock: it asks for one thing at a time and waits for the answer.
// Every chance comes from one seed, so the same seed and the same answers always give the same game. That is how a saved game comes back.
import { TITANS } from '../sim/titans.js';
import { rng, clamp } from '../util.js';
import { SPACES, AREAS, ARENA, CRATER } from './map.js';
export const B = { start: 520, seat: 30, pass: 120, land: 200, toll: 0.55, step: [1, 1.8, 2.8], set: 2, mark: 70, fort: 0.6, fix: 0.45, hurt: 0.3, rest: 0.14, passHeal: 0.2, floor: 0.2, clash: [50, 15], boss: 300, wheel: 30, rounds: { 2: 12, 3: 10, 4: 8 }, secs: { fight: 75, boss: 90 }, home: 0.06, crews: 0.34 };
const N = SPACES.length;
export class Board {
  constructor(o, town) { // o: seed, rounds, players [{ kind, human }]; town: which buildings stand on which space, from map.owners(world)
    this.o = o; this.R = rng(o.seed); this.town = town; this.size = new Map(); for (const q of town.values()) for (const id of q.ids) this.size.set(id, q.w?.[id] || 1);
    this.p = o.players.map((q, i) => ({ i, kind: q.kind, name: TITANS[q.kind].name, human: !!q.human, at: 0, energy: B.start + B.seat * i, hp: 1, out: false, skip: 0, won: 0, fights: 0, half: 0 }));
    this.land = SPACES.map(() => ({ owner: null, level: 0 })); this.down = new Map(); this.round = 1; this.rounds = o.rounds || B.rounds[this.p.length] || 8; this.turn = 0; this.answers = []; this.cards = []; this.run = this.play(); this.want = this.run.next().value;
  }
  answer(v) { if (this.over) return this.want; if (this.want.t !== 'show') this.answers.push(v ?? null); this.want = this.run.next(v).value; return this.want; }
  replay(list) { for (const v of list) { while (this.want.t === 'show') this.answer(); if (this.over) return; this.answer(v); } }

  get alive() { return this.p.filter((q) => !q.out); }
  owned(p) { return SPACES.filter((s) => this.land[s.i].owner === p.i); }
  has(p, power) { return this.owned(p).some((s) => s.power === power); }
  whole(i) { const s = SPACES[i], o = this.land[i].owner; return s.area && o !== null && SPACES.every((q) => q.area !== s.area || this.land[q.i].owner === o); }
  standing(i) { const q = this.town.get(i); if (!q || !q.total) return 1; let lost = 0; for (const id of q.ids) if (this.down.has(id)) lost += q.w[id]; return clamp(1 - lost / q.total, 0, 1); }
  worth(i) { return Math.round(SPACES[i].price * (1 + this.land[i].level * B.fort)); }
  wealth(p) { return p.energy + this.owned(p).reduce((t, s) => t + this.worth(s.i), 0); }
  toll(i) { const s = SPACES[i], l = this.land[i], k = 0.4 + 0.6 * this.standing(i); return Math.max(5, Math.round((s.type === 'landmark' ? B.mark : s.price * B.toll * B.step[l.level] * (this.whole(i) ? B.set : 1)) * k / 5) * 5); }
  side(p, home = 0) { return { hp: 0.55 + 0.45 * p.hp, dealt: this.has(p, 'power') ? 1.15 : 1, taken: (this.has(p, 'castle') ? 0.85 : 1) * (1 - home * B.home) }; }
  odds(a, b) { const f = (s) => (s.hp * s.dealt / s.taken) ** 5.3; return f(a) / (f(a) + f(b)); }
  ranking() { return [...this.p].sort((a, b) => a.out - b.out || (b.outAt || 99) - (a.outAt || 99) || this.wealth(b) - this.wealth(a)); }
  say(text, who, more) { return { t: 'show', kind: 'note', text, who: who?.i, ...more }; }

  * play() {
    for (; this.round <= this.rounds; this.round++) {
      yield { t: 'show', kind: 'round', round: this.round };
      for (const p of this.p) { if (p.out) continue; this.turn = p.i; yield* this.go(p); if (this.alive.length < 2) return yield* this.finish(); }
      yield* this.clash(); if (this.alive.length < 2) break; yield* this.crews();
    }
    return yield* this.finish();
  }
  * finish() { this.over = true; while (true) yield { t: 'end', ranking: this.ranking() }; }
  * go(p) {
    p.half = 0; if (this.has(p, 'wheel')) { p.energy += B.wheel; yield this.say(`${p.name} collects ${B.wheel} energy from the Big Wheel.`, p); }
    if (p.skip) { p.skip--; return yield this.say(`${p.name} is held at the Army Base and misses this turn.`, p); }
    p.hp = Math.min(1, p.hp + B.rest); if (p.human) yield { t: 'roll', who: p.i };
    const a = 1 + Math.floor(this.R() * 6), b = 1 + Math.floor(this.R() * 6); this.dice = [a, b]; yield { t: 'show', kind: 'dice', who: p.i, dice: [a, b] }; yield* this.walk(p, a + b); yield* this.arrive(p);
  }
  * walk(p, n) { const from = p.at; p.at = (p.at + n) % N; yield { t: 'show', kind: 'move', who: p.i, from, steps: n }; if (from + n > N) { p.energy += B.pass; p.hp = Math.min(1, p.hp + B.passHeal); yield this.say(`${p.name} passes the Harbour: ${B.pass} energy and some repairs.`, p); } }
  * arrive(p) {
    const s = SPACES[p.at], l = this.land[s.i]; if (s.type === 'district' || s.type === 'landmark') return yield* (l.owner === null ? this.empty(p, s) : l.owner === p.i ? this.home(p, s) : this.rival(p, s, this.p[l.owner]));
    if (s.type === 'harbour') { p.energy += B.land; p.hp = Math.min(1, p.hp + B.passHeal); return yield this.say(`${p.name} stops at the Harbour and collects ${B.land} energy.`, p); }
    if (s.type === 'lair') { p.hp = 1; return yield this.say(`${p.name} rests in the Lair and is fully healed.`, p); }
    if (s.type === 'army') { p.skip = 1; p.hp = Math.max(B.floor, p.hp - 0.1); return yield this.say(`The army has ${p.name} surrounded. ${p.name} misses the next turn.`, p); }
    if (s.type === 'volcano') return yield* this.volcano(p); return yield* this.alert(p);
  }
  * empty(p, s) {
    if (p.energy < s.price) return yield this.say(`${s.name} costs ${s.price}. ${p.name} cannot afford it.`, p); const near = s.area && SPACES.filter((q) => q.area === s.area && this.land[q.i].owner === p.i).length;
    const yes = p.human ? yield { t: 'ask', who: p.i, space: s.i, title: `Claim ${s.name}?`, text: s.type === 'landmark' ? s.text : `Rivals who land here pay ${this.toll(s.i)} energy. ${near === 2 ? `This completes ${AREAS[s.area].name} and doubles its tolls.` : `Own all three of ${AREAS[s.area].name} to double the tolls.`}`, options: [{ id: 'yes', text: `Claim for ${s.price}` }, { id: 'no', text: 'Leave it' }] } : p.energy - s.price >= (near === 2 ? 0 : 20 + this.R() * 50) ? 'yes' : 'no';
    if (yes !== 'yes') return yield this.say(`${p.name} leaves ${s.name} alone.`, p); p.energy -= s.price; this.land[s.i] = { owner: p.i, level: 0 }; yield this.say(`${p.name} claims ${s.name}${this.whole(s.i) ? ` and now holds all of ${AREAS[s.area].name}` : ''}.`, p, { space: s.i });
  }
  * home(p, s) {
    const l = this.land[s.i], k = this.standing(s.i), fix = Math.round(s.price * B.fix * (1 - k) / 5) * 5, up = s.type === 'district' && l.level < 2 ? Math.round(s.price * B.fort / 5) * 5 : 0, o = []; if (up && p.energy >= up) o.push({ id: 'fort', text: `Fortify for ${up}`, sub: `Toll ${this.toll(s.i)} becomes ${Math.round(this.toll(s.i) * B.step[l.level + 1] / B.step[l.level] / 5) * 5}` }); if (k < 0.85 && fix && p.energy >= fix) o.push({ id: 'fix', text: `Rebuild for ${fix}`, sub: `${Math.round(k * 100)}% still standing` });
    if (!o.length) return yield this.say(`${p.name} is at home in ${s.name}.`, p); let c; if (p.human) c = yield { t: 'ask', who: p.i, space: s.i, title: `${s.name} is yours`, text: 'A fortified district charges more and helps you defend it.', options: [...o, { id: 'no', text: 'Move on' }] }; else c = p.energy - up > 130 && o.some((q) => q.id === 'fort') ? 'fort' : p.energy - fix > 130 && o.some((q) => q.id === 'fix') ? 'fix' : 'no';
    if (c === 'fort' && o.some((q) => q.id === 'fort')) { p.energy -= up; l.level++; return yield this.say(`${p.name} fortifies ${s.name}. The toll is now ${this.toll(s.i)}.`, p, { space: s.i }); } if (c === 'fix' && o.some((q) => q.id === 'fix')) { p.energy -= fix; for (const id of this.town.get(s.i).ids) this.down.delete(id); return yield this.say(`${p.name} rebuilds ${s.name}.`, p, { space: s.i }); } return yield this.say(`${p.name} moves on.`, p);
  }
  * rival(p, s, q) {
    let t = this.toll(s.i); if (q.half) t = Math.round(t / 10) * 5; const l = this.land[s.i], me = this.side(p), he = this.side(q, l.level + 1), k = this.odds(me, he); let c;
    if (p.human) c = yield { t: 'ask', who: p.i, space: s.i, rival: q.i, title: `${q.name} owns ${s.name}`, text: `Pay the toll of ${t}, or refuse and fight for it. Win and ${s.name} is yours. Lose and you pay ${t * 2}.`, options: [{ id: 'pay', text: `Pay ${t}` }, { id: 'fight', text: 'Refuse and fight', sub: k > 0.62 ? 'You are in better shape' : k < 0.38 ? 'You are in worse shape' : 'An even match' }] };
    else { const win = this.worth(s.i) * 1.15, lose = Math.min(t * 2, p.energy + 200) + 60; c = k * win - (1 - k) * lose - 45 + (this.R() - 0.5) * 60 > -t ? 'fight' : 'pay'; }
    if (c !== 'fight') { yield this.say(`${p.name} pays ${q.name} ${t} energy.`, p, { space: s.i }); return yield* this.pay(p, q, t); }
    const won = yield* this.fight(p, q, s, 'toll', l.level + 1); if (won) { this.land[s.i] = { owner: p.i, level: Math.max(0, l.level - 1) }; yield this.say(`${p.name} takes ${s.name} from ${q.name}${this.whole(s.i) ? ` and now holds all of ${AREAS[s.area].name}` : ''}.`, p, { space: s.i }); } else { yield this.say(`${q.name} keeps ${s.name}. ${p.name} pays double: ${t * 2}.`, q, { space: s.i }); yield* this.pay(p, q, t * 2); }
  }
  * pay(p, q, n) { // what cannot be paid in energy is paid in land, cheapest first, and after that the titan is out
    const cash = Math.min(p.energy, n); p.energy -= cash; if (q) q.energy += cash; n -= cash; while (n > 0) { const s = this.owned(p).sort((a, b) => this.worth(a.i) - this.worth(b.i))[0]; if (!s) { p.out = true; p.outAt = this.round; p.hp = 0; return yield this.say(`${p.name} has nothing left and is out of the game.`, p, { big: true }); } const v = this.worth(s.i), l = this.land[s.i]; if (q) { l.owner = q.i; yield this.say(`${p.name} is short, and hands ${s.name} to ${q.name}.`, p, { space: s.i }); } else { this.land[s.i] = { owner: null, level: 0 }; yield this.say(`${p.name} is short, and gives up ${s.name}.`, p, { space: s.i }); } const back = Math.max(0, v - n); if (q) { const r = Math.min(back, q.energy); q.energy -= r; p.energy += r; } else p.energy += back; n -= v; }
  }
  * fight(a, b, place, why, home = 0) { // b null: the giant under the volcano
    const boss = a.kind === 'magaryu' ? 'shin_tetsuoni' : 'shin_magaryu', sides = [this.side(a), b ? this.side(b, home) : { hp: 1, dealt: 1, taken: 1 }];
    const r = (yield { t: 'fight', why, a: a.i, b: b ? b.i : null, boss: b ? null : boss, place: { name: place.name, x: place.x, z: place.z, across: !!place.across }, limit: b ? B.secs.fight : B.secs.boss, sides, down: [...this.down.keys()] }) || {}; const won = !!r.won, hp = Array.isArray(r.hp) ? r.hp : [0.3, 0.3]; a.fights++; if (b) b.fights++;
    [a, b].forEach((q, i) => { if (!q) return; const lost = clamp(1 - clamp(+hp[i] || 0, 0, 1) / sides[i].hp, 0, 1), w = i ? !won : won; q.hp = clamp(q.hp - B.hurt * lost, B.floor, 1); if (w) q.won++; }); for (const id of Array.isArray(r.down) ? r.down : []) if (this.size.has(id) && !this.down.has(id)) this.down.set(id, this.round); return won;
  }
  * clash() { // the two closest in wealth, but not the same two twice running unless there is no one else
    const l = this.alive; let best = null, bd = 1e9; for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const d = Math.abs(this.wealth(l[i]) - this.wealth(l[j])) + (l.length > 2 && this.last === `${l[i].i}-${l[j].i}` ? 1e6 : 0); if (d < bd) { bd = d; best = [l[i], l[j]]; } } const [a, b] = best; this.last = `${a.i}-${b.i}`; const prize = B.clash[0] + B.clash[1] * this.round;
    yield this.say(`Round ${this.round} clash: ${a.name} against ${b.name} in Pagoda Square, for ${prize} energy.`, null, { big: true, clash: [a.i, b.i] }); const won = yield* this.fight(a, b, ARENA, 'clash'), w = won ? a : b, n = Math.round(prize * (this.has(w, 'stadium') ? 1.5 : 1)); w.energy += n; yield this.say(`${w.name} wins the clash and ${n} energy.`, w, { big: true });
  }
  * crews() { const l = [...this.down].sort((a, b) => a[1] - b[1]), n = Math.round(l.length * B.crews); for (const [id] of l.slice(0, n)) this.down.delete(id); if (n > 3) yield this.say('Overnight, repair crews put some of the city back up.', null); }
  * volcano(p) {
    let c; if (p.human) c = yield { t: 'ask', who: p.i, space: p.at, title: 'Something is awake in the Volcano', text: `Fight the giant down there. Beat it within ${B.secs.boss} seconds for ${B.boss} energy. Lose and you only carry the injuries.`, options: [{ id: 'fight', text: `Fight for ${B.boss}` }, { id: 'no', text: 'Back away slowly' }] }; else c = p.hp > 0.7 ? 'fight' : 'no';
    if (c !== 'fight') return yield this.say(`${p.name} backs away from the Volcano.`, p); if (yield* this.fight(p, null, CRATER, 'boss')) { p.energy += B.boss; yield this.say(`${p.name} beats the giant and takes ${B.boss} energy.`, p, { big: true }); } else yield this.say(`The giant sends ${p.name} home hurt.`, p);
  }
  * alert(p) {
    if (!this.cards.length) this.cards = CARDS.map((_, i) => [this.R(), i]).sort((a, b) => a[0] - b[0]).map((q) => q[1]); const c = CARDS[this.cards.pop()]; yield { t: 'show', kind: 'card', who: p.i, title: c.title, text: c.text.replaceAll('{me}', p.name) }; yield* c.run(this, p);
  }
}
const topple = (g, i, share) => { const q = g.town.get(i); let n = Math.ceil(q.ids.length * share); for (const id of q.ids) if (n > 0 && !g.down.has(id)) { g.down.set(id, g.round); n--; } };
export const CARDS = [
  { title: 'Typhoon', text: 'The storm comes ashore and flattens half of the docks.', * run(g) { for (const s of SPACES) if (s.area === 'dock') topple(g, s.i, 0.5); } },
  { title: 'Air strike', text: 'Jets catch {me} in the open. {me} is hurt.', * run(g, p) { p.hp = Math.max(B.floor, p.hp - 0.25); } },
  { title: 'Express line', text: '{me} tears up the railway and runs on to the next unclaimed space.', * run(g, p) { let n = 0; for (let k = 1; k < N; k++) { const s = SPACES[(p.at + k) % N]; if (s.price && g.land[s.i].owner === null) { n = k; break; } } if (!n) { p.energy += 80; return yield g.say(`Everything is claimed, so ${p.name} takes 80 energy instead.`, p); } yield* g.walk(p, n); yield* g.arrive(p); } },
  { title: 'Spilled reactor', text: '{me} drinks it. 120 energy.', * run(g, p) { p.energy += 120; } },
  { title: 'Damages claim', text: 'The city sends a bill: 20 energy for every space {me} owns.', * run(g, p) { const n = 20 * g.owned(p).length; if (n) yield* g.pay(p, null, n); } },
  { title: 'Hot spring', text: 'Steam, quiet, no helicopters. {me} recovers.', * run(g, p) { p.hp = Math.min(1, p.hp + 0.5); } },
  { title: 'Blackout', text: 'The lights are out. Tolls on {me}\'s spaces are halved until the next turn.', * run(g, p) { p.half = 1; } },
  { title: 'Ambush', text: '{me} jumps the richest rival. The winner takes 100 energy from the loser.', * run(g, p) { const q = g.alive.filter((r) => r !== p).sort((a, b) => g.wealth(b) - g.wealth(a))[0], won = yield* g.fight(p, q, ARENA, 'ambush'), [w, l] = won ? [p, q] : [q, p]; yield g.say(`${w.name} wins the ambush. ${l.name} pays 100.`, w); yield* g.pay(l, w, 100); } },
  { title: 'Film crew', text: 'The news loves {me}. Every rival pays 30 energy.', * run(g, p) { for (const q of g.alive) if (q !== p) yield* g.pay(q, p, 30); } },
  { title: 'Lava tube', text: 'The ground gives way. {me} falls through to the Volcano.', * run(g, p) { p.at = 18; yield { t: 'show', kind: 'jump', who: p.i }; yield* g.arrive(p); } },
];
