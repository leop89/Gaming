(arg) => {
  const g = __g, P = g.player, [secs, seed] = arg; const R = { jumps: {}, yawSnap: {}, yPop: {}, slide: {}, animThrash: {}, stateThrash: {}, inside: {}, pStuck: 0, pJitter: 0, citJitter: 0, ex: [] };
  const add = (o, k, ex) => { o[k] = (o[k] || 0) + 1; if (ex && R.ex.length < 60) R.ex.push(ex); };
  const prev = new Map();
  const lineHitsCitizen = (tx, tz, td) => { for (const a of g.allies) { if (a.dead) continue; const ax = a.x - P.x, az = a.z - P.z, dx = (tx - P.x) / td, dz = (tz - P.z) / td, al = ax * dx + az * dz; if (al < 0.5 || al > td - 0.6) continue; if (Math.abs(ax * dz - az * dx) < 0.75) return true; } return false; };
  let stuckT = 0, lastPX = P.x, lastPZ = P.z, pvx = 0, flips = 0;
  for (let t = 0; t < secs; t += 0.05) {
    if (g.state !== 'playing') break;
    P.hp = Math.max(P.hp, 60);                       // keep the bot alive so the whole run is observed
    // --- bot ---
    let best = null, bs = 1e9;
    for (const e of g.enemies) { if (e.state === 'dead' || e.state === 'idle') continue; const d = Math.hypot(e.x - P.x, e.z - P.z); if (d > 45) continue; let sc = d; if (e.tg && e.tg.ally) sc -= 10; if (sc < bs) { bs = sc; best = e; } }
    g.keys.mouseFire = false;
    if (best) { const d = Math.hypot(best.x - P.x, best.z - P.z), want = Math.atan2(-(best.x - P.x), -(best.z - P.z)); let dy = want - P.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); P.yaw += Math.max(-0.2, Math.min(0.2, dy));
      P.pitch = Math.atan2((best.y || 0) + best.T.height * 0.55 - (P.y + P.eye), d); const bl = lineHitsCitizen(best.x, best.z, d);
      if (Math.abs(dy) < 0.08 && !bl) g.keys.mouseFire = true; g.keys.w = d > 12 || bl; g.keys.s = d < 3; const side = Math.floor(t / 2.5) % 2 === 0; g.keys.a = bl && side; g.keys.d = bl && !side; }
    else { let dy = -P.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); P.yaw += Math.max(-0.15, Math.min(0.15, dy)); P.pitch = 0; g.keys.w = true; g.keys.s = false; g.keys.a = P.x > 5; g.keys.d = P.x < -5; }
    if ((P.mag[2] || 0) + (P.ammo[2] || 0) < 30) { P.ammo[2] = 120; }
    if (window.__side > 0) { window.__side -= 0.05; g.keys.a = window.__sideDir < 0; g.keys.d = window.__sideDir > 0; }   // stepping round a parked truck
    g.keys.shift = Math.floor(t / 7) % 3 === 0; g.keys[' '] = Math.random() < 0.01;
    g.sim(0.05);
    // --- player checks ---
    const pm = Math.hypot(P.x - lastPX, P.z - lastPZ);
    if ((g.keys.w || g.keys.a || g.keys.d) && pm < 0.005 && !best) stuckT += 0.05; else stuckT = 0;
    if (stuckT > 0.4 && !(window.__side > 0)) { window.__side = 1.0; window.__sideDir = P.x > 0 ? -1 : 1; }
    if (stuckT > 3) { R.pStuck++; stuckT = 0; if (R.ex.length < 60) R.ex.push('player stuck at ' + P.x.toFixed(1) + ',' + P.z.toFixed(1)); }
    if (pm > 1.2) add(R.jumps, 'player', 'player jump ' + pm.toFixed(2) + ' at ' + P.z.toFixed(0));
    const vx = P.x - lastPX; if (Math.sign(vx) !== Math.sign(pvx) && Math.abs(vx) > 0.02 && Math.abs(pvx) > 0.02 && !g.keys.a && !g.keys.d) flips++; pvx = vx; lastPX = P.x; lastPZ = P.z;
    // --- creatures ---
    for (const e of [...g.enemies, ...g.allies]) {
      const o = e.obj; if (!o) continue; const kind = e.ally ? 'citizen' : e.T.name, st = e.state;
      const p = prev.get(e);
      const cur = { x: o.position.x, y: o.position.y, z: o.position.z, ry: o.rotation.y, st, anim: e.cur, t };
      if (p && !e.dead && st !== 'dead' && p.st !== 'dead') {
        const dd = Math.hypot(cur.x - p.x, cur.z - p.z);
        const maxV = (e.ally ? 5 : (e.T.run || 6) * 1.9) * 0.05 + 0.25;
        if (dd > maxV && !(st === 'leap' || p.st === 'leap' || st === 'lunge')) add(R.jumps, kind + ':' + p.st + '>' + st, kind + ' moved ' + dd.toFixed(2) + 'm in 1 step (' + p.st + '>' + st + ') at ' + cur.x.toFixed(1) + ',' + cur.z.toFixed(1));
        let dr = cur.ry - p.ry; dr = Math.abs(Math.atan2(Math.sin(dr), Math.cos(dr)));
        if (dr > 1.0) add(R.yawSnap, kind + ':' + st, kind + ' turned ' + (dr * 57).toFixed(0) + 'deg in 1 step (' + st + ')');
        if (Math.abs(cur.y - p.y) > 0.6 && st !== 'leap' && p.st !== 'leap') add(R.yPop, kind + ':' + st, kind + ' y ' + p.y.toFixed(2) + '>' + cur.y.toFixed(2) + ' (' + st + ')');
        if (e.actions && e.cur === e.actions.idle && dd > 0.06 && !(e.kx || e.kz)) add(R.slide, kind + ':' + st, kind + ' sliding while idle anim ' + (dd / 0.05).toFixed(1) + 'm/s (' + st + ')');
        e._hist = e._hist || []; if (p.anim !== cur.anim) e._hist.push(t); if (p.st !== st) (e._sh = e._sh || []).push(t);
        e._hist = e._hist.filter(x => t - x < 1); if (e._hist.length > 6) { add(R.animThrash, kind + ':' + st, kind + ' switched animation ' + e._hist.length + 'x in 1s (' + st + ')'); e._hist = []; }
        e._sh = (e._sh || []).filter(x => t - x < 1); if (e._sh.length > 5) { add(R.stateThrash, kind, kind + ' changed state ' + e._sh.length + 'x in 1s: ' + st); e._sh = []; }
        if (!e.ally && !e.scr && (e.y || 0) < 0.3) for (const c of g.cols) { if (c.kind !== 'solid' || c.h < 0.8) continue; const r = (e.T.radius || 0.5) * 0.5; if (e.x > c.x0 + r && e.x < c.x1 - r && e.z > c.z0 + r && e.z < c.z1 - r) { add(R.inside, kind, kind + ' inside a solid at ' + e.x.toFixed(1) + ',' + e.z.toFixed(1)); break; } }
      }
      prev.set(e, cur);
    }
  }
  R.pJitter = flips; R.wave = g.dbg.wave; R.kills = g.kills; R.z = Math.round(P.z);
  return R;
}
