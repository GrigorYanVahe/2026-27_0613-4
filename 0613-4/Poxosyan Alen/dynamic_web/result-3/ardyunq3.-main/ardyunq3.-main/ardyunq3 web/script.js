const http = require('http');
const fs = require('fs');
const url = require('url');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    // --- GET հարցումներ ---
    if (method === 'GET') {
        // 1. Գլխավոր էջ
        if (pathname === '/') {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            fs.readFile('index.html', (err, content) => {
                if (err) {
                    res.writeHead(500);
                    res.end('Սերվերի սխալ');
                    return;
                }
                res.end(content);
            });
        }
        // 2. Ձևի GET հարցում (/search?query=...)
        else if (pathname === '/search') {
            const queryWord = parsedUrl.query.query || '';
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(`
                <h2>Սերվերը ստացավ GET հարցում</h2>
                <p>Որոնված բառը՝ <b>${queryWord}</b></p>
                <a href="/">Հետ գնալ</a>
            `);
        }
        // 3. AJAX GET հարցում (/api/hello?name=...)
        else if (pathname === '/api/hello') {
            const name = parsedUrl.query.name || 'Հյուր';
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({
                message: `Բարև, ${name}։ Սա JSON պատասխան է Node.js սերվերից։`
            }));
        }
        // 404՝ եթե հասցեն գոյություն չունի
        else {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('404 - Հասցեն չի գտնվել');
        }
    }

    // --- POST հարցումներ ---
    else if (method === 'POST') {
        let body = '';

        // Հավաքում ենք սերվեր եկող տվյալների կտորները
        req.on('data', chunk => {
            body += chunk.toString();
        });

        // Երբ տվյալներն ամբողջությամբ եկան
        req.on('end', () => {
            // 1. Սովորական Form POST (/login)
            if (pathname === '/login') {
                const params = new URLSearchParams(body);
                const username = params.get('username') || '';
                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(`
                    <h2>Սերվերը ստացավ POST հարցում</h2>
                    <p>Մուտք գործեց՝ <b>${username}</b></p>
                    <a href="/">Հետ գնալ</a>
                `);
            }
            // 2. AJAX JSON POST (/api/save)
            else if (pathname === '/api/save') {
                const parsedData = JSON.parse(body);
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({
                    statusText: 'Ստացվեց սերվերում',
                    received: parsedData.item
                }));
            }
        });
    }
});

// Միացնում ենք սերվերը 3000 պորտի վրա
server.listen(3000, 'localhost', () => {
    console.log('Սերվերը աշխատում է՝ http://localhost:3000');
});