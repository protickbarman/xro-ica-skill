#!/usr/bin/env node
import { readJson, writeJsonStdout } from './lib.js';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node tools/dependency-analyzer.js <module-manifest.json>');
  process.exitCode = 2;
} else {
  const manifest = await readJson(file);
  if (!Array.isArray(manifest.modules)) throw new Error('Manifest must contain modules[]');
  const ids = new Set(manifest.modules.map(m => String(m.id)));
  const incoming = new Map([...ids].map(id => [id, []]));
  const unknown = [];
  const edges = [];
  for (const mod of manifest.modules) {
    for (const dep of mod.dependencies || []) {
      edges.push({ from: String(mod.id), to: String(dep) });
      if (incoming.has(String(dep))) incoming.get(String(dep)).push(String(mod.id));
      else unknown.push({ from: String(mod.id), dependency: String(dep) });
    }
  }
  const indegree = new Map([...ids].map(id => [id, (manifest.modules.find(m => String(m.id) === id)?.dependencies || []).filter(d => ids.has(String(d))).length]));
  const queue = [...ids].filter(id => indegree.get(id) === 0);
  const order = [];
  while (queue.length) {
    const id = queue.shift(); order.push(id);
    for (const edge of edges.filter(e => e.to === id && ids.has(e.from))) {
      indegree.set(edge.from, indegree.get(edge.from) - 1);
      if (indegree.get(edge.from) === 0) queue.push(edge.from);
    }
  }
  const cyclic = [...ids].filter(id => !order.includes(id));
  await writeJsonStdout({ module_count: ids.size, edge_count: edges.length, edges, dependents: Object.fromEntries(incoming), unknown_dependencies: unknown, topological_order: cyclic.length ? null : order, possible_cycle_members: cyclic });
}
