// Decompress the car GLBs (Draco + meshopt) so Godot can import them, and thin out the very heavy ones
// so a phone can draw a full grid of them. Keeps names, materials and textures.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, simplify, joinPrimitives } from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';
import { MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import fs from 'fs'; import path from 'path';
const src = process.argv[2], dst = process.argv[3];
fs.mkdirSync(dst, { recursive: true });
await MeshoptDecoder.ready; await MeshoptSimplifier.ready;
const MAX_TRIS = 85000;
const count = (root) => { let t = 0; root.listMeshes().forEach((m) => m.listPrimitives().forEach((p) => { const i = p.getIndices(); t += (i ? i.getCount() : p.getAttribute('POSITION').getCount()) / 3; })); return t; };
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'draco3d.decoder': await draco3d.createDecoderModule(), 'meshopt.decoder': MeshoptDecoder });
const out = {};
for (const f of fs.readdirSync(src).filter((f) => f.endsWith('.glb') && !f.endsWith('_lo.glb') && !f.startsWith('lm_'))) {
  const doc = await io.read(path.join(src, f));
  for (const e of doc.getRoot().listExtensionsUsed()) if (/draco|meshopt/i.test(e.extensionName)) e.dispose();
  await doc.transform(dedup(), prune());
  // one drawn piece per material in each mesh (fewer draw calls; Godot also refuses meshes with over 256 pieces)
  let joined = 0;
  for (const mesh of doc.getRoot().listMeshes()) {
    const groups = new Map();
    for (const p of mesh.listPrimitives()) {
      if (p.listTargets().length) continue;
      const key = [p.getMaterial() ? doc.getRoot().listMaterials().indexOf(p.getMaterial()) : -1, p.getMode(), p.getIndices() ? 1 : 0, p.listSemantics().sort().join(',')].join('|');
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(p);
    }
    for (const prims of groups.values()) {
      if (prims.length < 2) continue;
      try {
        const j = joinPrimitives(prims);
        for (const p of prims) { mesh.removePrimitive(p); }
        mesh.addPrimitive(j);
        joined += prims.length - 1;
      } catch (e) { console.log('  join skipped:', e.message); }
    }
  }
  if (joined) { console.log('  joined', joined, 'pieces'); await doc.transform(prune()); }
  const before = count(doc.getRoot());
  if (before > MAX_TRIS) {
    await doc.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: MAX_TRIS / before, error: 0.0012 }), prune());
    const mid = count(doc.getRoot());
    if (mid > MAX_TRIS * 1.5) await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio: (MAX_TRIS * 1.3) / mid, error: 0.004 }), prune());
  }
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
