const http = require('http');

const server = http.createServer((req, res) => {
    console.log("JAY SHREE RAM");
 // res.statusCode = 200;
 // res.setHeader('Content-Type', 'text/plain');
 // res.end('Hello, World!\n');
})
server.listen(3000, () => {
    console.log("okk I'm listening on port 3000");
})