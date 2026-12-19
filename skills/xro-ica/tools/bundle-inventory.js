#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { walkFiles, writeJsonStdout } from './lib.js';

const root = process.argv[2];
if (!root) {
  console.error('Usage: node tools/bundle-inventory.js <directory>');
  process.exitCode = 2;
} else {
  const files = await walkFiles(root);
  const records = [];
  const extensions = {};
  for (const file of files) {
    const data = await fs.readFile(file);
    const ext = path.extname(file).toLowerCase() || '[no-extension]';
    extensions[ext] = (extensions[ext] || 0) + 1;
    records.push({ path: path.relative(root, file), bytes: data.length, sha256: createHash('sha256').update(data).digest('hex'), extension: ext });
  }
  await writeJsonStdout({ root: path.resolve(root), file_count: records.length, total_bytes: records.reduce((n, f) => n + f.bytes, 0), extensions, files: records });
}
