// Decompress the car GLBs (Draco + meshopt) so Godot can import them. Keeps names, materials and textures.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld } from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';
import { MeshoptDecoder } from 'meshoptimizer';
import fs from 'fs'; import path from 'path';
const src = process.argv[2], dst = process.argv[3];
fs.mkdirSync(dst, { recursive: true });
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'draco3d.decoder': await draco3d.createDecoderModule(), 'meshopt.decoder': MeshoptDecoder });
const out = {};
for (const f of fs.readdirSync(src).filter((f) => f.endsWith('.glb') && !f.endsWith('_lo.glb') && !f.startsWith('lm_'))) {
  const doc = await io.read(path.join(src, f));
  for (const e of doc.getRoot().listExtensionsUsed()) if (/draco|meshopt/i.test(e.extensionName)) e.dispose();
  await doc.transform(dedup(), prune());
  const root = doc.getRoot();
  const mats = root.listMaterials().map((m) => m.getName());
  const nodes = []; root.listNodes().forEach((n) => nodes.push(n.getName()));
  let tris = 0; root.listMeshes().forEach((m) => m.listPrimitives().forEach((p) => { const i = p.getIndices(); tris += (i ? i.getCount() : p.getAttribute('POSITION').getCount()) / 3; }));
  const tex = root.listTextures().map((t) => `${t.getMimeType()} ${t.getSize()?.join('x')}`);
  await io.write(path.join(dst, f), doc);
  out[f.replace('.glb', '')] = { tris: Math.round(tris), mats, nodes: nodes.filter((n) => /wheel/i.test(n)), nodeCount: nodes.length, tex: tex.length, size: fs.statSync(path.join(dst, f)).size };
  console.log(f, Math.round(tris), 'tris', tex.length, 'tex', (fs.statSync(path.join(dst, f)).size / 1e6).toFixed(1) + 'MB', 'paint:', mats.filter((m) => /BODY_PAINT/.test(m)).length);
}
fs.writeFileSync(path.join(dst, '_report.json'), JSON.stringify(out, null, 1));
