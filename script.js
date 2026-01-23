const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const dateText = document.getElementById("dateText");

dateText.textContent = `Last updated: ${new Date().toLocaleString()}`;

function addTask() {
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;

    const del = document.createElement("button");
    del.textContent = "✕";
    del.className = "delete";

    li.appendChild(span);
    li.appendChild(del);

    span.addEventListener("click", () => {
        li.classList.toggle("done");
    });

    del.addEventListener("click", () => {
        li.remove();
    });

    list.appendChild(li);
    input.value = "";
    input.focus();

    dateText.textContent = `Last updated: ${new Date().toLocaleString()}`;
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
});
