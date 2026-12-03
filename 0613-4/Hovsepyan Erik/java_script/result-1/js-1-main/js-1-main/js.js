let name = "Armen"
var age = 18
const surname = "Petrosyan"

let myH1 = document.createElement("h1")
myH1.textContent = "Hello World!"
document.body.appendChild(myH1)

let a = 5
let b = 7
let c = a + b
console.log(`${c} - this is 3.1 exercise`);

let city = "Yerevan"
console.log(city + ` - this is 3.2`);

let testBool = 15 > 10

let array = [
    {
        name: "Karen",
        surname: "Grigoryan",
        age: 25
    },
    {
        name: "Ani",
        surname: "Sargsyan",
        age: 19
    },
    {
        name: "David",
        surname: "Hakobyan",
        age: 32
    },
]

const date = new Date()
console.log(date);

console.log(typeof testBool);
console.log(typeof city);
console.log(typeof age);