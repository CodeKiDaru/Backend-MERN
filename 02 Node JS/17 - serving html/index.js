const http = require('http');
const fs = require('fs');

const PORT = process.argv[2] || 8000;

http.createServer((req, res) => {

    const url = new URL(req.url, 'http://localhost:5000')

    if (url.pathname == '/') {
        fs.readFile('./public/index.html', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(200, {
                    'content-type': 'text/plain'
                })
                res.end("internal server problem..!!")
                return;
            }

            res.writeHead(200, {
                'content-type': 'text/html'
            })
            res.end(data)
        })
    }else if(url.pathname == '/about'){
        fs.readFile('./public/about.html', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(200, {
                    'content-type': 'text/plain'
                })
                res.end("internal server problem..!!")
                return;
            }

            res.writeHead(200, {
                'content-type': 'text/html'
            })
            res.end(data)
        })
    }




}).listen(PORT, () => {
    console.log(`server listening on http://localhost:${PORT}`)
});