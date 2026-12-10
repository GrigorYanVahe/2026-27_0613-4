const form = document.querySelector("#todoForm");
const input = document.querySelector("#todoInput");
const list = document.querySelector("#todoList");
const emptyMessage = document.querySelector("#emptyMessage");

function updateEmptyMessage() {
  emptyMessage.hidden = list.children.length > 0;
}

function addTask(taskText) {
  const item = document.createElement("li");
  const checkbox = document.createElement("input");
  const label = document.createElement("span");
  const removeButton = document.createElement("button");

  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", `Mark "${taskText}" as complete`);
  label.textContent = taskText;
  removeButton.type = "button";
  removeButton.className = "remove-button";
  removeButton.textContent = "Remove";

  checkbox.addEventListener("change", () => {
    item.classList.toggle("completed", checkbox.checked);
  });

  removeButton.addEventListener("click", () => {
    item.remove();
    updateEmptyMessage();
  });

  item.append(checkbox, label, removeButton);
  list.append(item);
  updateEmptyMessage();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const taskText = input.value.trim();

  if (!taskText) {
    input.focus();
    return;
  }

  addTask(taskText);
  form.reset();
  input.focus();
});

updateEmptyMessage();
