#!/usr/bin/env node
import { readJson, writeJsonStdout } from './lib.js';

function infer(value) {
  if (value === null) return { type: 'null' };
  if (Array.isArray(value)) {
    const samples = value.map(infer);
    const unique = new Map(samples.map(s => [JSON.stringify(s), s]));
    return { type: 'array', items: unique.size === 0 ? {} : unique.size === 1 ? [...unique.values()][0] : { anyOf: [...unique.values()] } };
  }
  if (typeof value === 'object') {
    const properties = Object.fromEntries(Object.entries(value).map(([k, v]) => [k, infer(v)]));
    return { type: 'object', properties, required: Object.keys(value), additionalProperties: true };
  }
  if (typeof value === 'number') return { type: Number.isInteger(value) ? 'integer' : 'number' };
  return { type: typeof value };
}
const file = process.argv[2];
if (!file) {
  console.error('Usage: node tools/schema-extractor.js <sample.json>');
  process.exitCode = 2;
} else {
  const sample = await readJson(file);
  await writeJsonStdout({ $schema: 'https://json-schema.org/draft/2020-12/schema', title: 'Inferred sample schema — review before use', ...infer(sample), 'x-inference-note': 'Inferred from one sample only; optional fields, unions and constraints may be missing.' });
}
