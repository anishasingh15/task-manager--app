let taskList = document.getElementById("taskList");
let taskInput = document.getElementById("taskInput");

window.onload = function () {
    loadTasks();

    // Load saved theme
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
};


function addTask() {
    let text = taskInput.value.trim();
    let priority = document.getElementById("priority").value;

    if (text === "") {
        alert("Enter task");
        return;
    }

    createTask(text, priority);
    saveTasks();
    taskInput.value = "";
}
function createTask(text, priority, completed = false) {
    let li = document.createElement("li");
    li.className = `priority-${priority}`;

    if (completed) li.classList.add("completed");

    li.innerHTML = `
        <span onclick="toggleTask(this)">${text} (${priority})</span>
        <div>
            <button class="icon-btn edit" onclick="editTask(this)">
                <i class="fa-solid fa-pen"></i>
            </button>
            <button class="icon-btn delete" onclick="deleteTask(this)">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `;


     taskList.appendChild(li);
    updateCounter();
}

function toggleTask(el) {
    el.parentElement.classList.toggle("completed");
    saveTasks();
}

function editTask(el) {
    let li = el.parentElement.parentElement;
    let oldText = li.children[0].innerText;
    let newTask = prompt("Edit task", oldText);

    if (newTask) {
        li.children[0].innerText = newTask;
        saveTasks();
    }
}

function deleteTask(el) {
    el.parentElement.parentElement.remove();
    saveTasks();
}

function filterTasks(type) {
    document.querySelectorAll("#taskList li").forEach(li => {
        if (type === "all") li.style.display = "flex";
        else if (type === "completed")
            li.style.display = li.classList.contains("completed") ? "flex" : "none";
        else
            li.style.display = li.classList.contains("completed") ? "none" : "flex";
    });
}

function updateCounter() {
    let total = document.querySelectorAll("#taskList li").length;
    let completed = document.querySelectorAll("#taskList li.completed").length;
    
    document.getElementById("counter").innerText =
        `Total: ${total} | Completed: ${completed}`;
}

function saveTasks() {
    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.children[0].innerText,
            priority: li.className.replace("priority-", ""),
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
    updateCounter();
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(t => createTask(t.text, t.priority, t.completed));
}

function searchTask(query) {
    query = query.toLowerCase(); 

    document.querySelectorAll("#taskList li").forEach(li => {
        let taskText = li.children[0].innerText.toLowerCase();
        if (taskText.includes(query)) {
            li.style.display = "flex";   
        } else {
            li.style.display = "none";   
        }
    });
}

function toggleDark() {
    document.body.classList.toggle("dark");


    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}
