#!/usr/bin/env node
import { performance } from 'node:perf_hooks';

function parseArgs(argv) {
  const out = { url: null, method: 'GET', timeout: 10000 };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--url') out.url = argv[++i];
    else if (arg === '--method') out.method = String(argv[++i] || '').toUpperCase();
    else if (arg === '--timeout') out.timeout = Number(argv[++i]);
    else if (arg === '--help' || arg === '-h') out.help = true;
    else throw new Error(`Unknown argument: ${arg}`);
  }
  return out;
}

function allowedHosts() {
  return (process.env.XRO_ICA_ALLOWED_HOSTS || '')
    .split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
}

export async function runLiveSmokeCheck({ url, method = 'GET', timeout = 10000, hosts = allowedHosts(), fetchImpl = fetch }) {
  if (!url) throw new Error('Missing --url');
  const parsed = new URL(url);
  if (!['https:', 'http:'].includes(parsed.protocol)) throw new Error('Only HTTP(S) URLs are supported');
  if (parsed.username || parsed.password) throw new Error('Credentials must not be embedded in URLs');
  if (!['GET', 'HEAD'].includes(method)) throw new Error('Live smoke check supports GET and HEAD only');
  if (!Number.isFinite(timeout) || timeout < 500 || timeout > 60000) throw new Error('Timeout must be between 500 and 60000 ms');
  if (!hosts.includes(parsed.hostname.toLowerCase())) throw new Error(`Host is not allowlisted. Add ${parsed.hostname} to XRO_ICA_ALLOWED_HOSTS after confirming authorization.`);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  const started = performance.now();
  try {
    const response = await fetchImpl(parsed, { method, redirect: 'manual', signal: controller.signal });
    const elapsedMs = Math.round(performance.now() - started);
    const contentType = response.headers.get('content-type');
    const result = {
      ok: response.ok,
      status: response.status,
      statusText: response.statusText,
      method,
      url: `${parsed.origin}${parsed.pathname}`, // query strings are intentionally omitted
      elapsedMs,
      contentType,
      redirected: response.status >= 300 && response.status < 400,
      locationPresent: Boolean(response.headers.get('location')),
      checkedAt: new Date().toISOString()
    };
    if (method !== 'HEAD') await response.body?.cancel();
    return result;
  } finally {
    clearTimeout(timer);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    const args = parseArgs(process.argv.slice(2));
    if (args.help) {
      console.log('Usage: XRO_ICA_ALLOWED_HOSTS=localhost,example.com node tools/live-smoke-check.js --url https://example.com/health [--method GET|HEAD] [--timeout 10000]');
      process.exit(0);
    }
    const result = await runLiveSmokeCheck(args);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) process.exitCode = 1;
  } catch (error) {
    console.error(`Live check failed: ${error.message}`);
    process.exitCode = 1;
  }
}
