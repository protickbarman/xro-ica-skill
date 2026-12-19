import test from 'node:test';
import assert from 'node:assert/strict';
import { runLiveSmokeCheck } from '../tools/live-smoke-check.js';

test('live smoke check returns a sanitized successful result for an allowlisted host', async () => {
  const result = await runLiveSmokeCheck({
    url: 'https://app.example.test/health?token=secret',
    hosts: ['app.example.test'],
    fetchImpl: async (_url, options) => {
      assert.equal(options.method, 'GET');
      return { ok: true, status: 200, statusText: 'OK', headers: new Headers({ 'content-type': 'application/json' }), body: { cancel: async () => {} } };
    }
  });
  assert.equal(result.status, 200);
  assert.equal(result.url, 'https://app.example.test/health');
  assert.equal(result.url.includes('secret'), false);
});

test('live smoke check refuses hosts that are not allowlisted', async () => {
  await assert.rejects(() => runLiveSmokeCheck({ url: 'https://not-allowed.example/', hosts: [] }), /not allowlisted/);
});

test('live smoke check refuses non-read-only methods', async () => {
  await assert.rejects(() => runLiveSmokeCheck({ url: 'https://app.example.test/', method: 'POST', hosts: ['app.example.test'] }), /GET and HEAD/);
});

test('live smoke check refuses URL-embedded credentials', async () => {
  await assert.rejects(() => runLiveSmokeCheck({ url: 'https://user:pass@app.example.test/', hosts: ['app.example.test'] }), /Credentials/);
});

test('live smoke check reaches a real local HTTP server', async () => {
  const { createServer } = await import('node:http');
  const server = createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end('{"ready":true}');
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    const result = await runLiveSmokeCheck({
      url: `http://127.0.0.1:${port}/health?private=value`,
      hosts: ['127.0.0.1']
    });
    assert.equal(result.ok, true);
    assert.equal(result.status, 200);
    assert.equal(result.url, `http://127.0.0.1:${port}/health`);
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});
