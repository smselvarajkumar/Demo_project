const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

// Add Task
addBtn.addEventListener("click", () => {

    const task = taskInput.value.trim();

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    tasks.push(task);

    taskInput.value = "";

    renderTasks();
});

// Submit Tasks
submitBtn.addEventListener("click", () => {

    if(tasks.length === 0){
        alert("No tasks available");
        return;
    }

    localStorage.setItem(
        "todoTasks",
        JSON.stringify(tasks)
    );

    alert("Tasks Submitted Successfully");
});

// Delete All Tasks
clearBtn.addEventListener("click", () => {

    tasks = [];

    localStorage.removeItem("todoTasks");

    renderTasks();
});

// Render Tasks
function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `
            ${task}
            <button class="deleteTask" onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

// Delete Single Task
function deleteTask(index){

    tasks.splice(index,1);

    renderTasks();
}

// Load Saved Tasks
window.onload = () => {

    const savedTasks =
        JSON.parse(localStorage.getItem("todoTasks"));

    if(savedTasks){
        tasks = savedTasks;
        renderTasks();
    }
};