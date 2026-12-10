
// Բազմաչափ զանգված
let students = [
    ["Վարդան", 18],
    ["Անրի", 19],
    ["Լիլիթ", 17]
];

console.log(students[0][0]);
console.log(students[1][1]);

// Ուսանող ավելացնելու ֆունկցիա
function addStudent() {

    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value;

    if (name !== "" && age !== "") {

        students.push([name, Number(age)]);

        showStudents();

        document.getElementById("name").value = "";
        document.getElementById("age").value = "";

    } else {
        alert("Մուտքագրեք անունը և տարիքը");
    }
}

// Ուսանողների ցուցադրում
function showStudents() {

    let list = document.getElementById("list");

    list.innerHTML = "";

    for (let i = 0; i < students.length; i++) {

        let item = document.createElement("li");

        item.textContent = students[i][0] + " — " +
                           students[i][1] + " տարեկան";

        list.appendChild(item);
    }
}

// Ցուցադրել ուսանողներին
showStudents();


// IF ELSE
let age = 18;

if (age >= 18) {
    console.log("Չափահաս է");
} else {
    console.log("Անչափահաս է");
}


// SWITCH
let day = 2;

switch (day) {

    case 1:
        console.log("Երկուշաբթի");
        break;

    case 2:
        console.log("Երեքշաբթի");
        break;

    default:
        console.log("Այլ օր");
}


// FOR ցիկլ
for (let i = 1; i <= 5; i++) {
    console.log(i);
}


// WHILE ցիկլ
let a = 1;

while (a <= 5) {
    console.log(a);
    a++;
}


// DO WHILE ցիկլ
let b = 1;

do {
    console.log(b);
    b++;
} while (b <= 5);


// Ֆունկցիա առանց պարամետրի
function hello() {
    console.log("Բարև");
}

hello();


// Ֆունկցիա պարամետրերով
function sum(a, b) {
    return a + b;
}

console.log(sum(10, 20));


// Ֆունկցիա առանց արժեք վերադարձնելու
function message(name) {
    console.log("Բարև, " + name);
}

message("Հակոբ");


// Միաչափ զանգված
let fruits = ["Խնձոր", "Տանձ", "Բանան"];

console.log(fruits[0]);


// Բազմաչափ զանգված
let marks = [
    ["Արամ", 18],
    ["Անի", 20]
];

console.log(marks[0][0]);
console.log(marks[1][1]);
