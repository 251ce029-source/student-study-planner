
const form = document.getElementById("taskForm");
const list = document.getElementById("taskList");

const STORAGE_KEY = "studentStudyPlannerTasks";

let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
} catch (error) {
    tasks = [];
}

// Save tasks in Local Storage
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Add new task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const subject = document.getElementById("subject").value.trim();
    const task = document.getElementById("task").value.trim();
    const date = document.getElementById("date").value;

    if (!subject || !task || !date) {
        alert("Please fill all fields!");
        return;
    }

    tasks.push({
        subject: subject,
        task: task,
        date: date,
        done: false
    });

    saveTasks();
    displayTasks();
    form.reset();
});

// Display all tasks
function displayTasks() {
    list.innerHTML = "";

    tasks.forEach(function(item, index) {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = item.done;

        checkbox.addEventListener("change", function() {
            tasks[index].done = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        const taskText = document.createElement("span");
        taskText.textContent =
            item.subject + " - " + item.task + " - " + item.date;

        if (item.done) {
            taskText.style.textDecoration = "line-through";
        }

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(taskText);
        li.appendChild(deleteButton);

        list.appendChild(li);
    });

    // Total task count
    document.getElementById("total").textContent =
        tasks.length + " tasks";

    // Completed task count
    document.getElementById("done").textContent =
        tasks.filter(function(item) {
            return item.done;
        }).length + " completed";
}

// Load saved tasks
displayTasks();


 
