// Remembers settings, key choices and records between visits. Falls back to memory if storage is blocked.
import { DEFAULTS } from './config.js';
const KEY = 'lantern-beasts-v1'; let mem = null;
export const KEYS = { left: 'KeyA', right: 'KeyD', up: 'KeyW', down: 'KeyS', jump: 'Space', quick: 'KeyJ', heavy: 'KeyK', blast: 'KeyL', guard: 'KeyH', gather: 'KeyU', beam: 'KeyI', kindle: 'KeyO' };
export const fresh = () => ({ settings: { ...DEFAULTS }, keys: { ...KEYS }, best: { easy: 0, normal: 0, hard: 0 }, cleared: false, combo: 0, seenHelp: false });
export function clean(d) { // old or damaged saves must never break the game
  const f = fresh(); if (!d || typeof d !== 'object') return f; for (const k in f.settings) if (typeof d.settings?.[k] === typeof f.settings[k]) f.settings[k] = d.settings[k]; const lim = { fov: [36, 62], camSpeed: [1, 10], volume: [0, 100], music: [0, 100], voice: [0, 100] }; for (const k in lim) f.settings[k] = Math.min(lim[k][1], Math.max(lim[k][0], f.settings[k])); if (!['easy', 'normal', 'hard'].includes(f.settings.difficulty)) f.settings.difficulty = 'easy'; if (!['low', 'medium', 'high'].includes(f.settings.quality)) f.settings.quality = 'high'; if (!['anime', 'natural'].includes(f.settings.look)) f.settings.look = 'anime'; if (!['30', '60', 'max'].includes(f.settings.fps)) f.settings.fps = '60';
  for (const k in f.keys) if (typeof d.keys?.[k] === 'string') f.keys[k] = d.keys[k]; if (new Set(Object.values(f.keys)).size < Object.keys(f.keys).length) f.keys = { ...KEYS }; for (const k in f.best) if (Number.isFinite(d.best?.[k])) f.best[k] = Math.max(0, d.best[k]); f.cleared = d.cleared === true; f.seenHelp = d.seenHelp === true; f.combo = Number.isFinite(d.combo) ? d.combo : 0; return f;
}
export function load() { try { return clean(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch { return clean(mem); } }
export function store(d) { mem = JSON.parse(JSON.stringify(d)); try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* private window: keep it in memory */ } }
