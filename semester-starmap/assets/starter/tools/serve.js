#!/usr/bin/env node
/* Serves the built page on http://localhost:4173 so it can be looked at in a browser pane.
   Usage: node tools/serve.js [port]
   The built file has no <html> wrapper of its own (it is published as an artifact body), so one is added here. */
const fs = require('fs'), path = require('path');
const file = path.join(__dirname, '..', 'semester-starmap.html'), port = Number(process.argv[2]) || 4173;
require('http').createServer((q, s) => {
  s.setHeader('content-type', 'text/html;charset=utf-8');
  s.end('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><style>body{margin:0}</style>' + fs.readFileSync(file, 'utf8'));
}).listen(port, () => console.log(`Serving ${file} on http://localhost:${port}`));
