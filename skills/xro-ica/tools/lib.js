import fs from 'node:fs/promises';
import path from 'node:path';

export async function readJson(file) {
  return JSON.parse(await fs.readFile(file, 'utf8'));
}
export async function writeJsonStdout(value) {
  process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}
export async function walkFiles(root) {
  const out = [];
  async function visit(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await visit(full);
      else if (entry.isFile()) out.push(full);
    }
  }
  await visit(root);
  return out;
}
export function isSensitiveKey(key = '') {
  return /(authorization|cookie|set-cookie|token|secret|password|passwd|sessionid|csrftoken|credential|api[_-]?key)/i.test(String(key));
}
export function redact(value, key = '') {
  if (isSensitiveKey(key)) return '[REDACTED]';
  if (Array.isArray(value)) return value.map(v => redact(v));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, redact(v, k)]));
  }
  if (typeof value === 'string' && /^(Bearer\s+|Basic\s+)/i.test(value)) return '[REDACTED]';
  return value;
}
