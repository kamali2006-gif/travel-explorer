const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const searchTask = document.getElementById("searchTask");
const filterTask = document.getElementById("filterTask");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

addTaskBtn.addEventListener("click", addTask);
displayTasks();
function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        text: text,
        completed: false
    };

    tasks.push(task);

saveTasks();

taskInput.value = "";
}

function displayTasks() {

    taskList.innerHTML = "";
let filteredTasks = tasks;

const keyword = searchTask.value.toLowerCase();

filteredTasks = filteredTasks.filter(task =>
    task.text.toLowerCase().includes(keyword)
);
if(filterTask.value === "completed"){

    filteredTasks = filteredTasks.filter(task => task.completed);

}

else if(filterTask.value === "pending"){

    filteredTasks = filteredTasks.filter(task => !task.completed);

}
   filteredTasks.forEach((task) => {

    const index = tasks.indexOf(task);

        const li = document.createElement("li");

        li.className = "task-item";

li.innerHTML = `

<span class="${task.completed ? 'completed' : ''}">
${task.text}
</span>

<div class="task-buttons">

<button class="complete-btn">

${task.completed ? "Undo" : "Complete"}

</button>

<button class="edit-btn">

Edit

</button>

<button class="delete-btn">

Delete

</button>

</div>

`;
li.querySelector(".complete-btn").addEventListener("click", () => {

    task.completed = !task.completed;

    saveTasks();

});

li.querySelector(".edit-btn").addEventListener("click", () => {

    const updatedTask = prompt("Edit Task", task.text);

    if(updatedTask && updatedTask.trim() !== ""){

        task.text = updatedTask;

        saveTasks();

    }

});

li.querySelector(".delete-btn").addEventListener("click", () => {

    if(confirm("Delete this task?")){

        tasks.splice(index,1);

        saveTasks();

    }

});

        taskList.appendChild(li);

    });

    updateStats();

}

function updateStats() {

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = tasks.filter(task => task.completed).length;

    pendingTasks.textContent = tasks.filter(task => !task.completed).length;

}
function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

}searchTask.addEventListener("keyup", displayTasks);
filterTask.addEventListener("change", displayTasks);
taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        addTask();

    }

});