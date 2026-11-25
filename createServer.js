const http = require("http");

// http.createServer((request, response)=>{
// response.writeHead(200,{'Content-Type' : 'text/html'})
// response.write("<h2>Hello From Nodejs Server</h2>");
// response.end();
// }).listen(1000)

//function as  parameter

const sayHello = (request, response) => {
  response.writeHead(200, { "Content-Type": "text/html" });
  response.write("<h2>Hello From Nodejs Server To Irtixa Bro</h2>");
  response.end();
};

http.createServer(sayHello).listen(1000);
