const http = require('http');
const data = require('./empData')

http.createServer((req,res)=>{
    res.writeHead(200, { 'Content-Type' :  'application\json'});

    // res.write(JSON.stringify({'name' : "Irtiza" ,  'dep' : "AI"}));

    res.write(JSON.stringify(data));
    res.end();
}).listen(1000);