// let students = [];

// function addStudent() {
//     let name = document.getElementById("name").value;

//     if (name !== "") {
//         students.push(name);
//         showStudents();
//         document.getElementById("name").value = "";
//     } else {
//         alert("Մուտքագրեք անունը");
//     }
// }

// function showStudents() {
//     let list = document.getElementById("list");

//     list.innerHTML = "";

//     for (let i = 0; i < students.length; i++) {
//         list.innerHTML += "<li>" + students[i] + "</li>";
//     }
// }

// let age = 18;

// if (age >= 18) {
//     console.log("Չափահաս է");
// } else {
//     console.log("Անչափահաս է");
// }

// let day = 2;

// switch (day) {
//     case 1:
//         console.log("Երկուշաբթի");
//         break;
//     case 2:
//         console.log("Երեքշաբթի");
//         break;
//     default:
//         console.log("Այլ օր");
// }
// for

// for (let i = 1; i <= 5; i++) {
//     console.log(i);
// }

// // while
// let a = 1;

// while (a <= 5) {
//     console.log(a);
//     a++;
// }

// // do while
// let b = 1;

// do {
//     console.log(b);
//     b++;
// } while (b <= 5);

// Առանց պարամետրի


// function hello() {
//     console.log("Բարև");
// }

// hello();

// // Պարամետրերով
// function sum(a, b) {
//     return a + b;
// }

// console.log(sum(10, 20));

// // Առանց արժեք վերադարձնելու
// function message(name) {
//     console.log("Բարև, " + name);
// }

// message("Հակոբ");

// Միաչափ զանգված

// let fruits = ["Խնձոր", "Տանձ", "Բանան"];

// console.log(fruits[0]);

// Բազմաչափ զանգված
let students = [
    ["Վարդան", 18],
    ["Անրի", 19],
    ["Լիլիթ", 17]
];

console.log(students[0][0]);
console.log(students[1][1]);