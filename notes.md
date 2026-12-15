To-do app, Dec 15

• getElementById: finds one element by its ID. I save each one in a const: input, button, list.
• Function: a machine I build once. Empty brackets mean it needs nothing handed to it. Its jobs go inside the curly braces. Building it doesn't run it.
• addEventListener("click", addTask): tells the button to run addTask on every click. No brackets after addTask, or it runs straight away.
• input.value: reads the text sitting in the box. No quotes around it.
• Showing a task: createElement("li"), set its textContent to input.value, then list.appendChild(item).
• Clearing the box: input.value = ""; as the last line of addTask.
• Order: grab the elements, build the function, connect it to the button.