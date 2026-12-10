
// Տվյալների ստացման և պահպանման հիմնական ֆունկցիաներ

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function getNotes() {
    return JSON.parse(localStorage.getItem("notes")) || [];
}

function showPage(page) {
    document.getElementById("registerPage").hidden = true;
    document.getElementById("loginPage").hidden = true;
    document.getElementById("homePage").hidden = true;

    document.getElementById(page).hidden = false;
}


// Անցում գրանցման և մուտքի էջերի միջև

document.getElementById("goLogin").addEventListener("click", function(e) {
    e.preventDefault();
    showPage("loginPage");
});

document.getElementById("goRegister").addEventListener("click", function(e) {
    e.preventDefault();
    showPage("registerPage");
});


// 1. Օգտատիրոջ գրանցում

document.getElementById("registerBtn").addEventListener("click", function() {

    let username = document.getElementById("regUsername").value.trim();
    let password = document.getElementById("regPassword").value;

    let message = document.getElementById("registerMessage");

    if (username.length < 3 || password.length < 6) {
        message.textContent = "Օգտանունը պետք է լինի առնվազն 3, գաղտնաբառը՝ 6 նիշ։";
        return;
    }

    let users = getUsers();

    let exists = users.find(function(user) {
        return user.username === username;
    });

    if (exists) {
        message.textContent = "Այս օգտանունն արդեն գոյություն ունի։";
        return;
    }

    users.push({
        username: username,
        password: password
    });

    localStorage.setItem("users", JSON.stringify(users));

    message.textContent = "Գրանցումը հաջողությամբ կատարվեց։";

    document.getElementById("regUsername").value = "";
    document.getElementById("regPassword").value = "";

    setTimeout(function() {
        showPage("loginPage");
    }, 1000);

});


// 2. Օգտատիրոջ մուտք

document.getElementById("loginBtn").addEventListener("click", function() {

    let username = document.getElementById("loginUsername").value.trim();
    let password = document.getElementById("loginPassword").value;

    let users = getUsers();

    let user = users.find(function(item) {
        return item.username === username &&
               item.password === password;
    });

    if (user) {

        // Session-ի պահպանում
        sessionStorage.setItem("currentUser", username);

        // Cookie-ի ստեղծում
        document.cookie =
            "username=" + encodeURIComponent(username) +
            "; max-age=86400; path=/; SameSite=Lax";

        openHomePage();

    } else {

        document.getElementById("loginMessage").textContent =
            "Սխալ օգտանուն կամ գաղտնաբառ։";

    }

});


// 3. Անձնական էջի բացում

function openHomePage() {

    let username = sessionStorage.getItem("currentUser");

    if (!username) {
        showPage("loginPage");
        return;
    }

    document.getElementById("currentUser").textContent = username;

    document.getElementById("sessionInfo").textContent =
        "Session-ը ակտիվ է։";

    document.getElementById("cookieInfo").textContent =
        "Cookie՝ " + (document.cookie || "Տվյալ չկա");

    showPage("homePage");

    showNotes();
}


// 4. Տվյալների ավելացում և պահպանում

document.getElementById("saveBtn").addEventListener("click", function() {

    let title = document.getElementById("title").value.trim();

    let description =
        document.getElementById("description").value.trim();

    let username = sessionStorage.getItem("currentUser");

    if (title === "" || description === "") {

        document.getElementById("saveMessage").textContent =
            "Խնդրում ենք լրացնել բոլոր դաշտերը։";

        return;
    }

    let notes = getNotes();

    notes.push({
        id: Date.now(),
        username: username,
        title: title,
        description: description,
        date: new Date().toLocaleString("hy-AM")
    });

    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";

    document.getElementById("saveMessage").textContent =
        "Տվյալները պահպանվեցին։";

    showNotes();

});


// 5. Միայն տվյալ օգտատիրոջ տվյալների ցուցադրում

function showNotes() {

    let username = sessionStorage.getItem("currentUser");

    let notes = getNotes();

    let list = document.getElementById("notesList");

    list.innerHTML = "";

    let myNotes = notes.filter(function(note) {
        return note.username === username;
    });

    if (myNotes.length === 0) {

        list.textContent = "Դեռ պահպանված տվյալներ չկան։";
        return;

    }

    myNotes.forEach(function(note) {

        let item = document.createElement("div");
        item.className = "note";

        let heading = document.createElement("h3");
        heading.textContent = note.title;

        let paragraph = document.createElement("p");
        paragraph.textContent = note.description;

        let date = document.createElement("small");
        date.textContent = "Ամսաթիվ՝ " + note.date;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Ջնջել";
        deleteButton.className = "red";

        deleteButton.addEventListener("click", function() {
            deleteNote(note.id);
        });

        item.appendChild(heading);
        item.appendChild(paragraph);
        item.appendChild(date);
        item.appendChild(document.createElement("br"));
        item.appendChild(deleteButton);

        list.appendChild(item);

    });

}


// 6. Տվյալների ջնջում

function deleteNote(id) {

    let username = sessionStorage.getItem("currentUser");

    let notes = getNotes();

    notes = notes.filter(function(note) {
        return !(note.id === id && note.username === username);
    });

    localStorage.setItem("notes", JSON.stringify(notes));

    showNotes();

}


// 7. Դուրս գալ համակարգից

document.getElementById("logoutBtn").addEventListener("click", function() {

    sessionStorage.removeItem("currentUser");

    showPage("loginPage");

});


// 8. Էջի սկզբնական ստուգում

window.addEventListener("DOMContentLoaded", function() {

    if (sessionStorage.getItem("currentUser")) {
        openHomePage();
    } else {
        showPage("registerPage");
    }

});
