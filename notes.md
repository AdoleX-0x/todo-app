To-do app, Dec 15

• getElementById: finds one element by its ID. I save each one in a const: input, button, list.
• Function: a machine I build once. Empty brackets mean it needs nothing handed to it. Its jobs go inside the curly braces. Building it doesn't run it.
• addEventListener("click", addTask): tells the button to run addTask on every click. No brackets after addTask, or it runs straight away.
• input.value: reads the text sitting in the box. No quotes around it.
• Showing a task: createElement("li"), set its textContent to input.value, then list.appendChild(item).
• Clearing the box: input.value = ""; as the last line of addTask.
• Order: grab the elements, build the function, connect it to the button.

## To-do app: empty-box check and Delete button (Dec 17)

### addTask, step by step
- addTask runs every time I click Add. Each click runs the whole function again and makes one new task.
- If the box is empty (input.value === ""), it does nothing and just logs "Please enter a task" in the console. console.log never shows on the page.
- Else, input.value reads what is typed in the box.
- createElement("li") makes ONE list item (not a whole list). I named it item.
- item.textContent = input.value writes the box's words on that item.
- list.appendChild(item) adds the item to the ul.
- input.value = "" clears the box after clicking Add.

### The Add listener
- button.addEventListener("click", addTask) sits OUTSIDE the function, so it is ready from the start, waiting for clicks.
- No brackets after addTask: I am handing the function to the button, and the button calls it on each click. With brackets it would run once when the page loads.
- If I put this listener inside addTask, Add would never work, because addTask only runs after a click.

### The Delete button
- Inside the else, createElement("button") makes a new button. I saved it in deleteButton (not "button", that is my Add button).
- deleteButton.textContent = "Delete" sets the words shown on the button. It does not rename the variable.
- item.appendChild(deleteButton) puts the button inside that task's item.
- deleteButton.addEventListener("click", function () { item.remove(); }); means: when this button is clicked, remove its own item.
- This listener goes INSIDE addTask, because each Delete button only exists after addTask makes it.
- Each Delete button only knows its own task, so deleting one leaves the others.

### Lesson
- The hard part is saying the steps in plain English first. The code is just translating them.
- Reading the console error helped me: "li is not defined" meant I used the wrong name. My variable was item.

## To-do app: saving tasks with localStorage (Dec 17)

### Grabbing the HTML
- The input box, button and list live in the HTML. JavaScript grabs them with getElementById so it can work with them and make the page interactive (no editing the HTML file).

### addTask (runs only when I click Add)
- The round brackets are empty because addTask doesn't need anything handed to it. It reads the box itself with input.value.
- If the box is empty, console.log "Please enter a Task". console.log only shows in the console, never on the page.
- Else:
  - input.value reads what was typed. (console.log(input.value) is just a check; delete it and the app still works.)
  - createElement("li") makes one line. I saved it in item.
  - item.textContent = input.value writes the typed words on that line.
  - list.appendChild(item) puts the line on the ul.
  - tasks.push(input.value) adds the task to my tasks array.
  - localStorage.setItem("tasks", JSON.stringify(tasks)) saves the whole array into the "tasks" box. stringify packs the array into text but keeps its shape, because the box only holds text.
  - input.value = "" clears the box.
  - Delete button: createElement("button"), textContent "Delete", append it to item. On click, item.remove() removes just that line.
  - Done button: same idea, textContent "Done". On click, item.style.textDecoration = "line-through" crosses it out.
- Every click runs addTask fresh, so each task gets its own item and its own buttons. Milk's Delete only knows milk's line.
- button.addEventListener("click", addTask) sits outside the function. Without it, none of addTask would ever run.

### Loading saved tasks (runs once, when the page opens)
- This code sits OUTSIDE addTask, because code outside a function runs once, the moment the page opens. No click needed.
- localStorage.getItem("tasks") grabs the whole packed text from the box in one go. I saved it in saved. The label in quotes must match setItem exactly.
- JSON.parse(saved) unpacks the text back into a real array. I saved it in savedTasks.
- The console.log lines for saved are just checks. Deleting them doesn't change the page.

### The loop: forEach
- savedTasks.forEach(function (task) { ... }) takes each item in the array, one at a time: index 0, then 1, then 2.
- Each round, task means one word (milk, then bread, then eggs). task is just a name I pick; if I change it, I change it everywhere inside the loop.
- Each round: create a line, write task on it, append it to the list, then tasks.push(task).
- Why the push: my tasks array starts empty on every refresh. setItem copies tasks into the box and replaces what was there. Without the push, adding eggs would save only eggs and wipe milk and bread. The push refills tasks with the old ones first.

### Bugs I fixed today
- getItem(tasks) with no quotes gave null: the label needs quotes, "tasks".
- function(tasks) in the loop hid my array and crashed with "task is not defined", which also stopped Add working. Fixed with function(task).

### Lesson
- Explaining comes first, writing from a blank file comes later. Reps close the gap.

## Dec 19: Delete and Done on loaded tasks

- Loaded tasks need their own Delete and Done buttons inside the forEach loop. Use the li name from the loop, not the one from addTask.
- item.remove() only takes a task off the page. The task is still in the tasks array and in storage, so it comes back on refresh.
- indexOf finds where something sits in an array and gives back a number. Arrays count from 0. If it can't find it, it gives -1.
- splice(position, 1) actually removes 1 item at that position.
- To delete for good: find the position with indexOf, remove it with splice, then save the array again with setItem.
- task (no s) is one task's text. tasks (with s) is the whole array.
- input.value reads the box at the moment the code runs. By the time Delete is clicked the box is empty, so I saved the text in const taskText at the top of addTask.
- Always test with more than one item. My first Delete looked fine with one task but deleted the wrong one in storage.
- Done isn't saved yet because storage only keeps the text. Saving it needs objects (next session).