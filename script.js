const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskHour = document.getElementById("taskHour");
const taskMinute = document.getElementById("taskMinute");
const taskPeriod = document.getElementById("taskPeriod");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  const text = taskInput.value.trim();
  const date = taskDate.value;
  const hour = taskHour.value;
  const minute = taskMinute.value;
  const period = taskPeriod.value;

  if (!text) {
    alert("Please enter a task");
    return;
  }

  let timeText = "";
  if (date && hour && minute && period) {
    timeText = `${date} ${hour}:${minute} ${period}`;
  }

  const li = document.createElement("li");

  const taskInfo = document.createElement("div");
  taskInfo.className = "task-info";
  taskInfo.innerHTML = `
    <strong>${text}</strong><br>
    <small>${timeText}</small>
  `;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.onclick = () => {
    taskInfo.classList.toggle("completed");
  };

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏";
  editBtn.onclick = () => editTask(taskInfo);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.className = "delete";
  deleteBtn.onclick = () => li.remove();

  actions.append(completeBtn, editBtn, deleteBtn);
  li.append(taskInfo, actions);
  taskList.appendChild(li);

  clearInputs();
}

function editTask(taskInfo) {
  const currentText = taskInfo.querySelector("strong").textContent;
  const newText = prompt("Edit task:", currentText);
  if (newText) {
    taskInfo.querySelector("strong").textContent = newText;
  }
}

function clearInputs() {
  taskInput.value = "";
  taskDate.value = "";
  taskHour.value = "";
  taskMinute.value = "";
  taskPeriod.value = "";
}
