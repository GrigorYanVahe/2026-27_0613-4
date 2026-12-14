function loadTasks() {

    fetch("/api/tasks")
    .then(response => response.json())
    .then(tasks => {

        const list = document.getElementById("taskList");

        list.innerHTML = "";

        tasks.forEach(task => {

            const li = document.createElement("li");

            const span = document.createElement("span");
            span.textContent = task.name;

            const button = document.createElement("button");
            button.textContent = "Ջնջել";

            button.onclick = function() {
                deleteTask(task.id);
            };

            li.appendChild(span);
            li.appendChild(button);

            list.appendChild(li);
        });

    });
}

function addTask() {

    const input = document.getElementById("taskInput");

    const name = input.value.trim();

    if (name === "") {
        alert("Գրիր առաջադրանքի անունը");
        return;
    }

    fetch("/api/tasks", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: name
        })

    })
    .then(response => {

        if (!response.ok) {
            throw new Error("Սխալ տեղի ունեցավ");
        }

        return response.json();

    })
    .then(() => {

        input.value = "";
        loadTasks();

    })
    .catch(error => alert(error.message));
}

function deleteTask(id) {

    fetch("/api/tasks/" + id, {
        method: "DELETE"
    })
    .then(() => {
        loadTasks();
    });

}

loadTasks();
