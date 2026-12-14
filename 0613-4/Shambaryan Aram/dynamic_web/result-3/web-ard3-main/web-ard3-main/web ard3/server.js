
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

let messages = [
    { id: 1, name: "Արամ", text: "Բարև բոլորին" },
    { id: 2, name: "Անի", text: "Ինչպե՞ս եք" }
];

function send(res, status, data) {
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8"
    });

    res.end(JSON.stringify(data));
}

function getBody(req) {

    return new Promise((resolve, reject) => {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on("error", reject);
    });
}

const server = http.createServer(async (req, res) => {

    const url = new URL(req.url, "http://localhost");

    if (req.method === "GET" &&
        ["/", "/style.css", "/script.js"].includes(url.pathname)) {

        const fileName = url.pathname === "/"
            ? "index.html"
            : url.pathname.slice(1);

        const file = path.join(__dirname, "public", fileName);

        const types = {
            "html": "text/html; charset=utf-8",
            "css": "text/css; charset=utf-8",
            "js": "application/javascript"
        };

        fs.readFile(file, (err, data) => {

            if (err) {
                res.writeHead(404);
                res.end("File not found");
                return;
            }

            const ext = path.extname(file).slice(1);

            res.writeHead(200, {
                "Content-Type": types[ext]
            });

            res.end(data);
        });

        return;
    }

    if (url.pathname === "/api/messages" &&
        req.method === "OPTIONS") {

        res.writeHead(204, {
            "Allow": "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS"
        });

        res.end();
        return;
    }

    if (url.pathname === "/api/messages" &&
        req.method === "HEAD") {

        res.writeHead(200, {
            "Content-Type": "application/json",
            "X-Total-Count": messages.length
        });

        res.end();
        return;
    }

    if (url.pathname === "/api/messages" &&
        req.method === "GET") {

        send(res, 200, messages);
        return;
    }

    if (url.pathname === "/api/search" &&
        req.method === "GET") {

        const name = url.searchParams.get("name") || "";

        const result = messages.filter(message =>
            message.name.toLowerCase().includes(name.toLowerCase())
        );

        send(res, 200, result);
        return;
    }

    if (url.pathname === "/api/messages" &&
        req.method === "POST") {

        try {
            const data = await getBody(req);

            if (!data.name?.trim() || !data.text?.trim()) {
                send(res, 400, { error: "Լրացրու բոլոր դաշտերը" });
                return;
            }

            const message = {
                id: Date.now(),
                name: data.name.trim(),
                text: data.text.trim()
            };

            messages.push(message);

            send(res, 201, {
                message: "Հաղորդագրությունն ավելացվեց",
                data: message
            });

        } catch (error) {
            send(res, 400, { error: "Սխալ տվյալներ" });
        }

        return;
    }

    if (url.pathname.startsWith("/api/messages/")) {

        const id = Number(url.pathname.split("/")[3]);

        const index = messages.findIndex(item => item.id === id);

        if (index === -1) {
            send(res, 404, { error: "Հաղորդագրությունը չի գտնվել" });
            return;
        }

        if (req.method === "PUT") {

            try {
                const data = await getBody(req);

                if (!data.name?.trim() || !data.text?.trim()) {
                    send(res, 400, { error: "Լրացրու բոլոր դաշտերը" });
                    return;
                }

                messages[index] = {
                    id: id,
                    name: data.name.trim(),
                    text: data.text.trim()
                };

                send(res, 200, messages[index]);

            } catch (error) {
                send(res, 400, { error: "Սխալ տվյալներ" });
            }

            return;
        }

        if (req.method === "PATCH") {

            try {
                const data = await getBody(req);

                if (data.name !== undefined) {
                    if (typeof data.name !== "string" || !data.name.trim()) {
                        send(res, 400, { error: "Սխալ անուն" });
                        return;
                    }

                    messages[index].name = data.name.trim();
                }

                if (data.text !== undefined) {
                    if (typeof data.text !== "string" || !data.text.trim()) {
                        send(res, 400, { error: "Սխալ հաղորդագրություն" });
                        return;
                    }

                    messages[index].text = data.text.trim();
                }

                send(res, 200, messages[index]);

            } catch (error) {
                send(res, 400, { error: "Սխալ տվյալներ" });
            }

            return;
        }

        if (req.method === "DELETE") {

            messages.splice(index, 1);

            send(res, 200, {
                message: "Հաղորդագրությունը ջնջվեց"
            });

            return;
        }
    }

    send(res, 404, { error: "Հարցումը չի գտնվել" });

});

server.listen(PORT, () => {
    console.log("Server: http://localhost:" + PORT);
});
