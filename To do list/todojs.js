function addTask()
{
    let taskInput = document.getElementById("taskInput");
    let tasklist = document.getElementById("tasklist");

    let tasktext = taskInput.value;

    if(tasktext === ""){
        alert("Enter a task");
        return;
    }
    let li = document.createElement("li");

    li.innerHTML = `
    ${tasktext}
    <button onclick="this.parentElement.remove()">Delete</button>`;

    tasklist.appendChild(li);
    taskInput.value="";
}