

let title = document.getElementById("title");


let texts = document.getElementsByClassName("text");

let paragraphs = document.getElementsByTagName("p");


document.getElementById("changeBtn").addEventListener("click", function() {
    title.innerHTML = "Վերնագիրը հաջողությամբ փոխվեց";

    title.style.color = "blue";
});



document.getElementById("addBtn").addEventListener("click", function() {

    let newElement = document.createElement("p");

    newElement.innerHTML = "Սա նոր ավելացված տարրն է։" ;

    newElement.className = "text";

    document.getElementById("result").appendChild(newElement);
});


document.getElementById("deleteBtn").addEventListener("click", function() {

    let result = document.getElementById("result");

    if (result.lastElementChild) {
        result.removeChild(result.lastElementChild);
    } else {
        alert("Ջնջելու տարր չկա։");
    }

});



document.getElementById("thisBtn").addEventListener("click", function() {

    this.innerHTML = "Կոճակը սեղմված է";

    this.style.backgroundColor = "lightgreen";

});



document.getElementById("myInput").addEventListener("change", function() {

    alert("Բարև, " + this.value);

});



title.setAttribute("title", "DOM վերնագիր");


if (texts.length > 0) {
    texts[0].textContent = "Տեքստը փոփոխվել է JavaScript-ով։";
}