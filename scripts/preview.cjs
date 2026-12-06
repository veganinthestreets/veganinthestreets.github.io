const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const host = '127.0.0.1';
const port = Number(process.argv[2] ?? 8090);
const contentTypes = new Map([
    ['.html', 'text/html; charset=utf-8'],
    ['.css', 'text/css; charset=utf-8'],
    ['.js', 'text/javascript; charset=utf-8'],
    ['.geojson', 'application/geo+json'],
    ['.gif', 'image/gif'],
    ['.png', 'image/png'],
    ['.jpg', 'image/jpeg'],
    ['.jpeg', 'image/jpeg'],
    ['.svg', 'image/svg+xml'],
    ['.webp', 'image/webp']
]);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error('Provide a port between 1 and 65535.');
    process.exit(1);
}

function isPublicFile(file) {
    const relative = path.relative(root, file);
    return !path.isAbsolute(relative) &&
        !relative.split(path.sep).some(part => part.startsWith('.'));
}

const server = http.createServer(async (request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        response.writeHead(405, { Allow: 'GET, HEAD' }).end();
        return;
    }

    let pathname;
    try {
        pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch {
        response.writeHead(400).end();
        return;
    }

    const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    const contentType = contentTypes.get(path.extname(file).toLowerCase());
    if (!contentType || !isPublicFile(file)) {
        response.writeHead(404).end();
        return;
    }

    try {
        const resolved = await fs.realpath(file);
        if (!isPublicFile(resolved) || !(await fs.stat(resolved)).isFile()) {
            response.writeHead(404).end();
            return;
        }
        const body = await fs.readFile(resolved);
        response.writeHead(200, {
            'Content-Type': contentType,
            'Content-Length': body.length
        }).end(request.method === 'HEAD' ? undefined : body);
    } catch {
        response.writeHead(404).end();
    }
});

server.on('error', error => {
    console.error(`Could not start the preview on ${host}:${port} (${error.code}).`);
    process.exitCode = 1;
});
server.listen(port, host, () => {
    console.log(`Portland Map: http://${host}:${port}/pages/maps/portland-vegan-map.html`);
});
