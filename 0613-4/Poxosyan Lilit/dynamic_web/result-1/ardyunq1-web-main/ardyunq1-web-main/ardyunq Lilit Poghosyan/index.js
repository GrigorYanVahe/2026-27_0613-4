
function startNow() {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
}


const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    fs.readFile("index.html", (err, data) => {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(data);
    });

});

server.listen(3000, () => {
    console.log("Սերվերը աշխատում է։");
});
