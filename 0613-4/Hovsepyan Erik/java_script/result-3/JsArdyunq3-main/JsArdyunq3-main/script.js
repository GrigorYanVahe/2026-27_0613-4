const form = document.querySelector("#shopForm");
const itemInput = document.querySelector("#itemInput");
const qtyInput = document.querySelector("#qtyInput");
const list = document.querySelector("#shopList");
const emptyMessage = document.querySelector("#emptyMessage");
const counter = document.querySelector("#counter");

function updateStatus() {
  const total = list.children.length;
  const bought = list.querySelectorAll("li.bought").length;
  emptyMessage.hidden = total > 0;
  counter.hidden = total === 0;
  counter.textContent = `Գնված է ${bought} / ${total}`;
}

function addItem(name, quantity) {
  const item = document.createElement("li");
  const checkbox = document.createElement("input");
  const label = document.createElement("span");
  const qty = document.createElement("span");
  const removeButton = document.createElement("button");

  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", `Նշել «${name}» որպես գնված`);
  label.className = "name";
  label.textContent = name;
  qty.className = "qty";
  qty.textContent = `×${quantity}`;
  removeButton.type = "button";
  removeButton.className = "remove-button";
  removeButton.textContent = "Հեռացնել";

  checkbox.addEventListener("change", () => {
    item.classList.toggle("bought", checkbox.checked);
    updateStatus();
  });

  removeButton.addEventListener("click", () => {
    item.remove();
    updateStatus();
  });

  item.append(checkbox, label, qty, removeButton);
  list.append(item);
  updateStatus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = itemInput.value.trim();
  const quantity = Math.max(1, parseInt(qtyInput.value, 10) || 1);

  if (!name) {
    itemInput.focus();
    return;
  }

  addItem(name, quantity);
  form.reset();
  itemInput.focus();
});

updateStatus();
