// Phones and tablets: left thumb walks, right thumb looks, big buttons for everything else.
const $ = id => document.getElementById(id);
export const isTouch = () => (navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches) || /[?&]touch\b/.test(location.search);
const STICK = 58,
  LOOK = 0.0062; // stick reach in pixels; radians turned per pixel of thumb travel
/** analog stick, read by the player code: x right, y forward, each -1..1 */
export const stick = { x: 0, y: 0, on: false };

/** link: { keys, playing(), look(dx, dy), reload(), grenade(), swap(), pause() } */
export function startTouch(link) {
  if (!isTouch()) return false;
  document.documentElement.classList.add('touch');
  const pad = $('touchPad'),
    base = $('stickBase'),
    knob = $('stickKnob');
  let move = null,
    look = null;
  const rest = () => {
    stick.x = stick.y = 0;
    stick.on = false;
    link.keys.shift = false;
    base.classList.remove('on');
    knob.style.transform = '';
    move = null;
  };
  const dragStick = t => {
    let dx = t.clientX - move.x,
      dy = t.clientY - move.y;
    const d = Math.hypot(dx, dy),
      k = d > STICK ? STICK / d : 1;
    dx *= k;
    dy *= k;
    const len = Math.min(1, d / STICK),
      dead = len < 0.12 ? 0 : 1;
    stick.x = (dx / STICK) * dead;
    stick.y = (-dy / STICK) * dead;
    stick.on = !!dead;
    link.keys.shift = len > 0.96 && stick.y > 0.75; // pushed all the way forward: run
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  const dragLook = t => {
    link.look((t.clientX - look.x) * LOOK, (t.clientY - look.y) * LOOK);
    look.x = t.clientX;
    look.y = t.clientY;
  };
  const down = (t, fromButton) => {
    if (!fromButton && t.clientX < innerWidth * 0.42 && !move) {
      move = { id: t.identifier, x: t.clientX, y: t.clientY };
      base.style.left = t.clientX + 'px';
      base.style.top = t.clientY + 'px';
      base.classList.add('on');
      dragStick(t);
    } else if (!look) look = { id: t.identifier, x: t.clientX, y: t.clientY };
  };
  const moved = e => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (move && t.identifier === move.id) dragStick(t);
      else if (look && t.identifier === look.id) dragLook(t);
    }
  };
  const up = e => {
    for (const t of e.changedTouches) {
      if (move && t.identifier === move.id) rest();
      if (look && t.identifier === look.id) look = null;
    }
  };
  pad.addEventListener(
    'touchstart',
    e => {
      e.preventDefault();
      if (e.target === pad && link.playing()) for (const t of e.changedTouches) down(t);
    },
    { passive: false },
  );
  pad.addEventListener('touchmove', moved, { passive: false });
  pad.addEventListener('touchend', up);
  pad.addEventListener('touchcancel', up);
  // hold buttons: the thumb on FIRE can also turn, so you can track a target while shooting
  const hold = (id, on, off, steer) => {
    const b = $(id);
    b.addEventListener(
      'touchstart',
      e => {
        e.preventDefault();
        e.stopPropagation();
        b.classList.add('on');
        on();
        if (steer) for (const t of e.changedTouches) down(t, true);
      },
      { passive: false },
    );
    const end = e => {
      e.preventDefault();
      b.classList.remove('on');
      if (off) off();
      up(e);
    };
    b.addEventListener('touchend', end);
    b.addEventListener('touchcancel', end);
  };
  const K = link.keys;
  hold(
    'tFire',
    () => {
      K.mouseFire = true;
    },
    () => {
      K.mouseFire = false;
    },
    true,
  );
  hold('tAim', () => {
    K.mouseAim = !K.mouseAim;
    $('tAim').classList.toggle('lock', K.mouseAim);
  });
  hold(
    'tJump',
    () => {
      K[' '] = true;
    },
    () => {
      K[' '] = false;
    },
    true,
  );
  hold('tReload', link.reload);
  hold('tNade', link.grenade);
  hold('tSwap', link.swap);
  hold('tPause', link.pause);
  // stop the page itself from scrolling, zooming or selecting text
  document.addEventListener('gesturestart', e => e.preventDefault());
  document.addEventListener('dblclick', e => e.preventDefault());
  const turned = () => {
    const tall = innerHeight > innerWidth;
    if (tall && link.playing()) link.pause();
  };
  addEventListener('resize', turned);
  addEventListener('orientationchange', turned);
  return {
    reset() {
      rest();
      look = null;
      $('tAim').classList.remove('lock');
    },
  };
}
/** Fill the screen and hold it sideways, where the phone allows it (iPhones only allow it from the home screen). */
export function goFullscreen() {
  const el = document.documentElement,
    f = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!f || document.fullscreenElement) return;
  try {
    const p = f.call(el, { navigationUI: 'hide' });
    if (p && p.then)
      p.then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {})).catch(() => {});
  } catch (e) {
    /* not allowed here */
  }
}
