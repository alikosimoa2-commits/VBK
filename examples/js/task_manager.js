const taskInput = document.querySelector("#task-input");
const taskForm = document.querySelector("#task-form");
const taskList = document.querySelector("#task-list");

let nextId = 1;
const tasks = [];

function renderTasks() {
  taskList.replaceChildren();

  for (const task of tasks) {
    const item = document.createElement("li");
    const label = document.createElement("span");
    const completeButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    label.textContent = task.title;
    label.classList.toggle("is-complete", task.completed);
    completeButton.type = "button";
    completeButton.textContent = task.completed ? "Вернуть" : "Готово";
    completeButton.setAttribute("aria-label", `Изменить статус: ${task.title}`);
    completeButton.addEventListener("click", () => {
      task.completed = !task.completed;
      renderTasks();
    });

    deleteButton.type = "button";
    deleteButton.textContent = "Удалить";
    deleteButton.setAttribute("aria-label", `Удалить: ${task.title}`);
    deleteButton.addEventListener("click", () => {
      const index = tasks.findIndex((candidate) => candidate.id === task.id);
      if (index !== -1) tasks.splice(index, 1);
      renderTasks();
    });

    item.append(label, completeButton, deleteButton);
    taskList.append(item);
  }
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  tasks.push({ id: nextId++, title, completed: false });
  taskInput.value = "";
  renderTasks();
  taskInput.focus();
});

renderTasks();
