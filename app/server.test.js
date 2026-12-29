const test = require('node:test');
const assert = require('node:assert');
const server = require('./server');

test('GET /health returns ok', async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  const res = await fetch(`http://localhost:${server.address().port}/health`);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, 'ok');
  server.close();
});
