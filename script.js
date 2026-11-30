const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskText = taskInput.value.trim();
    if (!taskText) {
        taskInput.focus();
        return;
    }

    const taskItem = document.createElement("li");
    taskItem.className = "task-item";

    const taskLabel = document.createElement("span");
    taskLabel.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-task";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete task: ${taskText}`);

    taskItem.append(taskLabel, deleteButton);
    taskList.appendChild(taskItem);

    taskInput.value = "";
    taskInput.focus();
});

taskList.addEventListener("click", (event) => {
    const deleteButton = event.target.closest(".delete-task");
    if (!deleteButton) return;

    const taskItem = deleteButton.closest(".task-item");
    if (taskItem) {
        taskItem.remove();
    }
});