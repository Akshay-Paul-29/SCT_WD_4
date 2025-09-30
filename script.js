// Containers
const listsContainer = document.getElementById("lists-container");
const addListBtn = document.getElementById("add-list-btn");
const newListInput = document.getElementById("new-list-input");

// Add a new list
addListBtn.addEventListener("click", () => {
  const listName = newListInput.value.trim();
  if (!listName) return;

  const list = document.createElement("div");
  list.className = "list";

  list.innerHTML = `
    <h2>${listName}</h2>
    <div class="task-controls">
      <input type="text" placeholder="New Task...">
      <input type="datetime-local">
      <button class="add-task-btn">Add Task</button>
    </div>
    <div class="tasks"></div>
  `;

  listsContainer.appendChild(list);
  newListInput.value = "";

  const addTaskBtn = list.querySelector(".add-task-btn");
  const taskInput = list.querySelector("input[type='text']");
  const dateInput = list.querySelector("input[type='datetime-local']");
  const tasksContainer = list.querySelector(".tasks");

  addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;
    if (!taskText) return;

    const task = document.createElement("div");
    task.className = "task";
    task.innerHTML = `
      <input type="checkbox">
      <input type="text" value="${taskText}" disabled>
      <small>${taskDate ? new Date(taskDate).toLocaleString() : ""}</small>
      <div class="task-controls">
        <button class="edit-btn">✏️</button>
        <button class="delete-btn">❌</button>
      </div>
    `;

    tasksContainer.appendChild(task);
    taskInput.value = "";
    dateInput.value = "";

    const checkbox = task.querySelector("input[type='checkbox']");
    const editBtn = task.querySelector(".edit-btn");
    const deleteBtn = task.querySelector(".delete-btn");
    const textInput = task.querySelector("input[type='text']");

    // Mark completed
    checkbox.addEventListener("change", () => {
      task.classList.toggle("completed", checkbox.checked);
    });

    // Edit task
    editBtn.addEventListener("click", () => {
      if (textInput.disabled) {
        textInput.disabled = false;
        textInput.focus();
        editBtn.textContent = "💾";
      } else {
        textInput.disabled = true;
        editBtn.textContent = "✏️";
      }
    });

    // Delete task
    deleteBtn.addEventListener("click", () => {
      task.remove();
    });
  });
});