// Every page outside the fight: main menu, options, credits, pause, results, and the "are you sure?" box.
const $ = id => document.getElementById(id);
const PAGES = ['startScreen', 'pauseScreen', 'gameOverScreen', 'winScreen', 'settingsScreen', 'creditsScreen'];
export const DEFAULTS = { difficulty: 1, sens: 1, fov: 75, master: 0.8, music: 0.5, sfx: 1, quality: 2, fps: 0, invertY: false, showFps: false };
const KEY = 'rambo3d_settings';
const pct = v => Math.round(v * 100) + '%';
const SLIDERS = [
  ['setSens', 'sens', v => (+v).toFixed(1)],
  ['setFov', 'fov', v => Math.round(v) + '°'],
  ['setMaster', 'master', pct],
  ['setMusic', 'music', pct],
  ['setSfx', 'sfx', pct],
];
const CHOICES = [
    ['setDiff', 'difficulty'],
    ['setQual', 'quality'],
    ['setFps', 'fps'],
  ],
  SWITCHES = [
    ['setInvert', 'invertY'],
    ['setShowFps', 'showFps'],
  ];
const HELP = [
  'Recruit: apes hit softer, run slower and notice you later.',
  'Soldier: a fair fight.',
  'Veteran: apes hit harder, run faster and miss less.',
];

export function loadSettings(fallback) {
  const s = { ...DEFAULTS, ...fallback };
  try {
    Object.assign(s, JSON.parse(localStorage.getItem(KEY) || '{}'));
  } catch (e) {
    /* private window: just use the defaults */
  }
  return s;
}
export const saveSettings = s => {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch (e) {
    /* ignore */
  }
};

let game = null,
  back = 'startScreen',
  current = 'startScreen';
/** Show one page, or none to get back to the game. */
export function showPage(id) {
  current = id;
  for (const p of PAGES) $(p).classList.toggle('hidden', p !== id);
  const title = id === 'startScreen' || ((id === 'creditsScreen' || id === 'settingsScreen') && back === 'startScreen');
  $('hud').style.visibility = id ? 'hidden' : 'visible';
  document.documentElement.classList.toggle('inGame', !id);
  document.documentElement.classList.toggle('atTitle', title);
  if (document.activeElement && document.activeElement !== $('playerName')) document.activeElement.blur();
}
export function syncSettings() {
  const s = game.settings;
  for (const [id, key] of CHOICES)
    $(id)
      .querySelectorAll('button')
      .forEach((b, i) => {
        const on = i === (key === 'quality' ? game.quality() : s[key]);
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on);
      });
  for (const [id, key, text] of SLIDERS) {
    $(id).value = s[key];
    $(id + 'V').textContent = text(s[key]);
  }
  for (const [id, key] of SWITCHES) $(id).checked = !!s[key];
  $('diffHelp').textContent = HELP[s.difficulty];
}
/** Ask before anything that throws away a run or a set of choices. */
export function ask(title, text, yes, then) {
  $('askTitle').textContent = title;
  $('askText').textContent = text;
  $('askYes').textContent = yes;
  $('askBox').classList.remove('hidden');
  $('askNo').focus();
  ask.then = then;
}
const closeAsk = () => $('askBox').classList.add('hidden');
const openOptions = from => {
  back = from;
  showPage('settingsScreen');
  syncSettings();
};
const click = (id, f) => $(id).addEventListener('click', f);

function walkWithKeys(e) {
  // arrows move between buttons; Enter presses; Esc goes back
  if (!current) return;
  const asking = !$('askBox').classList.contains('hidden'),
    page = asking ? $('askBox') : $(current);
  if (e.key === 'Escape') {
    if (asking) closeAsk();
    else if (current === 'settingsScreen') showPage(back);
    else if (current === 'creditsScreen') showPage('startScreen');
    return;
  }
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!step || document.activeElement.type === 'text') return;
  const list = [...page.querySelectorAll('button:not(:disabled), input')].filter(b => b.offsetParent || b.type === 'checkbox');
  if (!list.length) return;
  e.preventDefault();
  list[(list.indexOf(document.activeElement) + step + list.length) % list.length].focus();
}
/** link: { settings, touch, quality(), apply(key), start(), resume(), quit() } */
export function startMenus(link) {
  game = link;
  const s = link.settings,
    changed = key => {
      saveSettings(s);
      link.apply(key);
      syncSettings();
    };
  for (const [id, key] of CHOICES)
    $(id)
      .querySelectorAll('button')
      .forEach((b, i) =>
        b.addEventListener('click', () => {
          s[key] = i;
          changed(key);
        }),
      );
  for (const [id, key] of SLIDERS)
    $(id).addEventListener('input', () => {
      s[key] = parseFloat($(id).value);
      changed(key);
    });
  for (const [id, key] of SWITCHES)
    $(id).addEventListener('change', () => {
      s[key] = $(id).checked;
      changed(key);
    });
  click('startBtn', link.start);
  click('settingsBtn', () => openOptions('startScreen'));
  click('pauseSettingsBtn', () => openOptions('pauseScreen'));
  click('settingsBack', () => showPage(back));
  click('creditsBtn', () => {
    back = 'startScreen';
    showPage('creditsScreen');
  });
  click('creditsBack', () => showPage('startScreen'));
  click('resetBtn', () =>
    ask('RESET OPTIONS?', 'Everything on this page goes back to how it started.', 'RESET', () => {
      Object.assign(s, DEFAULTS, link.firstChoices);
      for (const k of Object.keys(DEFAULTS)) link.apply(k);
      saveSettings(s);
      syncSettings();
    }),
  );
  click('resumeBtn', link.resume);
  click('retryBtn', link.start);
  click('playAgainBtn', link.start);
  click('restartBtn', () => ask('START OVER?', 'You will lose this run and its score.', 'START OVER', link.start));
  click('quitBtn', () => ask('LEAVE THIS RUN?', 'You will lose this run and its score.', 'LEAVE', link.quit));
  click('overMenuBtn', link.quit);
  click('winMenuBtn', link.quit);
  click('askNo', closeAsk);
  click('askYes', () => {
    closeAsk();
    ask.then();
  });
  addEventListener('keydown', walkWithKeys);
  showPage('startScreen');
  syncSettings();
}
