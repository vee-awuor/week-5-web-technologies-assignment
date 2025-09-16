 // Part 1: Variables & conditionals
let taskList = [];
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

function addTask() {
  let task = input.value.trim();
  if (task === "") {
    alert("Please enter a task");
    return;
  }

  taskList.push(task);
  displayTasks();
  input.value = "";
}

// Part 2: Functions
 function displayTasks() {
  list.innerHTML = "";
  for (let i = 0; i < taskList.length; i++) {
    let li = document.createElement("li");
    li.textContent = taskList[i];
    list.appendChild(li);
  }
}

// Part 3: Loops used in displayTasks()

// Part 4: DOM manipulation done with input, button, list
