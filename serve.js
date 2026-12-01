const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 5500;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm'
};

const ROUTE_ALIASES = {
  '/work': '/archive.html',
  '/work.html': '/archive.html',
  '/archive': '/archive.html',
  '/nle': '/nle.html',
  '/craft': '/nle.html',
  '/craft.html': '/nle.html',
  '/roster': '/roster.html',
  '/about': '/about.html',
  '/about.html': '/about.html',
  '/commission': '/commission.html',
  '/contact': '/commission.html',
  '/contact.html': '/commission.html',
  '/shorts': '/archive.html',
  '/shorts.html': '/archive.html'
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];

  // API Endpoint: Save video frame screenshot directly to assets/
  if (req.method === 'POST' && reqPath === '/api/save-frame') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { filename, dataUrl } = JSON.parse(body);
        const base64Data = dataUrl.replace(/^data:image\/\w+;base64,/, "");
        const buffer = Buffer.from(base64Data, 'base64');
        const targetPath = path.join(__dirname, 'assets', filename);
        fs.writeFileSync(targetPath, buffer);
        console.log(`Saved frame from video to assets/${filename} (${buffer.length} bytes)`);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, size: buffer.length }));
      } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: e.message }));
      }
    });
    return;
  }
  
  // Strip trailing slashes (except root)
  while (reqPath.length > 1 && reqPath.endsWith('/')) {
    reqPath = reqPath.slice(0, -1);
  }
  if (reqPath === '' || reqPath === '/') reqPath = '/index.html';

  if (ROUTE_ALIASES[reqPath]) {
    reqPath = ROUTE_ALIASES[reqPath];
  }
  
  let filePath = path.join(__dirname, decodeURIComponent(reqPath));

  // If no extension and file doesn't exist, try appending .html
  if (!path.extname(filePath) && !fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath = filePath + '.html';
  }

  // If it's a directory, look for index.html inside
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    const indexPath = path.join(filePath, 'index.html');
    if (fs.existsSync(indexPath)) filePath = indexPath;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found: ' + req.url);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Support Video Range Requests (for smooth seeking and streaming in HTML5 video)
    if (ext === '.mp4' || ext === '.webm') {
      const range = req.headers.range;
      if (range) {
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : stats.size - 1;
        const chunksize = (end - start) + 1;
        const file = fs.createReadStream(filePath, { start, end });
        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${stats.size}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': chunksize,
          'Content-Type': contentType,
        });
        file.pipe(res);
        return;
      }
    }

    // Default response with no-cache headers for instant updates
    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Portfolio live preview server running at http://localhost:${PORT}`);
});
