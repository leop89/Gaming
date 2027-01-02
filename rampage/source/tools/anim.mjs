import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const d = await io.read('packed3/Chimp.glb');
for (const a of d.getRoot().listAnimations()) {
  for (const c of a.listChannels()) {
    const n = c.getTargetNode().getName();
    if (!/pelvis|rootJoint|Chimp_Rig|torso|root/i.test(n) || c.getTargetPath() !== 'translation') continue;
    const s = c.getSampler(), o = s.getOutput(); const arr = []; for (let i = 0; i < o.getCount(); i++) arr.push(o.getElement(i, []));
    const mn = [0, 1, 2].map(k => Math.min(...arr.map(v => v[k]))), mx = [0, 1, 2].map(k => Math.max(...arr.map(v => v[k])));
    console.log(a.getName(), n, 'min', mn.map(v => v.toFixed(3)).join(','), 'max', mx.map(v => v.toFixed(3)).join(','), 'first', arr[0].map(v => v.toFixed(3)).join(','), 'last', arr[arr.length - 1].map(v => v.toFixed(3)).join(','));
  }
}
