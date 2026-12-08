let x = 2
let y = 9
let z = x + y
console.log(z);

let age = 15
if(age < 18){
    console.log("You are a child");
}
else if(age >= 18 && age < 63){
    console.log("You are a aduit");
}
else{
     console.log("You are a retired");
}

let array = [1, 2, 3, 4] 
array.forEach(element => {
    console.log(element)
});

function randomNumber() {
    let num = Math.floor(Math.random() * 10)
    console.log(num);
}
randomNumber()

let a = 1
let b = 1

console.log(a === b);

try{
    console.log(4 < 2)
} catch(error){
    console.error("Four can't be smiler then your number");
}