const express = require('express');
const puppeteer = require('puppeteer');
const app = express();

app.use(express.urlencoded({ extended: true }));

// Home Page
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Website to PDF</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            body{
                font-family: Arial;
                display:flex;
                justify-content:center;
                align-items:center;
                height:100vh;
                background:#f4f4f4;
                margin:0;
            }
            .box{
                background:white;
                padding:20px;
                border-radius:10px;
                width:90%;
                max-width:400px;
                box-shadow:0 0 10px rgba(0,0,0,0.2);
                text-align:center;
            }
            input{
                width:100%;
                padding:12px;
                margin:10px 0;
                border-radius:5px;
                border:1px solid #ccc;
                font-size:16px;
            }
            button{
                width:100%;
                padding:12px;
                background:#007bff;
                color:white;
                border:none;
                border-radius:5px;
                font-size:16px;
                cursor:pointer;
            }
            button:hover{
                background:#0056b3;
            }
        </style>
    </head>
    <body>
        <div class="box">
            <h2>🌐 Website to PDF</h2>
            <form method="POST" action="/convert">
                <input type="text" name="url" placeholder="Enter https://example.com" required />
                <button type="submit">Download PDF</button>
            </form>
        </div>
    </body>
    </html>
    `);
});

// Convert Route
app.post('/convert', async (req, res) => {
    const { url } = req.body;

    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        await page.goto(url, { waitUntil: 'networkidle2' });

        const pdf = await page.pdf({ format: 'A4' });

        await browser.close();

        res.contentType("application/pdf");
        res.send(pdf);
    } catch (error) {
        res.send("Error loading website. Make sure URL starts with https://");
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
