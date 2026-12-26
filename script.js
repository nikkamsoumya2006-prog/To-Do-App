const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// 1. Load saved tasks when page opens
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

function showTasks() {
    list.innerHTML = "";
    tasks.forEach(function(taskText, index) {
        const li = document.createElement("li");
        li.innerHTML = taskText + ' <button class="deleteBtn">delete</button>';
        
        li.querySelector(".deleteBtn").addEventListener("click", function() {
            tasks.splice(index, 1);
            localStorage.setItem("myTasks", JSON.stringify(tasks));
            showTasks();
        });
        list.appendChild(li);
    });
}

showTasks();

// 2. Add new task
addBtn.addEventListener("click", function() {
    const taskText = input.value;
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }
    tasks.push(taskText);
    localStorage.setItem("myTasks", JSON.stringify(tasks));
    showTasks();
    input.value = "";
})