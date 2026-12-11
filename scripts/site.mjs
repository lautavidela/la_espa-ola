import { createReadStream } from 'node:fs';
import { cp, mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, relative, sep } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import { renderPage } from './render.mjs';

const project = fileURLToPath(new URL('../', import.meta.url));
const output = join(project, 'dist');
const assets = join(project, 'assets');
const pages = new Map([['', 'index.html'], ['index.html', 'index.html'], ['catalogo', 'catalogo.html'], ['catalogo.html', 'catalogo.html']]);
const noIndex = 'noindex, nofollow';
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.vtt': 'text/vtt; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function isVideo(file) {
  return ['.mp4', '.webm'].includes(extname(file));
}

function isPublishedAsset(root, file) {
  return !isVideo(file) || relative(root, file).startsWith(join('media', 'video') + sep);
}

async function build() {
  await mkdir(output, { recursive: true });
  const compiledPages = await Promise.all([...new Set(pages.values())].map(async (page) => (
    [page, renderPage(await readFile(join(project, page), 'utf8'))]
  )));
  await Promise.all([
    ...compiledPages.map(([page, html]) => writeFile(join(output, page), html)),
    cp(assets, join(output, 'assets'), { recursive: true, filter: (file) => isPublishedAsset(assets, file) }),
    writeFile(join(output, '_headers'), `/*\n  X-Robots-Tag: ${noIndex}\n`),
  ]);
  console.log(`Sitio compilado en ${output}`);
}

function fileFor(root, requestUrl) {
  const pathname = decodeURIComponent(new URL(requestUrl, 'http://127.0.0.1').pathname);
  const segments = pathname.split('/').filter(Boolean);
  if (segments.some((part) => !/^[\w.-]+$/.test(part) || part.startsWith('.'))) return;

  const [entry = ''] = segments;
  if (segments.length <= 1 && pages.has(entry)) return join(root, pages.get(entry));
  if (entry !== 'assets') return;

  const file = join(root, ...segments);
  if (!mimeTypes[extname(file)] || !isPublishedAsset(join(root, 'assets'), file)) return;
  return file;
}

function videoRange(header, length) {
  const fields = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!fields || (!fields[1] && !fields[2])) return;
  const start = fields[1] ? Number(fields[1]) : Math.max(0, length - Number(fields[2]));
  const end = fields[1] && fields[2] ? Math.min(length - 1, Number(fields[2])) : length - 1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || start >= length) return;
  return { start, end };
}

async function sendFile(request, response, path, file, useTemplates) {
  const extension = extname(path);
  const headers = { 'Content-Type': mimeTypes[extension] };

  if (extension === '.html' && useTemplates) {
    const html = renderPage(await readFile(path, 'utf8'));
    response.writeHead(200, { ...headers, 'Content-Length': Buffer.byteLength(html) })
      .end(request.method === 'HEAD' ? undefined : html);
    return;
  }

  let range;
  if (isVideo(path)) {
    headers['Accept-Ranges'] = 'bytes';
    if (request.headers.range !== undefined) {
      range = videoRange(request.headers.range, file.size);
      if (!range) {
        response.writeHead(416, { ...headers, 'Content-Range': `bytes */${file.size}` }).end();
        return;
      }
      headers['Content-Range'] = `bytes ${range.start}-${range.end}/${file.size}`;
    }
  }

  headers['Content-Length'] = range ? range.end - range.start + 1 : file.size;
  response.writeHead(range ? 206 : 200, headers);
  if (request.method === 'HEAD') response.end();
  else await pipeline(createReadStream(path, range), response);
}

async function serve(root, port, useTemplates) {
  if (!(await stat(join(root, 'index.html')).catch(() => null))) {
    console.error('Ejecutá npm run build para preparar dist.');
    process.exitCode = 1;
    return;
  }

  const server = createServer(async (request, response) => {
    response.setHeader('X-Robots-Tag', noIndex);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }

    try {
      const path = fileFor(root, request.url);
      const file = path && await stat(path).catch(() => null);
      if (!file?.isFile()) {
        response.writeHead(404, { 'Content-Type': mimeTypes['.txt'] }).end('Página no encontrada.');
        return;
      }

      await sendFile(request, response, path, file, useTemplates);
    } catch (error) {
      if (!response.headersSent) response.writeHead(error instanceof URIError ? 400 : 500).end();
    }
  });

  server.on('error', (error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
  server.listen(port, '127.0.0.1', () => console.log(`Abrí http://127.0.0.1:${port}/`));
}

const mode = process.argv[2];
if (mode === 'build') await build();
else if (mode === 'serve') await serve(project, Number(process.env.LA_ESPANOLA_PORT ?? 5173), true);
else if (mode === 'preview') await serve(output, Number(process.env.LA_ESPANOLA_PORT ?? 4173), false);
else throw new Error('Usá serve, build o preview.');
