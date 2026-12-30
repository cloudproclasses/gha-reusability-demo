const http = require('node:http');

const version = process.env.APP_VERSION || 'dev';

const server = http.createServer((req, res) => {
  const found = req.url === '/health';
  res.writeHead(found ? 200 : 404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(found ? { status: 'ok', version } : { error: 'not found' }));
});

// Start listening only when run directly, so tests can import the server
if (require.main === module) {
  server.listen(3000, () => console.log(`v${version} listening on 3000!!`));
  process.on('SIGTERM', () => server.close(() => process.exit(0)));
}

module.exports = server;
