
// Գտնում ենք տարրը ID-ի միջոցով
let title = document.getElementById("title");

// Գտնում ենք տարրերը class-ի միջոցով
let texts = document.getElementsByClassName("text");

// Գտնում ենք տարրերը tag-ի միջոցով
let paragraphs = document.getElementsByTagName("p");


// Փոխում ենք վերնագիրը
document.getElementById("changeBtn").addEventListener("click", function() {
    title.innerHTML = "Վերնագիրը հաջողությամբ փոխվեց";

    title.style.color = "blue";
});


// Ավելացնում ենք նոր տարր
document.getElementById("addBtn").addEventListener("click", function() {

    let newElement = document.createElement("p");

    newElement.innerHTML = "Սա նոր ավելացված տարրն է։";

    newElement.className = "text";

    document.getElementById("result").appendChild(newElement);
});


// Ջնջում ենք վերջին ավելացված տարրը
document.getElementById("deleteBtn").addEventListener("click", function() {

    let result = document.getElementById("result");

    if (result.lastElementChild) {
        result.removeChild(result.lastElementChild);
    } else {
        alert("Ջնջելու տարր չկա։");
    }

});


// Օգտագործում ենք this ցուցիչը
document.getElementById("thisBtn").addEventListener("click", function() {

    this.innerHTML = "Կոճակը սեղմված է";

    this.style.backgroundColor = "lightgreen";

});


// Աշխատում ենք input-ի հետ
document.getElementById("myInput").addEventListener("change", function() {

    alert("Բարև, " + this.value);

});


// Փոխում ենք HTML տարրի ատրիբուտը
title.setAttribute("title", "DOM վերնագիր");

// Փոխում ենք տեքստի բովանդակությունը
if (texts.length > 0) {
    texts[0].textContent = "Տեքստը փոփոխվել է JavaScript-ով։";
}
