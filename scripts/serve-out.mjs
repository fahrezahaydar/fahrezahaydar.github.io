#!/usr/bin/env node
/**
 * Minimal static server for the exported `out/` directory (used by Playwright
 * and local smoke checks). Mirrors GitHub Pages behaviour: directory indexes,
 * trailing-slash paths, and `404.html` for unknown routes.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'out');
const port = Number(process.env.PORT ?? 4173);

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
};

async function fileInfo(filePath) {
  try {
    return await stat(filePath);
  } catch {
    return null;
  }
}

const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
    let filePath = path.join(root, pathname);
    const relative = path.relative(root, filePath);
    if (relative.startsWith('..') || path.isAbsolute(relative)) {
      res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Bad request');
      return;
    }

    let info = await fileInfo(filePath);
    if (info?.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
      info = await fileInfo(filePath);
    }
    if (!info && !path.extname(filePath)) {
      const indexPath = path.join(filePath, 'index.html');
      const indexInfo = await fileInfo(indexPath);
      if (indexInfo?.isFile()) {
        filePath = indexPath;
        info = indexInfo;
      }
    }

    if (!info?.isFile()) {
      const notFound = await readFile(path.join(root, '404.html')).catch(() => 'Not found');
      res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
      res.end(notFound);
      return;
    }

    const body = await readFile(filePath);
    res.writeHead(200, {
      'content-type': CONTENT_TYPES[path.extname(filePath)] ?? 'application/octet-stream',
    });
    res.end(body);
  } catch (error) {
    res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(`Server error: ${error instanceof Error ? error.message : 'unknown'}`);
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Serving out/ at http://127.0.0.1:${port}`);
});
