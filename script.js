const input = document.getElementById("taskInput");
const button = document.getElementById("addButton");
const list = document.getElementById("taskList");

const tasks = [];
const saved = localStorage.getItem("tasks");
console.log(saved);
console.log(JSON.parse(saved));
const savedTasks = JSON.parse(saved);

if (savedTasks!==null){
    savedTasks.forEach(function(task){
    const line = document.createElement("li");
    line.textContent = task;
    list.appendChild(line);
    tasks.push(task);
    const deleteBut = document.createElement("button");
    deleteBut.textContent = "Delete";
    line.appendChild(deleteBut);
    deleteBut.addEventListener("click", function(){
        line.remove();
        const position = tasks.indexOf(task);
        tasks.splice(position, 1);
        localStorage.setItem("tasks", JSON.stringify(tasks));
    });
    const doneBut = document.createElement("button");
    doneBut.textContent = "Done";
    line.appendChild(doneBut);
    doneBut.addEventListener("click", function() {
        line.style.textDecoration = "line-through";       
    })
});
}
function addTask(){
    if (input.value === "") {
        console.log("Please enter a Task")
    } else {
    console.log(input.value);
    const item = document.createElement("li");
    item.textContent = input.value;
    list.appendChild(item);
    tasks.push(input.value);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    console.log(tasks);
    input.value = ""
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    item.appendChild(deleteButton);
    deleteButton.addEventListener("click", function(){
        item.remove();
        const taskTest = input.value
        const positions = tasks.indexOf(taskTest);
        tasks.splice(positions, 1);
        localStorage.setItem("tasks", JSON.stringify(tasks));
    })
    const doneButton = document.createElement("button");
    doneButton.textContent = "Done";
    item.appendChild(doneButton);
    doneButton.addEventListener("click", function(){
        item.style.textDecoration = "line-through";
        localStorage.setItem("tasks", JSON.stringify(tasks));        
    })
    }
}
button.addEventListener ("click", addTask);