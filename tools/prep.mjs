// Makes car-hi.glb and car-lo.glb from the Khronos CarConcept model. Run in the repo folder:
//   npm i --no-save @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer
//   node tools/prep.mjs path/to/CarConcept.gltf
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { simplifyPrimitive, weldPrimitive, prune, quantize, dedup } from '@gltf-transform/functions'; import { MeshoptSimplifier } from 'meshoptimizer';
await MeshoptSimplifier.ready; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
for (const lod of ['hi', 'lo']) {
  const doc = await io.read(process.argv[2]), root = doc.getRoot();
  for (const e of root.listExtensionsUsed()) e.dispose();
  for (const m of root.listMaterials()) { m.setBaseColorTexture(null).setNormalTexture(null).setOcclusionTexture(null).setEmissiveTexture(null).setMetallicRoughnessTexture(null); }
  root.getAsset().copyright = 'Car: Eric Chadwick / Unity Fan, CC BY 4.0, modified. Logos removed.';
  let tot = 0;
  for (const n of root.listNodes()) { const me = n.getMesh(); if (!me) continue; const nm = n.getName();
    if (/License|Emblem|Pedal|Engine|Floormats|^Axles/.test(nm) || (lod === 'lo' && /Interior(?!Hood)|BodyUnderside|WipersBase|BrakePad/.test(nm) && !/InteriorFloor$/.test(nm))) { n.setMesh(null); continue; }
    for (const p of me.listPrimitives()) { p.setAttribute('TANGENT', null); const mt = p.getMaterial()?.getName() ?? ''; if (!/Tire/.test(mt)) p.setAttribute('TEXCOORD_0', null);
      weldPrimitive(p); const body = /Paint/.test(mt), ratio = /Wipers$/.test(nm) ? .05 : /BrakePad/.test(nm) ? .2 : lod === 'hi' ? (/Rim/.test(nm) ? .7 : body ? 1 : .8) : (/Rim/.test(nm) ? .2 : body ? .42 : .35);
      if (ratio < 1) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio, error: lod === 'hi' ? .002 : .01 }); tot += p.getIndices().getCount() / 3; } }
  await doc.transform(prune({ keepLeaves: true, keepAttributes: true }), dedup(), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
  await io.write(`car-${lod}.glb`, doc); console.log(lod, Math.round(tot));
}
