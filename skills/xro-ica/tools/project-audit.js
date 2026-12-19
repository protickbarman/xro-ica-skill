#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SKIP_DIRS = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'coverage']);
const SENSITIVE_NAME = /(^|\/)(\.env(?:\..*)?|[^/]*(?:cookie|credential|secret|token|session)[^/]*)$/i;
const ENTRY_HINTS = ['index.js', 'server.js', 'app.js', 'main.js', 'src/index.js', 'src/server.js', 'src/app.js'];

async function walk(root, rel = '') {
  const dir = path.join(root, rel);
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const next = path.posix.join(rel.split(path.sep).join('/'), entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) files.push(...await walk(root, next));
    } else if (entry.isFile()) files.push(next);
  }
  return files;
}

export async function auditProject(rootPath) {
  const root = path.resolve(rootPath);
  const stat = await fs.stat(root);
  if (!stat.isDirectory()) throw new Error(`Project path is not a directory: ${root}`);
  const files = await walk(root);
  const packagePath = path.join(root, 'package.json');
  let pkg = null;
  try { pkg = JSON.parse(await fs.readFile(packagePath, 'utf8')); }
  catch (error) {
    if (error.code !== 'ENOENT') throw new Error(`Invalid package.json: ${error.message}`);
  }
  const tests = files.filter(f => /(^|\/)(__tests__|tests?)(\/|$)|\.(test|spec)\.[cm]?[jt]sx?$/i.test(f));
  const sensitive = files.filter(f => SENSITIVE_NAME.test(f));
  const entryPoints = ENTRY_HINTS.filter(f => files.includes(f));
  const manifest = pkg ? {
    name: pkg.name ?? null,
    version: pkg.version ?? null,
    type: pkg.type ?? null,
    package_manager: pkg.packageManager ?? null,
    engines: pkg.engines ?? {},
    scripts: pkg.scripts ?? {},
    dependencies: Object.keys(pkg.dependencies ?? {}).sort(),
    dev_dependencies: Object.keys(pkg.devDependencies ?? {}).sort()
  } : null;
  return {
    root,
    file_count: files.length,
    extension_counts: files.reduce((acc, file) => {
      const ext = path.extname(file).toLowerCase() || '[no extension]';
      acc[ext] = (acc[ext] ?? 0) + 1;
      return acc;
    }, {}),
    package: manifest,
    entry_point_hints: entryPoints,
    test_file_count: new Set(tests).size,
    test_files: [...new Set(tests)].sort(),
    sensitive_paths: sensitive.sort(),
    sensitive_values_read: false,
    warnings: [
      ...(sensitive.length ? ['Sensitive-looking paths were detected; contents were not read or included.'] : []),
      ...(!pkg ? ['No package.json found at project root.'] : []),
      ...(!tests.length ? ['No test files were detected.'] : [])
    ]
  };
}

async function main() {
  const target = process.argv[2];
  if (!target) {
    process.stderr.write('Usage: node tools/project-audit.js <project-directory>\n');
    process.exitCode = 2;
    return;
  }
  const result = await auditProject(target);
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch(error => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}
