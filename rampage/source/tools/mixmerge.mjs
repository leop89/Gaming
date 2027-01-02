// copy Mixamo clips (same skeleton naming) onto a Mixamo character; hips translation scaled to the character's height
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const [charPath, outPath, ...clips] = process.argv.slice(2);   // clips as Name=path
const dst = await io.read(charPath), root = dst.getRoot(), buf = root.listBuffers()[0];
for (const a of root.listAnimations()) a.dispose();
const byName = new Map(root.listNodes().map(n => [n.getName(), n]));
const dHips = byName.get('mixamorig:Hips');
for (const spec of clips) {
  const [name, path] = spec.split('=');
  const src = await io.read(path), sr = src.getRoot();
  const sHips = sr.listNodes().find(n => n.getName() === 'mixamorig:Hips');
  const ratio = dHips.getTranslation()[1] / sHips.getTranslation()[1];
  const A = dst.createAnimation(name); let n = 0;
  for (const sa of sr.listAnimations()) for (const ch of sa.listChannels()) {
    const tn = byName.get(ch.getTargetNode().getName()); if (!tn) continue;
    const path2 = ch.getTargetPath(); if (path2 === 'scale') continue;
    if (path2 === 'translation' && tn !== dHips) continue;          // bone lengths stay the character's own
    const s = ch.getSampler();
    const out = Float32Array.from(s.getOutput().getArray());
    if (path2 === 'translation') for (let i = 0; i < out.length; i++) out[i] *= ratio;
    const smp = dst.createAnimationSampler().setInterpolation(s.getInterpolation())
      .setInput(dst.createAccessor().setArray(Float32Array.from(s.getInput().getArray())).setType('SCALAR').setBuffer(buf))
      .setOutput(dst.createAccessor().setArray(out).setType(s.getOutput().getType()).setBuffer(buf));
    A.addSampler(smp).addChannel(dst.createAnimationChannel().setTargetNode(tn).setTargetPath(path2).setSampler(smp)); n++;
  }
  console.log(name, 'channels', n, 'hip ratio', ratio.toFixed(3));
}
await io.write(outPath, dst);
