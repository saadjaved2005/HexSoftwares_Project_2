let taskInput = document.getElementById("task-input");
let addTaskBtn = document.getElementById("add-task");
let taskList = document.getElementById("task-list");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  let taskText = taskInput.value.trim();
  if (taskText === "") return;

  let li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <button class="delete-btn">⨯</button>
  `;

  // Mark as completed
  li.querySelector("span").addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  // Delete task
  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  taskList.appendChild(li);
  taskInput.value = "";
  saveTasks();
}

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

// Load tasks from localStorage
function loadTasks() {
  taskList.innerHTML = localStorage.getItem("tasks") || "";
  document.querySelectorAll("li").forEach((li) => {
    li.querySelector("span").addEventListener("click", () => {
      li.classList.toggle("completed");
      saveTasks();
    });
    li.querySelector(".delete-btn").addEventListener("click", () => {
      li.remove();
      saveTasks();
    });
  });
}
