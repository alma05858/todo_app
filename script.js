const todoTxt = document.querySelector("#todo_txt");
const submitBtn = document.querySelector(".submit_btn");
const todoContainer = document.querySelector(".todo_container");
const doneContainer = document.querySelector(".done_container");
const deleteSound = new Audio("papercrush2.wav");
const completeSound = new Audio("complete.wav");

let taskArr = [];

const storage = "tasks_v1";

function saveTasks() {
  localStorage.setItem(storage, JSON.stringify(taskArr));
}

function loadTasks() {
  const data = localStorage.getItem(storage);
  taskArr = data ? JSON.parse(data) : [];
}

window.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  showTasks();
});

submitBtn.addEventListener("click", createNewTask);

function createNewTask() {
  console.log("createNewTask");
  const newTask = { txt: todoTxt.value, isDone: false, priority: "ikke", id: self.crypto.randomUUID() };
  taskArr.push(newTask);
  console.log("array:", taskArr);
  saveTasks();
  showTask();

  todoTxt.value = "";
}

function showTask() {
  todoContainer.innerHTML = "";
  doneContainer.innerHTML = "";
  taskArr.forEach((task) => {
    const li = document.createElement("li");
    li.innerHTML = `
    <input type="checkbox" id="checkBox" ${task.isDone ? "checked" : ""} </input>
    <h4>${task.txt}</h4> 
    <select class="priority_select">
    <option value="vigtig" ${task.priority === "vigtig" ? "selected" : ""}>Vigtig</option>
    <option value="mindre" ${task.priority === "mindre" ? "selected" : ""}>Mindre vigtig</option>
    <option value="ikke" ${task.priority === "ikke" ? "selected" : ""}>Ikke vigtig</option>
  </select>
  
   <button class="delete_btn">
    <img src="imgs/bin.png" alt="Slet">
  </button>`;

    const deleteBtn = li.querySelector(".delete_btn");
    li.querySelector(".delete_btn").addEventListener("click", () => {
      li.remove();
      deleteSound.currentTime = 0;
      deleteSound.play();
      deleteTask(task.id);
    });

    const checkBox = li.querySelector("#checkBox");
    checkBox.addEventListener("click", function (evt) {
      evt.preventDefault();
      task.isDone = !task.isDone;
      completeSound.currentTime = 0;
      completeSound.play();
      saveTasks();
      showTask();
    });

    const select = li.querySelector(".priority_select");

    select.addEventListener("change", (evt) => {
      task.priority = evt.target.value;
      console.log("priority ændret:", taskArr);
    });
    if (task.isDone) {
      doneContainer.appendChild(li);
    } else {
      todoContainer.appendChild(li);
    }
    saveTasks();
    console.log("taskarray", taskArr);
  });
}

function deleteTask(id) {
  taskArr = taskArr.filter((task) => task.id !== id);

  saveTasks();
  showTasks();
}
