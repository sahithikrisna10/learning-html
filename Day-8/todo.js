"use strict";
(function () {
    let tasks = JSON.parse(localStorage.getItem("tsTasks") || "[]");
    const list = document.getElementById("list");
    const input = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    function save() {
        localStorage.setItem("tsTasks", JSON.stringify(tasks));
    }
    function render() {
        list.innerHTML = "";
        tasks.forEach((task, i) => {
            const li = document.createElement("li");
            li.textContent = task.text + " ";
            if (task.done)
                li.classList.add("done");
            li.addEventListener("click", () => {
                tasks[i].done = !tasks[i].done;
                save();
                render();
            });
            const del = document.createElement("button");
            del.textContent = "X";
            del.addEventListener("click", (e) => {
                e.stopPropagation();
                tasks.splice(i, 1);
                save();
                render();
            });
            li.appendChild(del);
            list.appendChild(li);
        });
    }
    addBtn.addEventListener("click", () => {
        if (input.value.trim() === "")
            return;
        tasks.push({ text: input.value, done: false });
        input.value = "";
        save();
        render();
    });
    render();
})();
