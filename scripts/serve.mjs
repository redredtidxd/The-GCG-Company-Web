import http from 'node:http';
import path from 'node:path';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..', 'dist');
const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PREVIEW_PORT || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

const notFoundPage = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found — The GCG Company</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/assets/styles.css"></head>
<body class="page"><main id="main" class="wrap" style="min-height:70vh;display:flex;flex-direction:column;justify-content:center;gap:20px;padding-block:80px">
<p class="eyebrow"><span class="eyebrow-mark" aria-hidden="true"></span>The GCG Company</p>
<h1 class="page-title" style="max-width:12ch">Page not found.</h1>
<p class="body-text">The page you requested does not exist. <a class="text-link" href="/">Return to the home page</a></p>
</main></body></html>`;

async function fileInfo(filePath) {
  try {
    return await stat(filePath);
  } catch {
    return null;
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bad request');
      return;
    }

    if (pathname.includes('\0')) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bad request');
      return;
    }

    const filePath = path.resolve(root, `.${pathname}`);
    if (filePath !== root && !filePath.startsWith(root + path.sep)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    let info = await fileInfo(filePath);

    if (info && info.isDirectory()) {
      if (!url.pathname.endsWith('/')) {
        res.writeHead(301, { Location: `${url.pathname}/${url.search}` });
        res.end();
        return;
      }
      const indexPath = path.join(filePath, 'index.html');
      info = await fileInfo(indexPath);
      if (info) {
        return sendFile(res, indexPath, info);
      }
    } else if (info) {
      return sendFile(res, filePath, info);
    }

    // Clean URL without trailing slash: /about -> /about/
    if (!pathname.endsWith('/') && !path.extname(pathname)) {
      const dirPath = path.join(filePath, 'index.html');
      const dirInfo = await fileInfo(dirPath);
      if (dirInfo) {
        res.writeHead(301, { Location: `${url.pathname}/${url.search}` });
        res.end();
        return;
      }
    }

    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(notFoundPage);
  } catch (error) {
    console.error(error);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal server error');
  }
});

function sendFile(res, filePath, info) {
  const ext = path.extname(filePath).toLowerCase();
  const headers = {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Content-Length': info.size,
    'Cache-Control': 'no-store'
  };
  res.writeHead(200, headers);
  if (res.req && res.req.method === 'HEAD') {
    res.end();
    return;
  }
  readFile(filePath)
    .then((data) => res.end(data))
    .catch((error) => {
      console.error(error);
      res.destroy();
    });
}

server.listen(port, host, () => {
  console.log(`The GCG Company preview: http://${host}:${port}/`);
});
