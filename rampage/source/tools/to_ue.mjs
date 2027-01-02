// Make glbs Unreal's glTF importer reads: PNG/JPEG textures (no WebP), no meshopt/quantization
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer'; import sharp from 'sharp'; import { dequantize } from '@gltf-transform/functions';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [src, dst] = process.argv.slice(2);
const doc = await io.read(src);
await doc.transform(dequantize());   // unpack int16 positions/normals back to floats before dropping KHR_mesh_quantization
for (const t of doc.getRoot().listTextures()) {
  if (t.getMimeType() === 'image/webp') { const png = await sharp(Buffer.from(t.getImage())).png().toBuffer(); t.setImage(new Uint8Array(png)).setMimeType('image/png'); if (t.getURI()) t.setURI(t.getURI().replace(/\.webp$/, '.png')); }
}
for (const e of doc.getRoot().listExtensionsUsed()) if (['EXT_texture_webp', 'EXT_meshopt_compression', 'KHR_mesh_quantization'].includes(e.extensionName)) e.dispose();
await io.write(dst, doc); console.log(dst, 'ok');
