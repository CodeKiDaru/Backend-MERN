const http = require('http')
const fs = require('fs')

const PORT = process.argv[2] || 8000

const server = http.createServer((req, res) => {

    const url = new URL(req.url, `http://localhost:${PORT}`)
    const path = url.pathname

    if (path == '/') {
        res.writeHead(200, {
            'content-type': 'text/html'
        })
        fs.readFile('./public/index.html', 'utf-8', (err, data) => {
            res.end(data)
        })
    }else if(path == '/register'){

        // body parse
        let body = ""
        req.on('data', (chunk)=>{
            body += chunk.toString() // body = body + chunk.toString()
        })

        req.on('end',()=>{
            const params = new URLSearchParams(body)
            const paramsObject = Object.fromEntries(params)
            console.log(params)
            console.log(paramsObject)
        })

        res.end("register successfull..!!")
    }else {
        res.end('something went wrong')
    }

})

server.listen(PORT, () => {
    console.log(`server listening on http://localhost:${PORT}`)
})