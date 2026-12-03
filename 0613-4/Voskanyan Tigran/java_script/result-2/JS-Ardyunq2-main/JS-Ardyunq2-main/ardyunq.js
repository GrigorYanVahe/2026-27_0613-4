let width = 10;
let height = 5;
let area = width * height; 


let num = -7;
if (num > 0) {
  console.log("Դրական թիվ է");
} else if (num < 0) {
  console.log("Բացասական թիվ է");
} else {
  console.log("Զրո է");
}


let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}
console.log("Գումարը՝", sum); 




function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

let randomNum = getRandomInt(1, 100);
let sqrtVal = Math.sqrt(randomNum);

console.log("Պատահական թիվ՝", randomNum);
console.log("Քառակուսի արմատը (կլորացված)՝", Math.round(sqrtVal * 100) / 100);



let a = 10;
let b = 20;

console.log(a > b);   
console.log(a < b);   
console.log(a >= 10); 
console.log(b <= 15); 

console.log(a != b); 
console.log(10 !== "10"); 
console.log(10 != "10");  


let number = 18;
let string = "18";

console.log(number == string);  
console.log(number === string); 


console.log(1 == true);  
console.log(1 === true);  

console.log(0 == false);  
console.log(0 === false); 


console.log("" == 0);     
console.log("" === 0);   


console.log(null == undefined); 
console.log(null === undefined); 


function divide(a, b) {
  try {
    if (typeof a !== "number" || typeof b !== "number") {
      throw new TypeError("Երկու արգումենտներն էլ պետք է լինեն թվեր։");
    }
    if (b === 0) {
      throw new Error("Զրոյի վրա բաժանել հնարավոր չէ։");
    }
    return a / b;
  } catch (error) {
    console.error("Սխալի տեսակը՝", error.name);
    console.error("Սխալի հաղորդագրություն՝", error.message);
    return null;
  } finally {
    console.log("Բաժանման գործողության ստուգումն ավարտվեց։");
  }
}

console.log(divide(10, 2)); 
console.log(divide(10, 0)); 




setTimeout(() => {
  console.log("Անցավ 2 վայրկյան (setTimeout)");
}, 2000);


console.log("URL:", window.location.href);
console.log("Լեզու:", window.navigator.language);
console.log("Էկրանի չափերը:", `${window.screen.width}x${window.screen.height}`);