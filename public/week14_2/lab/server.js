// Lab: simple HTTP server.  Run: npm install && npm start
try { require('dotenv').config(); } catch { /* dotenv optional: falls back to 3000 */ }
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const send = (res, status, type, body) => {
  res.writeHead(status, { 'Content-Type': type });   // status set ONCE per branch
  res.end(body);
};

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/') return send(res, 200, 'text/plain', 'Welcome to Node.js!');
  if (req.method === 'GET' && req.url === '/time') return send(res, 200, 'application/json', JSON.stringify({ time: new Date().toISOString() }));
  if (req.method === 'GET' && req.url === '/data') {
    try { return send(res, 200, 'application/json', await fs.promises.readFile(path.join(__dirname, 'data.json'), 'utf8')); }
    catch { return send(res, 500, 'text/plain', 'Could not read data.json'); }
  }
  return send(res, 404, 'text/plain', 'Not Found');
});

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
