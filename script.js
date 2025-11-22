// Select DOM Elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const errorMsg = document.getElementById("errorMsg");

// Handle Form Submit
taskForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const text = taskInput.value.trim();

    // Data Validation
    if (text.length < 3) {
        errorMsg.textContent = "Task must be at least 3 characters.";
        return;
    }

    errorMsg.textContent = "";

    // Create Task Div (DOM Manipulation)
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");
    taskDiv.textContent = text;

    // Click event (toggle done)
    taskDiv.addEventListener("click", function () {
        taskDiv.classList.toggle("done");
    });

    // Mouseover event to show hover effect
    taskDiv.addEventListener("mouseover", function () {
        taskDiv.style.borderColor = "#6366f1";
    });
    taskDiv.addEventListener("mouseout", function () {
        taskDiv.style.borderColor = "#ddd";
    });

    // Add to grid
    taskList.prepend(taskDiv);

    taskInput.value = "";
});
