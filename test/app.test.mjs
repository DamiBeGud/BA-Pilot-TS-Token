import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import { createApp } from '../dist/app.js';

test('public probes and token-protected compiled route', async () => {
  const token = 'synthetic-test-credential';
  assert.throws(() => createApp(''), /API_TOKEN/);
  const server = createApp(token).listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const base = `http://127.0.0.1:${server.address().port}`;
    for (const [path, status] of [['live', 'ok'], ['ready', 'ready']]) {
      const result = await fetch(`${base}/health/${path}`);
      assert.equal(result.status, 200);
      assert.deepEqual(await result.json(), { status });
    }
    for (const headers of [{}, { authorization: 'Bearer incorrect' }]) {
      const result = await fetch(`${base}/badge/a-b`, { headers });
      assert.equal(result.status, 401);
      assert.deepEqual(await result.json(), { error: 'unauthorized' });
    }
    const headers = { authorization: `Bearer ${token}` };
    const result = await fetch(`${base}/badge/a-b`, { headers });
    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), { label: 'A-B', length: 3 });
    assert.equal((await fetch(`${base}/badge/42`, { headers })).status, 400);
  } finally {
    server.closeAllConnections();
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});
