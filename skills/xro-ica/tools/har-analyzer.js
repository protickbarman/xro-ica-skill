#!/usr/bin/env node
import { readJson, redact, writeJsonStdout } from './lib.js';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node tools/har-analyzer.js <capture.har>');
  process.exitCode = 2;
} else {
  const har = await readJson(file);
  const entries = har?.log?.entries;
  if (!Array.isArray(entries)) throw new Error('Invalid HAR: log.entries array not found');
  const requests = entries.map((entry, index) => {
    const req = entry.request || {};
    const res = entry.response || {};
    const query = Object.fromEntries((req.queryString || []).map(p => [p.name, redact(p.value, p.name)]));
    const headers = Object.fromEntries((req.headers || []).map(h => [h.name, redact(h.value, h.name)]));
    let postData = req.postData?.text;
    if (postData) {
      try { postData = redact(JSON.parse(postData)); }
      catch { postData = '[BODY OMITTED: non-JSON payload; inspect sanitized fixture separately]'; }
    }
    return {
      index,
      startedDateTime: entry.startedDateTime || null,
      duration_ms: Number.isFinite(entry.time) ? entry.time : null,
      method: req.method || null,
      url: req.url ? redactUrl(req.url) : null,
      query,
      request_headers: headers,
      request_body: postData ?? null,
      status: res.status ?? null,
      response_mime_type: res.content?.mimeType || null,
      response_bytes: res.content?.size ?? null
    };
  });
  await writeJsonStdout({ source: file, entry_count: requests.length, requests, note: 'Sensitive values are redacted. Non-JSON request bodies are omitted.' });
}
function redactUrl(raw) {
  try {
    const u = new URL(raw);
    for (const key of [...u.searchParams.keys()]) {
      if (/(token|secret|password|key|session|auth|cookie)/i.test(key)) u.searchParams.set(key, '[REDACTED]');
    }
    return u.toString();
  } catch { return '[INVALID URL]'; }
}
