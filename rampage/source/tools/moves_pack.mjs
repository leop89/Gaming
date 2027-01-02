// Puts motion-captured moves (tools/moves_dump.py) on the citizens' skeleton: moves_pack.mjs CLIPS.glb MOVES_DIR OUT.glb
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer';
import * as THREE from 'three'; import { readFileSync } from 'fs';
const [clips, dir, out] = process.argv.slice(2), io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(clips), R = doc.getRoot(), buf = R.listBuffers()[0] || doc.createBuffer(), short = n => n.getName().replace('mixamorig:', '');
const by = new Map(R.listNodes().map(n => [short(n), n])), load = f => JSON.parse(readFileSync(`${dir}/${f}.json`)), Q = a => new THREE.Quaternion(...a);
// each sex has its own reference person: their rest pose in the library, and the same pose on the game's skeleton
const ref = {};
for (const [s, who] of [['f', 'Female_Adult_01'], ['m', 'Male_Adult_03']]) {
  const g = await io.read(`packed3/people/${who}.glb`), sk = g.getRoot().listSkins()[0], m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), bind = {}, par = {}, el = [];
  sk.listJoints().forEach((j, i) => { m.fromArray(sk.getInverseBindMatrices().getElement(i, el)).invert().decompose(p, q, sc); bind[short(j)] = { q: q.clone(), y: p.y }; for (const c of j.listChildren()) par[short(c)] = short(j); });
  ref[s] = { bind, par, lib: load('bind_' + who), order: sk.listJoints().map(short) };
}
// name in the game, source, first and last second (0 = all), frames to skip between keys
const LIST = [
  ['F_Look', 'f_idle_look_around_01'], ['M_Look', 'm_idle_look_around_01'], ['F_Wait', 'f_idle_waiting_01', 4, 13], ['M_Wait', 'm_idle_waiting_01', 4, 13], ['F_Text', 'f_cell_phone_textmessage', 4, 13], ['M_Call', 'm_cell_phone_talk_01', 6, 16],
  ['F_Talk', 'f_gestic_talk_neutral_01', 2, 12], ['M_Talk', 'm_gestic_talk_relaxed_01', 2, 12], ['F_Walk1', 'f_walk_neutral_01'], ['F_Walk2', 'f_walk_cool_01'], ['F_Walk3', 'f_walk_fast_01'], ['M_Walk1', 'm_walk_neutral_01'], ['M_Walk2', 'm_walk_cool_01'], ['M_Walk3', 'm_walk_fast_01'],
  ['F_Run1', 'f_run_fast_01'], ['M_Run1', 'm_run_fast_01'], ['F_Fear', 'f_idle_nervous_03'], ['M_Fear', 'm_idle_nervous_01', 3, 11], ['F_Cower', 'f_crouch_idle', 0, 8], ['M_Cower', 'm_crouch_idle'] ];
const speeds = {}; for (const a of R.listAnimations()) if (!['F_Hit', 'F_Death'].includes(a.getName())) a.dispose();
for (const [name, file, t0 = 0, t1 = 0] of LIST) {
  const D = load(file), S = ref[file[0]], N = D.hips.length, a = Math.round(t0 * 30), b = t1 ? Math.min(N - 1, Math.round(t1 * 30)) : N - 1, moving = /Walk|Run/.test(name), step = moving ? 1 : 3, stand = file[0] === 'f' ? 0.9194 : 0.8952;
  const bones = S.order.filter(k => D.rot[k] && by.has(k)), W = {}, locals = {}; const fr = []; for (let f = a; f <= b; f += step) fr.push(f);
  for (const k of bones) W[k] = fr.map(f => Q(D.rot[k][f]).multiply(Q(S.lib[k]).invert()).multiply(S.bind[k].q));
  const up = k => { let p = S.par[k]; while (p && !W[p]) p = S.par[p]; return p; };
  for (const k of bones) { const p = up(k); locals[k] = W[k].map((q, i) => p ? W[p][i].clone().invert().multiply(q) : q.clone()); }
  const dur = (fr.at(-1) - a) / 30, drift = (D.hips[b][2] - D.hips[a][2]) / dur, kk = S.bind.Hips.y / stand; if (moving) speeds[name] = +(drift).toFixed(2);
  const hips = fr.map(f => { const t = (f - a) / 30, h = D.hips[f]; return [(h[0] - (moving ? 0 : 0)) * kk, h[1] * kk, (h[2] - drift * t - D.hips[a][2]) * kk]; });
  const n = fr.length, blend = moving ? 0 : Math.round(0.6 * 30 / step);      // ease the end back into the beginning so nobody twitches when it loops
  for (let i = 0; i < blend; i++) { const w = (i + 1) / blend, j = n - blend + i; for (const k of bones) locals[k][j].slerp(locals[k][0], w * w * (3 - 2 * w)); for (let c = 0; c < 3; c++) hips[j][c] += (hips[0][c] - hips[j][c]) * w; }
  if (moving) for (const k of bones) locals[k][n - 1].copy(locals[k][0]);
  const an = doc.createAnimation(name), times = doc.createAccessor().setType('SCALAR').setArray(new Float32Array(fr.map(f => (f - a) / 30))).setBuffer(buf);
  const track = (node, path, type, arr) => { const s = doc.createAnimationSampler().setInput(times).setOutput(doc.createAccessor().setType(type).setArray(new Float32Array(arr)).setBuffer(buf)).setInterpolation('LINEAR'); an.addSampler(s).addChannel(doc.createAnimationChannel().setTargetNode(by.get(node)).setTargetPath(path).setSampler(s)); };
  for (const k of bones) { if (moving && /Hand(Thumb|Index|Middle|Ring|Pinky)[23]/.test(k)) { /* fingers still follow: keep one key */ } for (let i = 1; i < n; i++) if (locals[k][i].dot(locals[k][i - 1]) < 0) { const q = locals[k][i]; q.set(-q.x, -q.y, -q.z, -q.w); } track(k, 'rotation', 'VEC4', locals[k].flatMap(q => q.toArray())); }
  track('Hips', 'translation', 'VEC3', hips.flat());
}
console.log('metres per second', JSON.stringify(speeds)); await io.write(out, doc); console.log(R.listAnimations().map(a => a.getName()).join(' '));
