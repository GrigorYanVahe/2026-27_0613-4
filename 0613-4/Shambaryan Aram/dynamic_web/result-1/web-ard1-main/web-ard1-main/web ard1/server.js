const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const dataFile = path.join(__dirname, "data.json");

if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, "[]");
}

const server = http.createServer((req, res) => {

    if (req.url === "/api/tasks" && req.method === "GET") {

        const tasks = JSON.parse(fs.readFileSync(dataFile));

        res.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8"
        });

        res.end(JSON.stringify(tasks));
        return;
    }

    if (req.url === "/api/tasks" && req.method === "POST") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            try {
                const task = JSON.parse(body);

                if (!task.name || !task.name.trim()) {
                    res.writeHead(400);
                    res.end("Անունը պարտադիր է");
                    return;
                }

                const tasks = JSON.parse(fs.readFileSync(dataFile));

                task.id = Date.now();
                task.name = task.name.trim();

                tasks.push(task);

                fs.writeFileSync(dataFile, JSON.stringify(tasks, null, 2));

                res.writeHead(200, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify(task));

            } catch (error) {
                res.writeHead(400);
                res.end("Սխալ տվյալներ");
            }
        });

        return;
    }

    if (req.url.startsWith("/api/tasks/") && req.method === "DELETE") {

        const id = Number(req.url.split("/")[3]);

        const tasks = JSON.parse(fs.readFileSync(dataFile));

        const newTasks = tasks.filter(task => task.id !== id);

        fs.writeFileSync(dataFile, JSON.stringify(newTasks, null, 2));

        res.writeHead(200);
        res.end("Deleted");
        return;
    }

    const files = {
        "/": "index.html",
        "/index.html": "index.html",
        "/style.css": "style.css",
        "/script.js": "script.js"
    };

    const file = files[req.url];

    if (file) {
        const filePath = path.join(__dirname, "public", file);

        const types = {
            "html": "text/html; charset=utf-8",
            "css": "text/css; charset=utf-8",
            "js": "application/javascript; charset=utf-8"
        };

        const ext = path.extname(file).slice(1);

        fs.readFile(filePath, (err, content) => {

            if (err) {
                res.writeHead(404);
                res.end("File not found");
                return;
            }

            res.writeHead(200, {
                "Content-Type": types[ext]
            });

            res.end(content);
        });

        return;
    }

    res.writeHead(404);
    res.end("Not found");
});

server.listen(PORT, () => {
    console.log("Server started: http://localhost:" + PORT);
});
