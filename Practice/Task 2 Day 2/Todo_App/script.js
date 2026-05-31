const input = document.querySelector("#todoInput");
const addBtn = document.querySelector("button");
const todoList = document.querySelector(".task-list");

let editTodo = null;

addBtn.addEventListener("click", function () {


    // console.log("clicked");
    // console.log(input.value);

    if(editTodo === null){
        
        if(input.value.trim() === "") {
            alert("Please enter a task.");
            return;
        }

        //Create
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.innerText = input.value;
        li.appendChild(span);
        todoList.appendChild(li);
        input.value = "";

        // Delete
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        li.appendChild(deleteBtn);

        deleteBtn.addEventListener("click", function () {
            li.remove();
        });

        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        li.appendChild(editBtn);

        editBtn.addEventListener("click", function () {
            console.log("edit clicked");
            console.log(span.innerText);
            input.value = span.innerText;
            editTodo = span;
        });

    } else {
        // Update
        editTodo.innerText = input.value;
        editTodo = null;
        input.value = "";
    }

    
});