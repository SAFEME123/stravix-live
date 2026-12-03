'use strict';
// Stravix live home — plain, visible code. No encryption, no loader,
// no fetching from other repos, no external calls. This is the smallest
// thing that proves a repo of ours can deploy on Render. Later, the real
// bot code lives here in plain form and every push to main redeploys it.
const http = require('node:http');

const PORT = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', service: 'stravix-live' }));
    return;
  }
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end('Stravix live\n');
});

server.listen(PORT, () => {
  console.log(`[stravix-live] listening on ${PORT}`);
});
