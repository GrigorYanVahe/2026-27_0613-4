
// Գտնել վերնագիրը ID-ով
let title = document.getElementById("title");

// Գտնել տեքստերը CLASS-ով
let texts = document.getElementsByClassName("text");

// Գտնել բոլոր P տարրերը
let paragraphs = document.getElementsByTagName("p");


// Փոխել կոճակի տեքստը
function changeText(btn) {

    btn.innerHTML = "Շատ լավ!";

    document.getElementById("result").innerHTML =
        "Դու սեղմեցիր կոճակը";
}


// Փոխել վերնագրի գույնը
function changeColor() {

    title.style.color = "orange";

    title.setAttribute("class", "active");

    document.getElementById("result").innerHTML =
        "Գույնը փոխվեց";
}


// Փոխել բոլոր տեքստերը
function changeAll() {

    for (let i = 0; i < texts.length; i++) {

        texts[i].innerHTML = "DOM-ը շատ հետաքրքիր է";

    }

    document.getElementById("result").innerHTML =
        "Բոլոր տեքստերը փոխվեցին";
}


// Վերականգնել սկզբնական տեսքը
function resetPage() {

    title.innerHTML = "Բարի գալուստ";

    title.style.color = "#55c8ff";

    texts[0].innerHTML = "Սա իմ DOM նախագիծն է";

    texts[1].innerHTML = "JavaScript և HTML";

    document.getElementById("result").innerHTML =
        "Սեղմիր կոճակներից մեկը";

}
