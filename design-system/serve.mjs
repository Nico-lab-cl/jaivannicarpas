/* Zero-dependency static server for the design system.
   The UI kit is plain files (HTML + text/babel JSX + CSS + images) and needs no
   build step, but it does need to be served over http:// rather than opened as
   file:// — Babel standalone fetches the .jsx files with XHR, which file:// blocks.

   Usage: node serve.mjs [port]   (default 4321, root = this directory) */
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.argv[2]) || 4321;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.jsx': 'text/babel; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
};

createServer((req, res) => {
  let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (rel.endsWith('/')) rel += 'index.html';

  /* Contain every request inside ROOT: normalize, then verify the resolved path
     still starts with ROOT before touching the filesystem. */
  const path = join(ROOT, normalize(rel));
  if (!path.startsWith(ROOT + sep) && path !== ROOT) {
    res.writeHead(403).end('forbidden');
    return;
  }

  let st;
  try {
    st = statSync(path);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end(`404 ${rel}`);
    return;
  }
  if (st.isDirectory()) {
    res.writeHead(302, { location: rel + '/' }).end();
    return;
  }

  res.writeHead(200, {
    'content-type': TYPES[extname(path).toLowerCase()] || 'application/octet-stream',
    'content-length': st.size,
    'cache-control': 'no-cache',
  });
  createReadStream(path).pipe(res);
}).listen(PORT, () => {
  console.log(`design system on http://localhost:${PORT}/`);
  console.log(`UI kit:        http://localhost:${PORT}/ui_kits/sitio-web/index.html`);
});
