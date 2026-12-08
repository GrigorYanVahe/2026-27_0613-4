import express from "express"

const app = express();


function logStart() {
  console.log('Сервер запущен');
}


function discount(price, percent) {
  return price - price * percent / 100;
}


const products = [
  { name: 'Ноутбук', price: 500000 },
  { name: 'Мышь', price: 5000 },
  { name: 'Клавиатура', price: 15000 }
];

app.get('/', (req, res) => {
  let html = '<h1>Товары</h1>';

 
  for (const p of products) {
    if (p.price > 10000) {
      html += `<p>${p.name}: ${discount(p.price, 10)} (скидка 10%)</p>`;
    } else {
      html += `<p>${p.name}: ${p.price}</p>`;
    }
  }

  res.send(html);
});

app.listen(3000, logStart);