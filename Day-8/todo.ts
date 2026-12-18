(function () {
  interface Task {
    text: string;
    done: boolean;
  }

  let tasks: Task[] = JSON.parse(localStorage.getItem("tsTasks") || "[]");

  const list = document.getElementById("list") as HTMLUListElement;
  const input = document.getElementById("taskInput") as HTMLInputElement;
  const addBtn = document.getElementById("addBtn") as HTMLButtonElement;

  function save(): void {
    localStorage.setItem("tsTasks", JSON.stringify(tasks));
  }

  function render(): void {
    list.innerHTML = "";
    tasks.forEach((task: Task, i: number) => {
      const li = document.createElement("li");
      li.textContent = task.text + " ";
      if (task.done) li.classList.add("done");

      li.addEventListener("click", () => {
        tasks[i].done = !tasks[i].done;
        save();
        render();
      });

      const del = document.createElement("button");
      del.textContent = "X";
      del.addEventListener("click", (e: MouseEvent) => {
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
    if (input.value.trim() === "") return;
    tasks.push({ text: input.value, done: false });
    input.value = "";
    save();
    render();
  });

  render();
})();