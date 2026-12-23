const http = require('http')

const args = process.argv
const PORT = args[2]

http.createServer((req,res)=>{
    res.end('hi hello how are you')
}).listen(PORT, ()=>{
    console.log(`server listening on http://localhost:${PORT}`)
})