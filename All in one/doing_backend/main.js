// Further Reading: https://nodejs.org/en/learn/getting-started/introduction-to-nodejs

// type module and commonjs
// module has like inport http from https (python like syntax)


const http = require('node:http');
const fs = require("fs")

//require used to import modules

const hostname = '127.0.0.1';
const port = 3000;

// const server = http.createServer((req, res) => {
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'text/html');
//     res.end('<h1><i>HELLO</i></h1><p>lorem</p>');
// });

// server.listen(port, hostname, () => {
//     console.log(`Server running at http://${hostname}:${port}/`);
// });


console.log("strting")
fs.writeFile("lol.txt", "hello hello", ()=>{
    console.log("done")
    fs.readFile("lol.txt", (error, data)=>{
        console.log(error, data)
        console.log(error, data.toString())
    })
})

fs.appendFile("lol.txt", "new stuff", (e,d)=>{
    console.log(d)
})
