
// State
let tasks = [];

// DOM Elements
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// ES6 Class
class Task {
    constructor(title) {
        this.id = Date.now();
        this.title = title;
        this.completed = false;
    }
}

// Render Tasks
const renderTasks = () => {
    list.innerHTML = "";

    tasks.forEach(({ id, title, completed }) => {
        const li = document.createElement("li");
        li.dataset.id = id;

        const span = document.createElement("span");
        span.textContent = title;

        if (completed) {
            span.classList.add("done");
        }

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.classList.add("delete-btn");

        li.append(span, delBtn);
        list.appendChild(li);
    });
};

// Add Task
const addTask = () => {
    const title = input.value.trim();

    if (!title) return;

    tasks = [...tasks, new Task(title)];

    input.value = "";
    renderTasks();
};

// Event Listeners
addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

// Event Delegation
list.addEventListener("click", (event) => {
    const li = event.target.closest("li");

    if (!li) return;

    const id = Number(li.dataset.id);

    if (event.target.classList.contains("delete-btn")) {
        tasks = tasks.filter(task => task.id !== id);
    } else {
        tasks = tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        );
    }

    renderTasks();
});

console.log("ES6 To-Do App Loaded Successfully");
console.log("Total Tasks:", tasks.length);
