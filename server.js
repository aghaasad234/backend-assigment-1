const http = require("http");
const fs = require("fs");

const MyServer =http.createServer((req,res) => {
    const log = '${Date.now()}: ${req.url} New Req Received/n';
    fs.appendFile("log.txt", log, (err, data) => {
        switch(req.url){
            case'/': res.end("HomePage");
            break
            case'/about': res.end("I am Agha Asad");
            break;
            default:
                res.end("404 not found");

        }
    });
});
MyServer.listen(9000, () => console.log("server started!"));
