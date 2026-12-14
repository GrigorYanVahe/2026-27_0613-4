let name = "Vahe"
var age = 18
const surname = "Nalbandyan"

let myH1 = document.createElement("h1")
myH1.textContent = "Welcome"
document.body.appendChild(myH1)

let x = +prompt("Մուտքագրիր x - Ը")
let y = +prompt("Մուտքագրիր y - Ը")
let z = x + y
console.log(`${z} - Սա համար 1 վարժությունն է`);

let country = prompt("մուտքագրիր երկիրտ")
console.log(country + ` -  Սա համար 2 վարժությունն է`);

let testBool = 10 < 9

let array = [
    {
        name: "Դավիթ",
        surname: "Վարդանյան",
        age: 27
    },
    {
        name: "Կարեն",
        surname: "Սարգսյան",
        age: 41
    },
    {
        name: "Մանե",
        surname: "Բաղդասարյան",
        age: 19
    },
]

const date = new Date()
console.log(date);

console.log(typeof testBool);
console.log(typeof country);
console.log(typeof age);