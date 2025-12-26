// =========================
// DOM Elements
// =========================
const taskText = document.getElementById("taskText");
const categorySelect = document.getElementById("categorySelect");
const prioritySelect = document.getElementById("prioritySelect");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

const fetchBtn = document.getElementById("fetchDataBtn");
const apiResult = document.getElementById("apiResult");

// Load tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

// =========================
// Add Task
// =========================
addTaskBtn.addEventListener("click", () => {
    const text = taskText.value.trim();
    if (text === "") return showError("Please enter a task!");

    const task = {
        id: Date.now(),
        text,
        category: categorySelect.value,
        priority: prioritySelect.value,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();
    taskText.value = "";
});

// =========================
// Save to LocalStorage
// =========================
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// =========================
// Render Tasks
// =========================
function renderTasks(filter = "all", search = "") {
    taskList.innerHTML = "";

    tasks
        .filter(t => {
            if (filter === "completed") return t.completed;
            if (filter === "pending") return !t.completed;
            return true;
        })
        .filter(t => t.text.toLowerCase().includes(search.toLowerCase()))
        .forEach(task => {
            const li = document.createElement("li");
            li.draggable = true;

            if (task.completed) li.classList.add("completed");

            li.innerHTML = `
                <div>
                    <span class="category-tag">${task.category}</span>
                    <strong>${task.text}</strong>
                    <span class="priority-${task.priority}">(${task.priority})</span>
                </div>

                <div class="task-actions">
                    <i class="fa-solid fa-check" onclick="toggleComplete(${task.id})"></i>
                    <i class="fa-solid fa-pen" onclick="editTask(${task.id})"></i>
                    <i class="fa-solid fa-trash" onclick="deleteTask(${task.id})"></i>
                </div>
            `;

            enableDrag(li, task.id);
            taskList.appendChild(li);
        });
}

renderTasks();

// =========================
// Mark Complete
// =========================
function toggleComplete(id) {
    tasks = tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTasks();
    renderTasks();
}

// =========================
// Delete Task
// =========================
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

// =========================
// Edit Task
// =========================
function editTask(id) {
    const newText = prompt("Edit your task:");
    if (!newText) return;

    tasks = tasks.map(t =>
        t.id === id ? { ...t, text: newText } : t
    );

    saveTasks();
    renderTasks();
}

// =========================
// SEARCH
// =========================
searchInput.addEventListener("input", () =>
    renderTasks(getActiveFilter(), searchInput.value)
);

// =========================
// FILTERS
// =========================
filterButtons.forEach(btn =>
    btn.addEventListener("click", () => {
        document.querySelector(".active").classList.remove("active");
        btn.classList.add("active");
        renderTasks(btn.dataset.filter, searchInput.value);
    })
);

function getActiveFilter() {
    return document.querySelector(".filter-btn.active").dataset.filter;
}

// =========================
// DRAG & DROP
// =========================
function enableDrag(element, id) {
    element.addEventListener("dragstart", () => {
        element.classList.add("dragging");
        element.dataset.id = id;
    });

    element.addEventListener("dragend", () => {
        element.classList.remove("dragging");
    });
}

taskList.addEventListener("dragover", e => {
    e.preventDefault();
    const dragging = document.querySelector(".dragging");
    const after = [...taskList.children].find(
        child => e.clientY <= child.offsetTop + child.offsetHeight / 2
    );
    taskList.insertBefore(dragging, after);
});

// =========================
// ERROR POPUP
// =========================
function showError(msg) {
    let popup = document.createElement("div");
    popup.className = "error-popup show";
    popup.innerText = msg;
    document.body.appendChild(popup);

    setTimeout(() => popup.classList.remove("show"), 2000);
    setTimeout(() => popup.remove(), 3000);
}

// =========================
// API FETCH (Dummy Data)
// =========================
fetchBtn.addEventListener("click", async () => {
    apiResult.innerHTML = "Loading...";

    try {
        const data = await fetch("https://dummyjson.com/todos/1")
            .then(r => r.json());

        apiResult.innerHTML = `
            <h3>${data.todo}</h3>
            <p>Status: ${data.completed ? "✔ Completed" : "❌ Pending"}</p>
        `;
    } catch {
        showError("API Error");
    }
});
