let x = 4
let y = 8
let z = x * y
console.log(z);


let age = 25
if(age < 18){
    console.log("You are a child");
}
else if(age >= 18 && age < 65){
    console.log("You are an adult");
}
else{
    console.log("You are retired");
}


let array = [10, 20, 30, 40, 50]
array.forEach((element) =>{
    console.log(element);
})


function randomNumber(){
    let num = Math.floor(Math.random() * 100)
    console.log(num);

}
randomNumber()


let a = 5
let b = 10

console.log(a == b);
console.log(a === b);


try{
    if(10 > 5){
        console.log("Everything is correct");
    }else{
        throw new Error("Ten can't be smaller than five")
    }

}catch(error){
    console.error(error.message);
}



fetch('https://dummyjson.com/users')
  .then((response) => {
    return response.json()
  })
  .then((data) => {
    console.log(data)
  })


history.back()

