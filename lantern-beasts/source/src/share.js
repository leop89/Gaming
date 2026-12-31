// Links people can send: the game itself, or a challenge to beat a score.
import { byId } from './roster.js'; import { LEVELS } from './config.js';
const HOME = 'https://leop89.github.io/Gaming/lantern-beasts/';
export const base = () => (/^https?:$/.test(location.protocol) ? location.origin + location.pathname : HOME);
export const challengeLink = (c) => `${base()}#c=${c.me}.${c.foe}.${c.level}.${c.score}`;
// Anything can be typed into a link, so only known fighters, levels and sensible scores get through
export function readChallenge(hash) {
  const m = /^#c=([a-z]{1,20})\.([a-z]{1,20})\.([a-z]{1,10})\.(\d{1,6})$/.exec(hash || '');
  if (!m || !byId(m[1]) || !byId(m[2]) || !Object.hasOwn(LEVELS, m[3])) return null;
  return { me: m[1], foe: m[2], level: m[3], score: +m[4] };
}
export async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* older browsers and opened files */ }
  const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* nothing left to try */ } t.remove(); return ok;
}
