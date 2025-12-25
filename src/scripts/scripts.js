function toggleTask(containerId) {
    const listContainer = document.getElementById(containerId);

    if (!listContainer) return;

    listContainer.addEventListener("click", function (e) {
        if (e.target.tagName === "LI") {
            e.target.classList.toggle("checked");
            saveTasks();
        }
    }, false);
}

function addTask() {
    const inputBox = document.getElementById("input-box");
    const listContainer = document.getElementById("list-container");

    if (inputBox.value === '') {
        alert("You must write something!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00D7";
        span.className = "absolute right-[0] top-[5px] w-[40px] h-[40px] text-[22px] text-[#555] leading-[40px] text-center rounded-[50%] hover:bg-[#edeef0]";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveTasks();
}

function deleteTask(containerId) {
    const listContainer = document.getElementById(containerId);

    if (!listContainer) return;

    listContainer.addEventListener("click", function (e) {
        if (e.target.tagName === "SPAN") {
            e.target.parentElement.remove();
            saveTasks();
        }
    }, false);
}

function saveTasks() {
    const listContainer = document.getElementById("list-container");
    localStorage.setItem("data", listContainer.innerHTML);
}

function loadTasks() {
    const listContainer = document.getElementById("list-container");
    listContainer.innerHTML = localStorage.getItem("data");
}

// Main Function Calls
document.addEventListener("DOMContentLoaded", function () {
    toggleTask("list-container");
    deleteTask("list-container");
    loadTasks();
});