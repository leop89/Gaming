// Options the player chose, how hard the game is, and the link to the sound code.
import { isTouch } from './touch.js';
import { loadSettings, saveSettings as storeSettings } from './menu.js';
import { connectSound } from './sound.js';
import { live } from './state.js';
import { enemies, player } from './world.js';

// ---------- SETTINGS (saved in this browser) ----------
// phones start one step down so they stay smooth; anything you choose is remembered
export const FIRST = isTouch() ? { quality: 0, fov: 80 } : {},
  SETTINGS = loadSettings(FIRST),
  saveSettings = () => storeSettings(SETTINGS);
const DIFF = [
  { name: 'RECRUIT', dmg: 0.6, acc: 0.82, notice: 0.7, nade: 0.6 },
  { name: 'SOLDIER', dmg: 0.85, acc: 1, notice: 1, nade: 1 },
  { name: 'VETERAN', dmg: 1.35, acc: 1.12, notice: 1.3, nade: 1.4 },
];
export const diff = () => DIFF[SETTINGS.difficulty] || DIFF[1];
connectSound({
  me: () => player || { x: 0, z: 0, yaw: 0, hp: 100 },
  state: () => live.gameState,
  foes: () => enemies,
  settings: () => SETTINGS,
  muted: () => live.muted,
});
