let title = document.getElementById("title");
let input = document.getElementById("taskInput");
let list = document.getElementById("taskList");

let items = document.getElementsByTagName("li");
let boxes = document.getElementsByClassName("container");

title.style.color = "blue";

function addTask() {
    let taskName = input.value.trim();
    if (taskName === "") {
        alert("Գրիր առաջադրանքը");
        return;
    }
    let li = document.createElement("li");
    li.textContent = taskName;
    let btn = document.createElement("button");
    btn.textContent = "Ջնջել";
    btn.setAttribute("onclick", "deleteTask(this)");
    li.appendChild(btn);
    list.appendChild(li);
    input.value = "";
}

function deleteTask(button) {
    button.parentElement.remove();
}

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});