// Things to pick up.
import * as THREE from 'three';
import { sfx } from './sound.js';
import { live } from './state.js';
import { MAX_HP, rand, WEAPONS } from './core.js';
import { TPL } from './assets.js';
import { world, items, player, centered } from './world.js';
import { switchWeapon } from './guns.js';
import { showMessage } from './hud.js';

// ---------- ITEMS ----------
const ITEM_DEF = {
  health: { model: 'Health', scale: 0.7, color: 0x40ff60 },
  armor: { build: shieldVest, scale: 1, color: 0x3aa0ff, float: 0.55 },
  ammo: { model: 'Prop_Ammo', scale: 0.95, color: 0xffd040 },
  rocketammo: { model: 'Prop_Ammo_Small', scale: 1.5, color: 0xff6030 },
  shotgun: { model: 'Shotgun_870', scale: 1.1, color: 0xffd040, float: 0.8, gun: true },
  rockets: { model: 'RPG7', scale: 1.0, color: 0xff6030, float: 0.8, gun: true },
  nades: { model: 'Grenade', scale: 0.55, color: 0x9aff60, float: 0.35 },
};
// body shield pickup: a navy plate-carrier vest with a glowing blue shield badge on the chest
let VEST = null;
function shieldVest() {
  if (!VEST) {
    const g = new THREE.Group(),
      navy = new THREE.MeshStandardMaterial({ color: 0x1c2636, roughness: 0.85 }),
      strap = new THREE.MeshStandardMaterial({ color: 0x10151d, roughness: 0.9 });
    const badgeTex = (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const x = c.getContext('2d');
      x.fillStyle = '#4fb4ff';
      x.beginPath();
      x.moveTo(64, 10);
      x.lineTo(112, 28);
      x.quadraticCurveTo(108, 92, 64, 120);
      x.quadraticCurveTo(20, 92, 16, 28);
      x.closePath();
      x.fill();
      x.fillStyle = '#d8f0ff';
      x.font = '900 46px Arial';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText('+', 64, 62);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    })();
    const badge = new THREE.MeshStandardMaterial({
      map: badgeTex,
      emissiveMap: badgeTex,
      emissive: 0x3aa0ff,
      emissiveIntensity: 1.6,
      transparent: true,
      roughness: 0.4,
    });
    const front = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.1), navy);
    g.add(front);
    for (const sx of [-1, 1]) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.18), strap);
      st.position.set(sx * 0.14, 0.31, -0.03);
      g.add(st);
    }
    const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.06), strap);
    pouch.position.set(0, -0.16, 0.07);
    g.add(pouch);
    const b = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), badge);
    b.position.set(0, 0.07, 0.052);
    g.add(b);
    const b2 = b.clone();
    b2.rotation.y = Math.PI;
    b2.position.z = -0.052;
    g.add(b2);
    g.traverse(o => {
      if (o.isMesh) o.castShadow = true;
    });
    VEST = g;
  }
  return VEST.clone(true);
}
const PICKUP_RING = new THREE.RingGeometry(0.5, 0.54, 40).rotateX(-Math.PI / 2);
export function spawnItem(type, x, z, dropped) {
  const D = ITEM_DEF[type];
  const g = new THREE.Group();
  const m = D.build ? D.build() : TPL[D.model].scene.clone(true);
  if (!D.build) {
    const off = centered(D.model);
    m.position.copy(off);
  }
  m.traverse(o => {
    if (o.isMesh) o.castShadow = true;
  });
  const inner = new THREE.Group();
  inner.add(m);
  inner.scale.setScalar(D.scale);
  g.add(inner);
  const ring = new THREE.Mesh(PICKUP_RING, new THREE.MeshBasicMaterial({ color: D.color, transparent: true, opacity: 0.55, depthWrite: false }));
  ring.position.y = 0.02 - (D.float || 0.05);
  g.add(ring);
  g.position.set(x, D.float || 0.05, z);
  world.add(g);
  items.push({ type, x, z, obj: g, inner, baseY: D.float || 0.05, dropped, phase: rand(0, 6) });
}
export function updateItems(dt) {
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i];
    it.inner.rotation.y += dt * 1.5;
    if (ITEM_DEF[it.type].float) it.obj.position.y = it.baseY + Math.sin(live.elapsed * 2.5 + it.phase) * 0.1;
    if (Math.hypot(it.x - player.x, it.z - player.z) > 1.1) continue;
    let ok = true,
      msg = '';
    switch (it.type) {
      case 'health':
        if (player.hp >= MAX_HP) ok = false;
        else {
          player.hp = Math.min(MAX_HP, player.hp + 30);
          msg = 'Medkit (+30 health)';
        }
        break;
      case 'armor':
        if (player.armor >= 100) ok = false;
        else {
          player.armor = Math.min(100, player.armor + 50);
          msg = 'BODY SHIELD +50 (soaks up 75% of hits)';
        }
        break;
      case 'ammo':
        player.ammo[1] = Math.min(WEAPONS[1].max, player.ammo[1] + 24);
        player.ammo[2] = Math.min(WEAPONS[2].max, player.ammo[2] + 60);
        if (player.nades < 4 && Math.random() < 0.5) {
          player.nades++;
          msg = 'Ammo box + grenade';
        }
        if (player.has[3]) player.ammo[3] = Math.min(WEAPONS[3].max, player.ammo[3] + 8);
        msg = msg || 'Ammo box';
        break;
      case 'nades':
        if (player.nades >= 4) {
          ok = false;
          break;
        }
        player.nades = Math.min(4, player.nades + 2);
        msg = '+2 GRENADES (press G to throw)';
        break;
      case 'rocketammo':
        player.ammo[4] = Math.min(WEAPONS[4].max, player.ammo[4] + 6);
        msg = '+6 rockets';
        break;
      case 'shotgun':
        player.has[3] = true;
        player.ammo[3] += 18;
        player.mag[3] = 6;
        switchWeapon(3);
        msg = 'SHOTGUN! (press 3)';
        break;
      case 'rockets':
        player.has[4] = true;
        player.ammo[4] += 10;
        player.mag[4] = 1;
        switchWeapon(4);
        msg = 'ROCKET LAUNCHER! (press 4) — save it for SUBJECT ZERO';
        break;
    }
    if (!ok) continue;
    sfx.pickup();
    showMessage(msg, ITEM_DEF[it.type].gun ? 3.5 : 2);
    world.remove(it.obj);
    items.splice(i, 1);
    if (!it.dropped) live.itemsFound++;
    live.score += 25;
    live.pickupFlash = 0.25;
  }
}
