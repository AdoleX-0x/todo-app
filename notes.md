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