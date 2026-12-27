
const form = document.getElementById("taskForm");
const list = document.getElementById("taskList");

let tasks = [];

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const subject = document.getElementById("subject").value;
  const task = document.getElementById("task").value;
  const date = document.getElementById("date").value;

  tasks.push({subject, task, date, done:false});
  displayTasks();
  form.reset();
});

function displayTasks() {
  list.innerHTML = "";

  tasks.forEach((item, index) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.done;

    checkbox.addEventListener("change", function() {
      tasks[index].done = checkbox.checked;
      displayTasks();
    });

    li.appendChild(checkbox);
    li.append(item.subject + " - " + item.task + " - " + item.date);
    list.appendChild(li);
  });

  document.getElementById("total").textContent =
    tasks.length + " tasks";

  document.getElementById("done").textContent =
    tasks.filter(t => t.done).length + " completed";
}
