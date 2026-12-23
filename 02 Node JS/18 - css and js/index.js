const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || 8000;

const mimeType = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
}

const publicDir = path.resolve("public");

http.createServer((req, res) => {

    const url = new URL(req.url, 'http://localhost:5000')
    const mappedPath = {
        '/': '/index.html',
        '/about': '/about.html',
        '/help': '/help.html'
    }
    const requestedPath = mappedPath[url.pathname] || url.pathname
    const finalPath = path.resolve(publicDir, `.${requestedPath}`);
    console.log(finalPath)

    // security check (for path traversal attack)
    if (!finalPath.startsWith(publicDir + path.sep)) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
    }

    const ext = path.extname(finalPath)

    fs.readFile(finalPath, 'utf-8', (err, data) => {
        if (err) {
            res.writeHead(404, {
                'content-type': 'text/plain'
            })
            res.end("internal server problem..!!")
            return;
        }
        res.writeHead(200, {
            'content-type': mimeType[ext]
        })
        res.end(data)
    })

}).listen(PORT, () => {
    console.log(`server listening on http://localhost:${PORT}`)
});