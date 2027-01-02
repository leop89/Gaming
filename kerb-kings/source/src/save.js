// Settings and records, kept in this browser only.
const KEY = 'kerb-kings-1', ID = /^[a-z]{3,12}$/;
export const DEFAULTS = { level: 'easy', laps: 3, quality: 'high', fps: 0, fov: 66, steer: 1, help: true, music: 0.55, sound: 0.8, slow: true, shake: true, blur: true, counter: false, device: '' };
const LIMITS = { level: ['easy', 'normal', 'hard'], laps: [3, 5], quality: ['low', 'medium', 'high'], fps: [0, 60, 30], device: ['', 'computer', 'phone'] }, RANGES = { fov: [55, 85], steer: [0.5, 1.5], music: [0, 1], sound: [0, 1] };
// Anything odd in storage is ignored, one value at a time.
export function clean(raw) {
  const o = { ...DEFAULTS }; if (!raw || typeof raw !== 'object') return o;
  for (const k of Object.keys(DEFAULTS)) { const v = raw[k]; if (LIMITS[k]) { if (LIMITS[k].includes(v)) o[k] = v; } else if (RANGES[k]) { if (typeof v === 'number' && v >= RANGES[k][0] && v <= RANGES[k][1]) o[k] = v; } else if (typeof v === 'boolean') o[k] = v; } return o;
}
export const medal = (p) => (p === 1 ? 'gold' : p === 2 ? 'silver' : p === 3 ? 'bronze' : '');
const okTime = (t) => typeof t === 'number' && t > 5 && t < 3600;
export class Save {
  constructor(store) { this.store = store; let d = {}; try { d = JSON.parse(store?.getItem(KEY) || '{}') || {}; } catch { d = {}; } this.settings = clean(d.settings); this.records = { lap: okTime(d.records?.lap) ? d.records.lap : 0, race: {}, wins: Number.isInteger(d.records?.wins) && d.records.wins >= 0 ? d.records.wins : 0, driver: typeof d.records?.driver === 'string' ? d.records.driver.slice(0, 12) : 'zizi' }; this.times(this.records.race, d.records?.race); const R = this.records; R.track = typeof d.records?.track === 'string' && ID.test(d.records.track) ? d.records.track : 'porto'; R.more = {}; R.cups = {};
    for (const [k, v] of Object.entries(d.records?.more || {}).slice(0, 40)) if (ID.test(k)) { R.more[k] = { lap: okTime(v?.lap) ? v.lap : 0, race: {} }; this.times(R.more[k].race, v?.race); } for (const [k, v] of Object.entries(d.records?.cups || {}).slice(0, 40)) if (ID.test(k) && [1, 2, 3].includes(v)) R.cups[k] = v; }
  times(to, from) { for (const [k, v] of Object.entries(from || {})) if (/^(easy|normal|hard|trial)-[35]$/.test(k) && okTime(v)) to[k] = v; }
  // Porto Sole keeps the place it had before there were other tracks.
  of(track) { return track === 'porto' ? this.records : this.records.more[track] || { lap: 0, race: {} }; }
  write() { try { this.store?.setItem(KEY, JSON.stringify({ settings: this.settings, records: this.records })); } catch { /* private windows may refuse; the game still works */ } }
  set(k, v) { this.settings = clean({ ...this.settings, [k]: v }); this.write(); return this.settings[k]; }
  reset() { const d = this.settings.device; this.settings = { ...DEFAULTS, device: d }; this.write(); }
  // Returns which records a finished race broke.
  finish({ track = 'porto', mode, laps, time, best, place }) { const all = this.records; if (track !== 'porto') all.more[track] ||= { lap: 0, race: {} }; const r = this.of(track), k = `${mode}-${laps}`, out = { lap: okTime(best) && (!r.lap || best < r.lap), race: okTime(time) && (!r.race[k] || time < r.race[k]) }; if (out.lap) r.lap = best; if (out.race) r.race[k] = time; if (mode !== 'trial') { if (place === 1) all.wins++; if (place <= 3) all.cups[track] = Math.min(place, all.cups[track] || 9); } this.write(); return out; }
}
export const clock = (t) => { if (!t) return '–'; const m = Math.floor(t / 60), s = t - m * 60; return `${m}:${s.toFixed(2).padStart(5, '0')}`; };
