// V 1.2
// Utility function to select elements
const $ = (selector) => document.querySelector(selector);

// Utility function to create and append an element with classes
const createElementWithClass = (tag, classes) => {
    const element = document.createElement(tag);
    if (classes) element.classList.add(...classes);
    return element;
};

// Utility function to add event listeners
const addEventListeners = (element, events) => {
    Object.entries(events).forEach(([event, handler]) => {
        element.addEventListener(event, handler);
    });
};

// DOM Elements
const add = $("#add");
const input = $("#to-do");
const container = $(".to-do-container");
const fontAwesome = $(".font-awesome-container");

// Load todo items from localStorage
const loadTodos = () => {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.forEach(todo => {
        const toDo = createElementWithClass("div", ["div-style"]);
        const text = createElementWithClass("span");
        text.textContent = todo.text;

        if (todo.done) {
            text.style.textDecoration = "line-through";
        }

        const buttonDone = createElementWithClass("button", ["done", "button"]);
        const buttonDelete = createElementWithClass("button", ["delete", "button"]);

        const fontDone = createElementWithClass("span", ["font-done"]);
        const fontDelete = createElementWithClass("span", ["font-delete"]);
        

        const fontDoneIcon = createElementWithClass("i", ["fa-solid", "fa-check"]);
        const fontDeleteIcon = createElementWithClass("i", ["fa-regular", "fa-trash-can"]);

        fontDone.appendChild(fontDoneIcon);
        fontDelete.appendChild(fontDeleteIcon);
        buttonDone.appendChild(fontDone);
        buttonDelete.appendChild(fontDelete);
        toDo.appendChild(text);
        toDo.appendChild(buttonDone);
        toDo.appendChild(buttonDelete);
        container.appendChild(toDo);

        // Event listeners for mouseover/mouseout for button styles
        addEventListeners(buttonDone, {
            mouseover: () => fontDone.style.color = "white",
            mouseout: () => fontDone.style.color = "#7dff84"
        });

        addEventListeners(buttonDelete, {
            mouseover: () => fontDelete.style.color = "white",
            mouseout: () => fontDelete.style.color = "#ff6666"
        });

        if(todo.done == true){
            buttonDone.remove();
        }

        // Event listener for mark as done button
        buttonDone.addEventListener("click", () => {
            text.style.textDecoration = "line-through";
            buttonDone.remove();
            updateLocalStorage();
        });

        // Event listener for delete button
        buttonDelete.addEventListener("click", () => {
            toDo.remove();
            updateLocalStorage();
        });
    });
};

// Save todos to localStorage
const saveTodo = (todoText) => {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.push({ text: todoText, done: false });
    localStorage.setItem("todos", JSON.stringify(todos));
};

// Update the localStorage after any modification (delete or done)
const updateLocalStorage = () => {
    const todos = [];
    document.querySelectorAll(".div-style").forEach(toDo => {
        let text = toDo.querySelector("span").textContent;
        const done = toDo.querySelector("span").style.textDecoration === "line-through";
        todos.push({ text, done });
    });
    localStorage.setItem("todos", JSON.stringify(todos));
};

// Add todo item event handler
const handleAddTodo = () => {
    const todoText = input.value.trim();
    if (!todoText) return;

    const toDo = createElementWithClass("div", ["div-style"]);
    const text = createElementWithClass("span");
    text.textContent = todoText;

    const buttonDone = createElementWithClass("button", ["done", "button"]);
    const buttonDelete = createElementWithClass("button", ["delete", "button"]);

    const fontDone = createElementWithClass("span", ["font-done"]);
    const fontDelete = createElementWithClass("span", ["font-delete"]);

    const fontDoneIcon = createElementWithClass("i", ["fa-solid", "fa-check"]);
    const fontDeleteIcon = createElementWithClass("i", ["fa-regular", "fa-trash-can"]);

    // Append elements
    fontDone.appendChild(fontDoneIcon);
    fontDelete.appendChild(fontDeleteIcon);
    buttonDone.appendChild(fontDone);
    buttonDelete.appendChild(fontDelete);
    toDo.appendChild(text);
    toDo.appendChild(buttonDone);
    toDo.appendChild(buttonDelete);
    container.appendChild(toDo);

    input.value = "";
    input.focus();

    // Event listeners for mouseover/mouseout for button styles
    addEventListeners(buttonDone, {
        mouseover: () => fontDone.style.color = "white",
        mouseout: () => fontDone.style.color = "#7dff84"
    });

    addEventListeners(buttonDelete, {
        mouseover: () => fontDelete.style.color = "white",
        mouseout: () => fontDelete.style.color = "#ff6666"
    });

    // Event listener for mark as done button
    buttonDone.addEventListener("click", () => {
        text.style.textDecoration = "line-through";
        buttonDone.remove();
        updateLocalStorage();
    });

    // Event listener for delete button
    buttonDelete.addEventListener("click", () => {
        toDo.remove();
        updateLocalStorage();
    });

    // Save todo to localStorage
    saveTodo(todoText);
};

// Event listeners for add button
addEventListeners(add, {
    click: handleAddTodo,
    mouseover: () => fontAwesome.style.color = "white",
    mouseout: () => fontAwesome.style.color = "#6f66f2"
});

// Load existing todos when the page loads
window.addEventListener("DOMContentLoaded", loadTodos);
