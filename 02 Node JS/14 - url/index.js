const http = require('http');

const server = http.createServer((req,res)=>{

    const url = new URL(req.url, "http://localhost:8000")
    console.log(url.searchParams.get('name'))

    if(url.pathname == '/'){
        res.end('hi home')
    }else if(url.pathname == '/about'){
        res.end('hi about')
    }else{
        res.end('flana dhimka')
    }
})

server.listen(8000, ()=>{
    console.log('server is running on http://localhost:8000')
})