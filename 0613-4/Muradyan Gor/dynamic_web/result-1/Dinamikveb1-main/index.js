const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;


app.use(cors());
app.use(express.json());


app.use(express.static(path.join(__dirname, 'public')));

// Օրինակ 1. HTML-ը տվյալ է ուզում սերվերից (GET)
app.get('/api/data', (req, res) => {
    res.json({ 
        message: 'Բարև սերվերից։ Կապը հաջողվեց։',
        time: new Date().toLocaleTimeString()
    });
});

// Օրինակ 2. HTML-ը տվյալ է ուղարկում սերվերին (POST)
app.post('/api/send', (req, res) => {
    const userData = req.body;
    console.log('HTML-ից ստացված տվյալը:', userData);
    
    res.json({ 
        status: 'Հաջողվեց', 
        received: userData 
    });
});

// Միացնում ենք սերվերը
app.listen(PORT, () => {
    console.log(`Սերվերը աշխատում է այստեղ՝ http://localhost:${PORT}`);
});