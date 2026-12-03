const http = require('http');
const fs = require('fs');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.statusCode = 200
    res.setHeader('Content-Type', 'text/html');
    // res.end('Hello Vikas\n');    
    if(req.url === '/') {
        res.statusCode = 200;
        const data = fs.readFileSync('index.html');
        res.end(data.toString());
    }
    else if(req.url === '/index') {
        res.statusCode = 200;
        res.end('<h1>You are at index</h1>');
    }
    else{
        res.statusCode = 404;
        res.end('<h1>404 Not Found</h1>');
    }

});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});