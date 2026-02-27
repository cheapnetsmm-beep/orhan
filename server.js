const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 9000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.xml':      'application/xml',
  '.txt':      'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

// Cache duration in seconds per type
const CACHE_CONTROL = {
  '.html': 'no-cache',
  '.css':  'public, max-age=604800',   // 7 days
  '.js':   'public, max-age=604800',   // 7 days
  '.png':  'public, max-age=2592000',  // 30 days
  '.jpg':  'public, max-age=2592000',
  '.jpeg': 'public, max-age=2592000',
  '.webp': 'public, max-age=2592000',
  '.gif':  'public, max-age=2592000',
  '.svg':  'public, max-age=604800',
  '.woff2':'public, max-age=31536000', // 1 year
  '.woff': 'public, max-age=31536000',
  '.ico':  'public, max-age=2592000',
  '.xml':          'no-cache',
  '.txt':          'no-cache',
  '.webmanifest':  'public, max-age=86400',
  '.ico':          'public, max-age=2592000',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

const server = http.createServer((req, res) => {
  let urlPath = req.url.split('?')[0]; // strip query string
  if (urlPath === '/') urlPath = '/index.html';

  const filePath = path.join(__dirname, urlPath);
  const ext = path.extname(filePath).toLowerCase();

  // Block access outside project dir
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403); res.end('Forbidden'); return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // Serve 404 page or simple message
        const notFound = path.join(__dirname, '404.html');
        fs.readFile(notFound, (e, c) => {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(e ? '<h1>404 Not Found</h1>' : c);
        });
      } else {
        res.writeHead(500); res.end('Server Error');
      }
      return;
    }

    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheControl = CACHE_CONTROL[ext] || 'public, max-age=3600';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      ...SECURITY_HEADERS,
    });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`\n  TopFollow APK site running at http://localhost:${PORT}\n`);
});
