const input = document.getElementById("taskInput");
const button = document.getElementById("addButton");
const list = document.getElementById("taskList");

function addTask(){
    console.log(input.value);
    const item = document.createElement("li");
    item.textContent = input.value;
    list.appendChild(item);
    input.value = ""
}
button.addEventListener ("click", addTask);