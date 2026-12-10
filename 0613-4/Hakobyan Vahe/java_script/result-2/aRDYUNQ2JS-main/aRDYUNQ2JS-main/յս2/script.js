
// Արդյունքի ցուցադրում
function showResult(text) {
    document.getElementById("result").innerHTML = text;
}


// 1. Գծային ալգորիթմ
document.getElementById("calculate").addEventListener("click", function() {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    if (document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === "") {
        showResult("Մուտքագրեք երկու թիվ։");
        return;
    }

    showResult(
        "Գումար՝ " + (a + b) +
        "<br>Տարբերություն՝ " + (a - b) +
        "<br>Արտադրյալ՝ " + (a * b) +
        "<br>Բաժանում՝ " + (b !== 0 ? a / b : "Բաժանել զրոյի հնարավոր չէ")
    );

});


// 2. Ճյուղավորված ալգորիթմ
document.getElementById("check").addEventListener("click", function() {

    let n = Number(document.getElementById("age").value);

    if (document.getElementById("age").value === "") {
        showResult("Մուտքագրեք թիվ։");
    }
    else if (n > 0) {
        showResult("Թիվը դրական է։");
    }
    else if (n < 0) {
        showResult("Թիվը բացասական է։");
    }
    else {
        showResult("Թիվը հավասար է զրոյի։");
    }

});


// 3. Ցիկլիկ ալգորիթմ
document.getElementById("numbers").addEventListener("click", function() {

    let n = Number(document.getElementById("count").value);
    let text = "";

    if (!Number.isInteger(n) || n < 1 || n > 100) {
        showResult("Մուտքագրեք 1-ից 100 ամբողջ թիվ։");
        return;
    }

    for (let i = 1; i <= n; i++) {
        text += i + " ";
    }

    showResult("Թվերը՝ " + text);

});


// 4. Ֆունկցիաներ
function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

document.getElementById("functions").addEventListener("click", function() {

    let sum = add(10, 5);
    let product = multiply(10, 5);

    let word = "javascript";

    showResult(
        "Գումար՝ " + sum +
        "<br>Արտադրյալ՝ " + product +
        "<br>Կլորացում՝ " + Math.round(5.7) +
        "<br>Մեծատառերով՝ " + word.toUpperCase()
    );

});


// 5. Համեմատական օպերատորներ
document.getElementById("compare").addEventListener("click", function() {

    let a = 10;
    let b = "10";

    showResult(
        "10 == '10' : " + (a == b) +
        "<br>10 === '10' : " + (a === b) +
        "<br>10 !== '10' : " + (a !== b)
    );

});


// 6. Ամսաթիվ
document.getElementById("date").addEventListener("click", function() {

    let today = new Date();

    showResult(
        "Ամսաթիվ՝ " + today.toLocaleDateString("hy-AM") +
        "<br>Ժամ՝ " + today.toLocaleTimeString("hy-AM")
    );

});


// 7. Սխալների մշակում
document.getElementById("error").addEventListener("click", function() {

    try {
        let number = 10;
        showResult(number.toFixed(2));
    }

    catch (error) {
        showResult("Սխալ՝ " + error.message);
    }

    finally {
        console.log("Ստուգումն ավարտվեց։");
    }

});


// 8. WINDOW
document.getElementById("window").addEventListener("click", function() {

    showResult(
        "Պատուհանի լայնությունը՝ " + window.innerWidth +
        "<br>Պատուհանի բարձրությունը՝ " + window.innerHeight
    );

});


// 9. SCREEN
document.getElementById("screen").addEventListener("click", function() {

    showResult(
        "Էկրանի լայնությունը՝ " + screen.width +
        "<br>Էկրանի բարձրությունը՝ " + screen.height
    );

});


// 10. LOCATION
document.getElementById("location").addEventListener("click", function() {

    showResult(
        "Էջի հասցեն՝ " + location.href +
        "<br>Հոսթի անունը՝ " + location.hostname
    );

});


// 11. HISTORY
document.getElementById("history").addEventListener("click", function() {

    showResult("Պատմության էջերի քանակը՝ " + history.length);

});


// 12. NAVIGATOR
document.getElementById("navigator").addEventListener("click", function() {

    showResult(
        "Բրաուզեր՝ " + navigator.userAgent +
        "<br>Լեզու՝ " + navigator.language +
        "<br>Առցանց՝ " + navigator.onLine
    );

});


// 13. POPUP ALERT
document.getElementById("alert").addEventListener("click", function() {

    alert("Բարի գալուստ JavaScript BOM!");

});


// 14. TIMING
document.getElementById("timer").addEventListener("click", function() {

    showResult("Սպասեք 3 վայրկյան...");

    setTimeout(function() {
        showResult("Ժամանակն ավարտվեց։");
    }, 3000);

});


// 15. COOKIES
document.getElementById("cookie").addEventListener("click", function() {

    document.cookie = "username=Vahe; max-age=3600; path=/; SameSite=Lax";

    showResult("Cookie՝ " + (document.cookie || "Cookie հասանելի չէ"));

});
