
// GET մեթոդ՝ բոլոր հաղորդագրությունները ստանալու համար
function loadMessages() {

    fetch("/api/messages")
    .then(response => response.json())
    .then(data => {

        let list = document.getElementById("messageList");

        list.innerHTML = "";

        data.forEach(item => {

            let div = document.createElement("div");
            div.className = "message";

            let name = document.createElement("h3");
            name.textContent = item.name;

            let text = document.createElement("p");
            text.textContent = item.text;

            // Ջնջելու կոճակ
            let deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Ջնջել";

            deleteBtn.onclick = function() {
                deleteMessage(item.id);
            };

            // PUT կոճակ
            let putBtn = document.createElement("button");
            putBtn.textContent = "Փոփոխել ամբողջությամբ";

            putBtn.onclick = function() {
                updateMessage(item.id);
            };

            // PATCH կոճակ
            let patchBtn = document.createElement("button");
            patchBtn.textContent = "Փոփոխել տեքստը";

            patchBtn.onclick = function() {
                patchMessage(item.id);
            };

            div.appendChild(name);
            div.appendChild(text);
            div.appendChild(putBtn);
            div.appendChild(patchBtn);
            div.appendChild(deleteBtn);

            list.appendChild(div);

        });

    });

}


// GET մեթոդ՝ որոնման Form-ից
document.getElementById("searchForm").onsubmit = function(event) {

    event.preventDefault();

    let formData = new FormData(this);

    let name = formData.get("name");

    fetch("/api/search?name=" + encodeURIComponent(name))
    .then(response => response.json())
    .then(data => {

        let list = document.getElementById("messageList");

        list.innerHTML = "";

        data.forEach(item => {

            let div = document.createElement("div");

            div.className = "message";

            div.textContent = item.name + " : " + item.text;

            list.appendChild(div);

        });

    });

};


// POST մեթոդ՝ Form-ից տվյալներ ուղարկելու համար
document.getElementById("messageForm").onsubmit = function(event) {

    event.preventDefault();

    let formData = new FormData(this);

    let data = {
        name: formData.get("name"),
        text: formData.get("text")
    };

    fetch("/api/messages", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(data)

    })
    .then(response => response.json())
    .then(result => {

        if (result.error) {
            alert(result.error);
            return;
        }

        alert(result.message);

        this.reset();

        loadMessages();

    });

};


// DELETE մեթոդ
function deleteMessage(id) {

    fetch("/api/messages/" + id, {
        method: "DELETE"
    })
    .then(response => response.json())
    .then(() => {

        alert("Հաղորդագրությունը ջնջվեց");

        loadMessages();

    });

}


// PUT մեթոդ՝ ամբողջական փոփոխություն
function updateMessage(id) {

    let name = prompt("Գրիր նոր անունը");

    if (name === null || name.trim() === "") return;

    let text = prompt("Գրիր նոր հաղորդագրությունը");

    if (text === null || text.trim() === "") return;

    fetch("/api/messages/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: name,
            text: text
        })

    })
    .then(response => response.json())
    .then(() => loadMessages());

}


// PATCH մեթոդ՝ միայն տեքստի փոփոխություն
function patchMessage(id) {

    let text = prompt("Գրիր նոր տեքստը");

    if (text === null || text.trim() === "") return;

    fetch("/api/messages/" + id, {

        method: "PATCH",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            text: text
        })

    })
    .then(response => response.json())
    .then(() => loadMessages());

}


// HEAD և OPTIONS մեթոդների փորձարկում
function testMethod(method) {

    fetch("/api/messages", {
        method: method
    })
    .then(response => {

        let result = document.getElementById("result");

        result.textContent =
            "Մեթոդ՝ " + method +
            " | Status՝ " + response.status +
            " | Allow՝ " +
            (response.headers.get("Allow") || "չկա");

    });

}


// Էջը բացելիս ստանալ հաղորդագրությունները
loadMessages();
