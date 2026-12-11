import { createReadStream } from 'node:fs';
import { cp, mkdir, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const output = join(project, 'dist');
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

async function build() {
  await mkdir(output, { recursive: true });
  await Promise.all(['index.html', 'assets'].map((entry) => (
    cp(join(project, entry), join(output, entry), { recursive: true })
  )));
  console.log(`Sitio compilado en ${output}`);
}

function fileFor(root, requestUrl) {
  const pathname = decodeURIComponent(new URL(requestUrl, 'http://127.0.0.1').pathname);
  const segments = pathname.split('/').filter(Boolean);
  if (segments.some((part) => !/^[\w.-]+$/.test(part) || part.startsWith('.'))) return;

  const [entry] = segments;
  if (!entry) return join(root, 'index.html');
  if (entry === 'index.html' && segments.length === 1) return join(root, entry);
  if (entry !== 'assets') return;

  const file = join(root, ...segments);
  if (!mimeTypes[extname(file)]) return;
  return file;
}

async function serve(root, port) {
  if (!(await stat(join(root, 'index.html')).catch(() => null))) {
    console.error('Ejecutá npm run build para preparar dist.');
    process.exitCode = 1;
    return;
  }

  const server = createServer(async (request, response) => {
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

      response.writeHead(200, { 'Content-Type': mimeTypes[extname(path)], 'Content-Length': file.size });
      if (request.method === 'HEAD') response.end();
      else await pipeline(createReadStream(path), response);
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
else if (mode === 'serve') await serve(project, 5173);
else if (mode === 'preview') await serve(output, 4173);
else throw new Error('Usá serve, build o preview.');
