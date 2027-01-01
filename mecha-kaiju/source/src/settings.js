// What the player can change, and what the game remembers between visits.
import { TITANS } from './sim/titans.js';
export const DEFAULTS = { device: '', difficulty: 'easy', quality: 'auto', fpsCap: 0, fov: 52, look: 100, invert: false, volume: 80, music: 60, shake: true, hints: true, fps: false };
const LIMITS = { difficulty: ['easy', 'normal', 'hard'], quality: ['auto', 'low', 'medium', 'high'], device: ['', 'computer', 'phone'], fpsCap: [0, 30, 60, 120] }, RANGE = { fov: [40, 75], look: [30, 250], volume: [0, 100], music: [0, 100] };
const KEY = 'tonnage.save.v1';
export function clean(raw) { const s = { ...DEFAULTS }; for (const k in DEFAULTS) { const v = raw?.[k]; if (v === undefined) continue; if (LIMITS[k]) { if (LIMITS[k].includes(v)) s[k] = v; } else if (RANGE[k]) { if (Number.isFinite(v)) s[k] = Math.min(RANGE[k][1], Math.max(RANGE[k][0], v)); } else if (typeof v === 'boolean') s[k] = v; } return s; }
export class Save {
  constructor(store) { this.store = store; let raw = null; try { raw = JSON.parse(store?.getItem(KEY)); } catch { /* unreadable or blocked: start fresh */ } this.settings = clean(raw?.settings); this.best = {}; for (const [k, v] of Object.entries(raw?.best || {})) if (/^[a-z]+:[a-z]+$/.test(k) && Number.isFinite(v?.total)) this.best[k] = { total: Math.round(v.total), rank: /^[SABCD]$/.test(v.rank) ? v.rank : 'D' }; this.learned = raw?.learned === true; }
  write() { try { this.store?.setItem(KEY, JSON.stringify({ settings: this.settings, best: this.best, learned: this.learned })); } catch { /* private window: play on without saving */ } }
  record(mode, kind, s) { const k = `${mode}:${kind}`, old = this.best[k]; if (old && old.total >= s.total) return false; this.best[k] = { total: s.total, rank: s.rank }; this.write(); return true; }
  top(mode) { return Object.entries(this.best).filter(([k]) => k.startsWith(mode + ':') && TITANS[k.split(':')[1]]).map(([k, v]) => ({ kind: k.split(':')[1], ...v })).sort((a, b) => b.total - a.total)[0]; }
  reset() { this.settings = { ...DEFAULTS, device: this.settings.device }; this.learned = false; this.write(); }
}
export function store() { try { const s = window.localStorage; s.setItem('tonnage.t', '1'); s.removeItem('tonnage.t'); return s; } catch { return null; } }
