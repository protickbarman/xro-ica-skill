import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { auditProject } from '../tools/project-audit.js';

test('project audit summarizes package scripts and flags sensitive paths without reading them', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'xro-audit-'));
  try {
    await fs.writeFile(path.join(root, 'package.json'), JSON.stringify({ name: 'demo', scripts: { start: 'node index.js', test: 'node --test' }, dependencies: { express: '^5.0.0' } }));
    await fs.writeFile(path.join(root, 'index.js'), 'process.stdout.write("ok")');
    await fs.writeFile(path.join(root, 'cookies.json'), '{"sessionid":"DO_NOT_READ"}');
    await fs.mkdir(path.join(root, 'tests'));
    await fs.writeFile(path.join(root, 'tests', 'app.test.js'), 'test');
    const result = await auditProject(root);
    assert.equal(result.package.name, 'demo');
    assert.equal(result.package.scripts.start, 'node index.js');
    assert.equal(result.test_file_count, 1);
    assert.ok(result.sensitive_paths.some(p => p.endsWith('cookies.json')));
    assert.equal(JSON.stringify(result).includes('DO_NOT_READ'), false);
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});

test('project audit works when package.json is absent', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'xro-audit-empty-'));
  try {
    const result = await auditProject(root);
    assert.equal(result.package, null);
    assert.equal(result.file_count, 0);
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});
