const http = require('node:http');
http.createServer((req, res) => { res.writeHead(200, {'Content-Type':'text/plain'}); res.end('qa-ok 21'); }).listen(Number(process.env.PORT)||3000, '0.0.0.0');
